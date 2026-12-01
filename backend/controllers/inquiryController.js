import pool from '../config/database.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createInquiry(req, res) {
  const { companyName, businessEmail, productCategory, orderDetails } = req.body || {};

  if (!companyName || typeof companyName !== 'string' || !companyName.trim()) {
    return res.status(400).json({ error: 'Company / Full Name is required.' });
  }

  if (!businessEmail || typeof businessEmail !== 'string' || !EMAIL_REGEX.test(businessEmail.trim())) {
    return res.status(400).json({ error: 'A valid Business Email is required.' });
  }

  if (!productCategory || typeof productCategory !== 'string' || !productCategory.trim()) {
    return res.status(400).json({ error: 'Product Category is required.' });
  }

  if (!orderDetails || typeof orderDetails !== 'string' || !orderDetails.trim()) {
    return res.status(400).json({ error: 'Order Details are required.' });
  }

  try {
    const query = `
      INSERT INTO inquiries (company_name, business_email, product_category, order_details)
      VALUES ($1, $2, $3, $4)
      RETURNING id, company_name, business_email, product_category, order_details, created_at;
    `;
    const values = [
      companyName.trim(),
      businessEmail.trim(),
      productCategory.trim(),
      orderDetails.trim(),
    ];

    const { rows } = await pool.query(query, values);

    return res.status(201).json({
      message: 'Your buyer inquiry has been received by our export desk.',
      data: rows[0],
    });
  } catch (err) {
    console.error('Database error saving inquiry:', err);
    return res.status(500).json({
      error: 'Unable to save inquiry at this time. Please verify database connectivity.',
    });
  }
}
