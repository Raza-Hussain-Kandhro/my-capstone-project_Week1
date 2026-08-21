import { useCallback, useId, useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFullName(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Full name is required.';
  if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
  return '';
}

export function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Email is required.';
  if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
  return '';
}

export function validatePassword(value) {
  if (!value) return '';
  if (value.length < 8) return 'Password must be at least 8 characters.';
  if (!/\d/.test(value)) return 'Password must contain at least one number.';
  return '';
}

const INITIAL_FORM = {
  fullName: '',
  email: '',
  password: '',
  notifications: false,
};

const INITIAL_TOUCHED = {
  fullName: false,
  email: false,
  password: false,
};

function UserSettingsForm({ onSubmit, submitDelayMs = 800 }) {
  const formId = useId();
  const fullNameId = `${formId}-full-name`;
  const emailId = `${formId}-email`;
  const passwordId = `${formId}-password`;
  const notificationsId = `${formId}-notifications`;

  const fullNameErrorId = `${fullNameId}-error`;
  const emailErrorId = `${emailId}-error`;
  const passwordErrorId = `${passwordId}-error`;

  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const runValidation = useCallback((values) => {
    return {
      fullName: validateFullName(values.fullName),
      email: validateEmail(values.email),
      password: validatePassword(values.password),
    };
  }, []);

  const hasErrors = (validationErrors) =>
    Object.values(validationErrors).some(Boolean);

  const updateField = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      const validationErrors = runValidation(next);
      setErrors(validationErrors);
      return next;
    });
    setSuccessMessage('');
  };

  const handleBlur = (field, value) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      setErrors(runValidation(next));
      return next;
    });
  };

  const shouldShowError = (field) =>
    (touched[field] || submitAttempted) && Boolean(errors[field]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitAttempted(true);
    setSuccessMessage('');

    const validationErrors = runValidation(form);
    setErrors(validationErrors);

    if (hasErrors(validationErrors)) return;

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password || undefined,
        notifications: form.notifications,
      };

      if (onSubmit) {
        await onSubmit(payload);
      } else {
        await new Promise((resolve) => setTimeout(resolve, submitDelayMs));
      }

      setSuccessMessage('Your settings have been saved successfully.');
      setForm(INITIAL_FORM);
      setTouched(INITIAL_TOUCHED);
      setSubmitAttempted(false);
      setErrors({});
    } catch {
      setSuccessMessage('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900">User Settings</h2>
        <p className="mt-1 text-sm text-slate-600">
          Update your profile information and preferences.
        </p>
      </header>

      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          {successMessage}
        </div>
      )}

      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5"
        aria-busy={isSubmitting}
      >
        <div>
          <label
            htmlFor={fullNameId}
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Full Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id={fullNameId}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={form.fullName}
            onChange={(event) => updateField('fullName', event.target.value)}
            onBlur={(event) => handleBlur('fullName', event.target.value)}
            aria-invalid={shouldShowError('fullName')}
            aria-describedby={
              shouldShowError('fullName') ? fullNameErrorId : undefined
            }
            disabled={isSubmitting}
            className={`w-full rounded-lg border px-3 py-2 text-slate-900 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 ${
              shouldShowError('fullName')
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
            }`}
          />
          {shouldShowError('fullName') && (
            <p
              id={fullNameErrorId}
              role="alert"
              className="mt-1.5 text-sm text-red-600"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={emailId}
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Email <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            onBlur={(event) => handleBlur('email', event.target.value)}
            aria-invalid={shouldShowError('email')}
            aria-describedby={
              shouldShowError('email') ? emailErrorId : undefined
            }
            disabled={isSubmitting}
            className={`w-full rounded-lg border px-3 py-2 text-slate-900 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 ${
              shouldShowError('email')
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
            }`}
          />
          {shouldShowError('email') && (
            <p
              id={emailErrorId}
              role="alert"
              className="mt-1.5 text-sm text-red-600"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={passwordId}
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <input
            id={passwordId}
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={(event) => updateField('password', event.target.value)}
            onBlur={(event) => handleBlur('password', event.target.value)}
            aria-invalid={shouldShowError('password')}
            aria-describedby={
              shouldShowError('password') ? passwordErrorId : undefined
            }
            disabled={isSubmitting}
            className={`w-full rounded-lg border px-3 py-2 text-slate-900 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 ${
              shouldShowError('password')
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
            }`}
          />
          <p className="mt-1 text-xs text-slate-500">
            Optional. Minimum 8 characters with at least one number.
          </p>
          {shouldShowError('password') && (
            <p
              id={passwordErrorId}
              role="alert"
              className="mt-1.5 text-sm text-red-600"
            >
              {errors.password}
            </p>
          )}
        </div>

        <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3">
          <input
            id={notificationsId}
            name="notifications"
            type="checkbox"
            checked={form.notifications}
            onChange={(event) =>
              updateField('notifications', event.target.checked)
            }
            disabled={isSubmitting}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 disabled:cursor-not-allowed"
          />
          <div>
            <label
              htmlFor={notificationsId}
              className="block text-sm font-medium text-slate-700"
            >
              Email notifications
            </label>
            <p className="text-xs text-slate-500">
              Receive updates about account activity and product news.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-indigo-400"
        >
          {isSubmitting && (
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
              aria-hidden="true"
            />
          )}
          <span>{isSubmitting ? 'Saving...' : 'Save Settings'}</span>
        </button>
      </form>
    </section>
  );
}

export default UserSettingsForm;
