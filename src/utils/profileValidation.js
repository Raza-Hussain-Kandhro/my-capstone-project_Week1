const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;

export const INITIAL_PROFILE = {
  fullName: '',
  username: '',
  email: '',
  phone: '',
  bio: '',
  location: '',
  website: '',
};

export function validateProfile(values) {
  const errors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (fullName.length > 80) {
    errors.fullName = 'Full name must be 80 characters or fewer.';
  }

  const username = values.username.trim();
  if (!username) {
    errors.username = 'Username is required.';
  } else if (!USERNAME_PATTERN.test(username)) {
    errors.username =
      'Username must be 3–20 characters and use only letters, numbers, or underscores.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  const phone = values.phone.trim();
  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Enter a valid phone number.';
  }

  const bio = values.bio.trim();
  if (bio.length > 280) {
    errors.bio = 'Bio must be 280 characters or fewer.';
  }

  const location = values.location.trim();
  if (location.length > 100) {
    errors.location = 'Location must be 100 characters or fewer.';
  }

  const website = values.website.trim();
  if (website) {
    try {
      const url = new URL(website.startsWith('http') ? website : `https://${website}`);
      if (!['http:', 'https:'].includes(url.protocol)) {
        errors.website = 'Enter a valid website URL.';
      }
    } catch {
      errors.website = 'Enter a valid website URL.';
    }
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
