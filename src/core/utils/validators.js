const BD_PHONE_REGEX = /^01[3-9]\d{8}$/;
const DUMMY_PHONE_PATTERNS = [/^01[3-9](\d)\1{7}$/, /^01[3-9](01234567|98765432|87654321)$/];

export function validateBdPhone(phone) {
  const clean = (phone || '').trim();
  if (!clean) return 'মোবাইল নম্বর দিন';
  if (!BD_PHONE_REGEX.test(clean)) {
    return '১১ ডিজিটের সঠিক বাংলাদেশি নম্বর দিন (যেমন: 01712345678)';
  }
  if (DUMMY_PHONE_PATTERNS.some((rx) => rx.test(clean))) {
    return 'অনুগ্রহ করে আপনার আসল মোবাইল নম্বর দিন';
  }
  return '';
}

export function validateBookingForm({ customerName, customerPhone, serviceIds }) {
  const fieldErrors = {};
  const trimmedName = (customerName || '').trim();

  if (!trimmedName) {
    fieldErrors.customerName = 'আপনার নাম লিখুন';
  } else if (trimmedName.length < 2) {
    fieldErrors.customerName = 'নাম কমপক্ষে ২ অক্ষরের হতে হবে';
  }

  const phoneError = validateBdPhone(customerPhone);
  if (phoneError) {
    fieldErrors.customerPhone = phoneError;
  }

  if (!Array.isArray(serviceIds) || serviceIds.length === 0) {
    fieldErrors.serviceIds = 'কমপক্ষে ১টি সার্ভিস সিলেক্ট করুন';
  }

  return {
    isValid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
  };
}

export function mapApiFieldErrors(errors = []) {
  const map = {};
  for (const item of errors) {
    if (item?.field && item?.message && !map[item.field]) {
      map[item.field] = item.message;
    }
  }
  return map;
}
