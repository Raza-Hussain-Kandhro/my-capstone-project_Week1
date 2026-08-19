import { useState } from 'react';
import FormField from './FormField.jsx';
import {
  INITIAL_PROFILE,
  hasErrors,
  validateProfile,
} from '../utils/profileValidation.js';

export default function ProfileSettingsForm({ initialValues = INITIAL_PROFILE, onSave }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setStatus('idle');
    setSubmitError('');

    if (touched[name]) {
      const nextErrors = validateProfile({ ...values, [name]: value });
      setErrors((current) => ({ ...current, [name]: nextErrors[name] }));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));

    const nextErrors = validateProfile(values);
    setErrors((current) => ({ ...current, [name]: nextErrors[name] }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validateProfile(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      username: true,
      email: true,
      phone: true,
      bio: true,
      location: true,
      website: true,
    });

    if (hasErrors(validationErrors)) {
      return;
    }

    setStatus('submitting');

    try {
      await onSave?.(values);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setSubmitError(error?.message || 'Something went wrong. Please try again.');
    }
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setStatus('idle');
    setSubmitError('');
  }

  const bioLength = values.bio.length;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <header className="mb-8 border-b border-slate-100 pb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
          Account
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Profile settings</h1>
        <p className="mt-2 text-sm text-slate-600">
          Update your personal details. Required fields are marked with an asterisk.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormField
            id="fullName"
            label="Full name"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.fullName ? errors.fullName : ''}
            placeholder="Jane Doe"
            required
          />
        </div>

        <FormField
          id="username"
          label="Username"
          value={values.username}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.username ? errors.username : ''}
          hint="3–20 characters; letters, numbers, and underscores only."
          placeholder="janedoe"
          required
        />

        <FormField
          id="email"
          label="Email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.email ? errors.email : ''}
          placeholder="jane@example.com"
          required
        />

        <FormField
          id="phone"
          label="Phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.phone ? errors.phone : ''}
          placeholder="+1 (555) 123-4567"
        />

        <FormField
          id="location"
          label="Location"
          value={values.location}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.location ? errors.location : ''}
          placeholder="San Francisco, CA"
        />

        <div className="sm:col-span-2">
          <FormField
            id="website"
            label="Website"
            type="url"
            value={values.website}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.website ? errors.website : ''}
            placeholder="https://your-site.com"
          />
        </div>

        <div className="sm:col-span-2">
          <FormField
            id="bio"
            label="Bio"
            value={values.bio}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.bio ? errors.bio : ''}
            multiline
            rows={4}
            maxLength={280}
            placeholder="Tell others a little about yourself."
            hint={`${bioLength}/280 characters`}
          />
        </div>
      </div>

      {submitError && (
        <p role="alert" className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {submitError}
        </p>
      )}

      {status === 'success' && (
        <p
          role="status"
          className="mt-6 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          Profile saved successfully.
        </p>
      )}

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={handleReset}
          disabled={status === 'submitting'}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </form>
  );
}
