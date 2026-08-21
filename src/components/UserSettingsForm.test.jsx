import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import UserSettingsForm, {
  validateEmail,
  validateFullName,
  validatePassword,
} from './UserSettingsForm';

describe('validation helpers', () => {
  it('validates full name', () => {
    expect(validateFullName('')).toBe('Full name is required.');
    expect(validateFullName(' ')).toBe('Full name is required.');
    expect(validateFullName('A')).toBe('Full name must be at least 2 characters.');
    expect(validateFullName('Al')).toBe('');
    expect(validateFullName('  Al  ')).toBe('');
  });

  it('validates email', () => {
    expect(validateEmail('')).toBe('Email is required.');
    expect(validateEmail('not-an-email')).toBe(
      'Please enter a valid email address.',
    );
    expect(validateEmail('user@example.com')).toBe('');
    expect(validateEmail('  user@example.com  ')).toBe('');
  });

  it('validates password only when provided', () => {
    expect(validatePassword('')).toBe('');
    expect(validatePassword('short1')).toBe(
      'Password must be at least 8 characters.',
    );
    expect(validatePassword('longpassword')).toBe(
      'Password must contain at least one number.',
    );
    expect(validatePassword('password1')).toBe('');
  });
});

describe('UserSettingsForm', () => {
  it('shows inline errors on blur', async () => {
    const user = userEvent.setup();
    render(<UserSettingsForm submitDelayMs={0} />);

    const fullNameInput = screen.getByLabelText(/full name/i);
    await user.click(fullNameInput);
    await user.tab();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Full name is required.',
    );
    expect(fullNameInput).toHaveAttribute('aria-invalid', 'true');
  });

  it('prevents submission when required fields are invalid', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<UserSettingsForm onSubmit={onSubmit} submitDelayMs={0} />);

    await user.click(screen.getByRole('button', { name: /save settings/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(2);
    expect(
      screen.queryByText(/your settings have been saved successfully/i),
    ).not.toBeInTheDocument();
  });

  it('shows loading state and success banner on valid submit', async () => {
    const user = userEvent.setup();
    let resolveSubmit;
    const onSubmit = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveSubmit = resolve;
        }),
    );
    render(<UserSettingsForm onSubmit={onSubmit} submitDelayMs={0} />);

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/^email/i), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: /save settings/i }));

    expect(screen.getByRole('button', { name: /saving/i })).toBeDisabled();

    resolveSubmit();
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        password: undefined,
        notifications: false,
      });
    });

    expect(
      await screen.findByText(/your settings have been saved successfully/i),
    ).toBeInTheDocument();
  });

  it('blocks submit when password format is invalid', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<UserSettingsForm onSubmit={onSubmit} submitDelayMs={0} />);

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/^email/i), 'jane@example.com');
    await user.type(screen.getByLabelText(/^password/i), 'short');
    await user.click(screen.getByRole('button', { name: /save settings/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(
      screen.getByText(/password must be at least 8 characters/i),
    ).toBeInTheDocument();
  });

  it('submits with notifications enabled and optional password', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<UserSettingsForm onSubmit={onSubmit} submitDelayMs={0} />);

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/^email/i), 'jane@example.com');
    await user.type(screen.getByLabelText(/^password/i), 'securePass1');
    await user.click(screen.getByLabelText(/email notifications/i));
    await user.click(screen.getByRole('button', { name: /save settings/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        password: 'securePass1',
        notifications: true,
      });
    });
  });

  it('clears loading state when submit handler rejects', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue(new Error('Network error'));
    render(<UserSettingsForm onSubmit={onSubmit} submitDelayMs={0} />);

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/^email/i), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: /save settings/i }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /save settings/i })).toBeEnabled();
    });

    expect(
      screen.queryByText(/your settings have been saved successfully/i),
    ).not.toBeInTheDocument();
  });

  it('links labels to inputs for keyboard navigation', () => {
    render(<UserSettingsForm submitDelayMs={0} />);

    expect(screen.getByLabelText(/full name/i)).toHaveAttribute('id');
    expect(screen.getByLabelText(/^email/i)).toHaveAttribute('id');
    expect(screen.getByLabelText(/^password/i)).toHaveAttribute('id');
    expect(screen.getByLabelText(/email notifications/i)).toHaveAttribute(
      'type',
      'checkbox',
    );
  });
});
