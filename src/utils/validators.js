export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhone(phone) {
  const re = /^\+?[\d\s-()]{7,15}$/;
  return re.test(phone);
}

export function validateRequired(value) {
  return value.trim().length > 0;
}

export function validateForm(values) {
  const errors = {};

  if (!validateRequired(values.name || "")) {
    errors.name = "Name is required";
  }

  if (!validateRequired(values.email || "")) {
    errors.email = "Email is required";
  } else if (!validateEmail(values.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (values.phone && !validatePhone(values.phone)) {
    errors.phone = "Please enter a valid phone number";
  }

  if (!validateRequired(values.subject || "")) {
    errors.subject = "Subject is required";
  }

  if (!validateRequired(values.message || "")) {
    errors.message = "Message is required";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
}
