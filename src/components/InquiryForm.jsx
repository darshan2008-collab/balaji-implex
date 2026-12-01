import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Send } from 'lucide-react';
import { submitBuyerInquiry } from '../services/api';

const PRODUCT_CATEGORIES = [
  'Home Textiles',
  'Spices',
  'Fruits & Vegetables',
  'General Export / Multiple Categories',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function InquiryForm({ selectedCategory, selectedItem }) {
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [productCategory, setProductCategory] = useState(PRODUCT_CATEGORIES[0]);
  const [orderDetails, setOrderDetails] = useState('');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'demo' | 'error', message: string }

  useEffect(() => {
    if (selectedCategory && PRODUCT_CATEGORIES.includes(selectedCategory)) {
      setProductCategory(selectedCategory);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedItem) {
      setOrderDetails((prev) =>
        prev.trim() ? prev : `Product Inquiry: ${selectedItem}\nQuantity / Packaging: `
      );
    }
  }, [selectedItem]);

  const validate = () => {
    const nextErrors = {};
    if (!companyName.trim()) {
      nextErrors.companyName = 'Company or full name is required.';
    }
    if (!businessEmail.trim()) {
      nextErrors.businessEmail = 'Business email is required.';
    } else if (!EMAIL_REGEX.test(businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!orderDetails.trim()) {
      nextErrors.orderDetails = 'Please specify your product requirements or order details.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitBuyerInquiry({
        companyName: companyName.trim(),
        businessEmail: businessEmail.trim(),
        productCategory,
        orderDetails: orderDetails.trim(),
      });

      setStatus({
        type: result.demoMode ? 'demo' : 'success',
        message: result.message,
      });

      // Clear form after successful submission
      setCompanyName('');
      setBusinessEmail('');
      setOrderDetails('');
      setErrors({});
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to submit your inquiry. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] border border-[#1A1C1A]/12 rounded-sm p-6 sm:p-8 lg:p-9">
      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#002D51] mb-2">
        Send a Buyer Inquiry
      </h3>
      <p className="text-sm text-[#1A1C1A]/75 mb-6">
        Share your target specifications, container volume, and destination port.
      </p>

      {status && (
        <div
          role="alert"
          className={`mb-6 p-4 rounded-sm border text-sm flex items-start gap-3 ${
            status.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-900'
              : status.type === 'demo'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          {status.type === 'error' ? (
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          ) : status.type === 'demo' ? (
            <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="companyName"
            className="block font-mono text-xs uppercase tracking-[0.12em] text-[#1A1C1A] font-medium mb-2"
          >
            Company / Full Name <span className="text-[#914C1E]">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g., Horizon Hospitality Group"
            required
            aria-invalid={Boolean(errors.companyName)}
            className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#1A1C1A]/20 rounded-sm text-sm text-[#1A1C1A] placeholder:text-[#1A1C1A]/40 focus:outline-none focus:border-[#002D51] focus:ring-1 focus:ring-[#002D51]"
          />
          {errors.companyName && (
            <p className="mt-1.5 text-xs text-red-700">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block font-mono text-xs uppercase tracking-[0.12em] text-[#1A1C1A] font-medium mb-2"
          >
            Business Email <span className="text-[#914C1E]">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            placeholder="procurement@company.com"
            required
            aria-invalid={Boolean(errors.businessEmail)}
            className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#1A1C1A]/20 rounded-sm text-sm text-[#1A1C1A] placeholder:text-[#1A1C1A]/40 focus:outline-none focus:border-[#002D51] focus:ring-1 focus:ring-[#002D51]"
          />
          {errors.businessEmail && (
            <p className="mt-1.5 text-xs text-red-700">{errors.businessEmail}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="productCategory"
            className="block font-mono text-xs uppercase tracking-[0.12em] text-[#1A1C1A] font-medium mb-2"
          >
            Product Category &amp; Order Details <span className="text-[#914C1E]">*</span>
          </label>
          <select
            id="productCategory"
            name="productCategory"
            value={productCategory}
            onChange={(e) => setProductCategory(e.target.value)}
            className="w-full px-4 py-3 mb-3 bg-[#FFFFFF] border border-[#1A1C1A]/20 rounded-sm text-sm text-[#1A1C1A] focus:outline-none focus:border-[#002D51] focus:ring-1 focus:ring-[#002D51]"
          >
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <textarea
            id="orderDetails"
            name="orderDetails"
            rows={4}
            value={orderDetails}
            onChange={(e) => setOrderDetails(e.target.value)}
            placeholder="Specify items, grade/GSM, packaging preferences, estimated volume, and destination port..."
            required
            aria-invalid={Boolean(errors.orderDetails)}
            className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#1A1C1A]/20 rounded-sm text-sm text-[#1A1C1A] placeholder:text-[#1A1C1A]/40 focus:outline-none focus:border-[#002D51] focus:ring-1 focus:ring-[#002D51] resize-y"
          />
          {errors.orderDetails && (
            <p className="mt-1.5 text-xs text-red-700">{errors.orderDetails}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 bg-[#002D51] text-white font-medium text-sm tracking-wide rounded-sm hover:bg-[#002D51]/90 disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#002D51] focus:ring-offset-2"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
        </button>
      </form>
    </div>
  );
}
