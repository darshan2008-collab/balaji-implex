const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const IS_DEMO_CONFIGURED = import.meta.env.VITE_DEMO_MODE === 'true';

/**
 * Submit a buyer inquiry to POST /api/inquiries.
 * Returns { ok, demoMode, message, data }.
 * Throws an Error on validation or unexpected server failure when backend is active.
 */
export async function submitBuyerInquiry(payload) {
  if (IS_DEMO_CONFIGURED) {
    return {
      ok: true,
      demoMode: true,
      message:
        'Demo Mode: Backend API is not configured. Your inquiry was validated locally and not persisted to a database.',
      data: payload,
    };
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/inquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // Backend server is not running or unreachable -> report Demo Mode transparently
    return {
      ok: true,
      demoMode: true,
      message:
        'Demo Mode: Export backend server is not connected. Your inquiry was validated locally; start the backend API to persist inquiries to PostgreSQL.',
      data: payload,
    };
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    if (response.status === 404 || response.status === 502 || response.status === 503) {
      return {
        ok: true,
        demoMode: true,
        message:
          'Demo Mode: Backend API endpoint (/api/inquiries) is not connected. Start the Express + PostgreSQL backend to enable live submissions.',
        data: payload,
      };
    }
    throw new Error('Unexpected response from the server. Please try again later.');
  }

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to submit inquiry.');
  }

  return {
    ok: true,
    demoMode: false,
    message: result.message || 'Your buyer inquiry has been received by our export desk.',
    data: result.data,
  };
}
