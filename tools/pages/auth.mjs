// simple-portal-ui — Authentication pages (login, register, password reset, email confirmation)
import { authPage, icon, illustration } from '../lib.mjs';

const field = ({ label, type = 'text', placeholder = '', id, action = '', value = '' }) => `<label class="spui-field spui-field--lg spui-mb-4" style="display:flex">
      <span class="spui-field__label">${label}</span>
      <span class="spui-input-wrap spui-w-100">
        <input class="spui-input spui-input--lg" ${id ? `id="${id}"` : ''} type="${type}" placeholder="${placeholder}"${value ? ` value="${value}"` : ''}>
        ${action}
      </span>
    </label>`;

const eye = (id) => `<button class="spui-input-action" type="button" data-spui-password-toggle="#${id}" aria-label="Show password">${icon('eye', { size: 20 })}</button>`;

export function loginPage() {
  const card = `<section class="spui-auth__card">
    <h1 class="spui-auth__title">Sign In</h1>
    <p class="spui-auth__subtitle">Welcome back! Please enter your details.</p>
    <form onsubmit="event.preventDefault()">
      ${field({ label: 'Email Address', type: 'email', placeholder: 'name@example.com', id: 'loginEmail' })}
      ${field({ label: 'Password', type: 'password', placeholder: 'Enter your password', id: 'loginPassword', action: eye('loginPassword') })}
      <div class="spui-form-row spui-mb-6">
        <label class="spui-check"><input type="checkbox" checked><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Remember me</span></label>
        <a href="password-reset.html" class="spui-body-sm spui-fw-500">Forgot your password?</a>
      </div>
      <button class="spui-btn spui-btn--block spui-btn--lg" type="submit">Sign In</button>
      <div class="spui-divider-text">Or sign in using:</div>
      <div class="spui-form-stack" style="gap:12px">
        <button class="spui-btn spui-btn--white spui-btn--block spui-btn--icon" type="button">${icon('google', { size: 20 })}<span>Sign in with Google</span></button>
        <button class="spui-btn spui-btn--white spui-btn--block spui-btn--icon" type="button">${icon('facebook', { size: 20 })}<span>Sign in with Facebook</span></button>
      </div>
    </form>
    <p class="spui-auth__footer">Don't have an account? <a href="register.html" class="spui-fw-600">Create Account</a></p>
  </section>`;
  return authPage({ title: 'Sign In', card, prefix: '../../' });
}

export function registerPage() {
  const card = `<section class="spui-auth__card">
    <h1 class="spui-auth__title">Create Account</h1>
    <p class="spui-auth__subtitle">Start your 14-day free trial — no credit card required.</p>
    <form onsubmit="event.preventDefault()">
      ${field({ label: 'Full Name', placeholder: 'X\'eriya Ponald', id: 'regName' })}
      ${field({ label: 'Email Address', type: 'email', placeholder: 'name@example.com', id: 'regEmail' })}
      ${field({ label: 'Password', type: 'password', placeholder: 'At least 8 characters', id: 'regPassword', action: eye('regPassword') })}
      <label class="spui-check spui-mb-6"><input type="checkbox" required><span class="spui-check__box">${icon('check', { size: 14 })}</span><span class="spui-body-sm">I agree to the <a href="../pricing.html">Terms of Service</a> and <a href="../settings-notifications.html">Privacy Policy</a></span></label>
      <button class="spui-btn spui-btn--block" type="submit">Create Account</button>
      <div class="spui-divider-text">Or sign up with:</div>
      <div class="spui-form-stack" style="gap:12px">
        <button class="spui-btn spui-btn--white spui-btn--block spui-btn--icon" type="button">${icon('google', { size: 20 })}<span>Sign up with Google</span></button>
        <button class="spui-btn spui-btn--white spui-btn--block spui-btn--icon" type="button">${icon('apple', { size: 20 })}<span>Sign up with Apple</span></button>
      </div>
    </form>
    <p class="spui-auth__footer">Already have an account? <a href="login.html" class="spui-fw-600">Sign In</a></p>
  </section>`;
  return authPage({ title: 'Create Account', card, prefix: '../../' });
}

export function passwordResetPage() {
  const card = `<section class="spui-auth__card" style="text-align:center">
    <div style="display:flex;justify-content:center;margin-bottom:16px">${illustration('secure', { size: 120 })}</div>
    <h1 class="spui-auth__title">Reset Password</h1>
    <p class="spui-auth__subtitle">Enter your email and we'll send you instructions to reset your password.</p>
    <form onsubmit="event.preventDefault()" style="text-align:left">
      ${field({ label: 'Email Address', type: 'email', placeholder: 'name@example.com', id: 'resetEmail' })}
      <button class="spui-btn spui-btn--block spui-btn--lg" type="submit">Send Reset Link</button>
    </form>
    <div class="spui-divider-text">Remembered your password?</div>
    <a class="spui-btn spui-btn--white spui-btn--block spui-btn--lg spui-btn--icon" href="login.html">${icon('arrow-left', { size: 20 })}<span>Back to Sign In</span></a>
  </section>`;
  return authPage({ title: 'Reset Password', card, prefix: '../../' });
}

export function emailConfirmationPage() {
  const card = `<section class="spui-auth__card" style="text-align:center">
    <div style="display:flex;justify-content:center;margin-bottom:16px">${illustration('mail', { size: 120 })}</div>
    <h1 class="spui-auth__title">Check Your Email</h1>
    <p class="spui-auth__subtitle">We sent a password reset link to <strong class="spui-text-heading">jessica.smith@example.com</strong>. Click the link to reset your password.</p>
    <form onsubmit="event.preventDefault()" style="text-align:left">
      ${field({ label: 'Email Address', type: 'email', value: 'jessica.smith@example.com', id: 'confirmEmail' })}
      <button class="spui-btn spui-btn--block spui-btn--lg" type="submit">Resend Email</button>
    </form>
    <div class="spui-divider-text">Didn't receive the email?</div>
    <a class="spui-btn spui-btn--white spui-btn--block spui-btn--lg spui-btn--icon" href="login.html">${icon('arrow-left', { size: 20 })}<span>Back to Sign In</span></a>
  </section>`;
  return authPage({ title: 'Email Confirmation', card, prefix: '../../' });
}

export function registrationCompletePage() {
  const card = `<section class="spui-auth__card" style="text-align:center">
    <div style="display:flex;justify-content:center;margin-bottom:16px">${illustration('success', { size: 120 })}</div>
    <h1 class="spui-auth__title">Almost There!</h1>
    <p class="spui-auth__subtitle">Your account has been created. Please verify your email address to activate your store.</p>
    <div class="spui-d-flex spui-justify-center spui-mb-6">${icon('mail', { size: 24 })}<span class="spui-fw-500 spui-text-strong" style="margin-left:8px">jessica.smith@example.com</span></div>
    <a class="spui-btn spui-btn--block spui-btn--lg spui-btn--icon" href="login.html">${icon('check-circle', { size: 20 })}<span>Verify Email &amp; Continue</span></a>
    <div class="spui-divider-text">Didn't receive any mail?</div>
    <button class="spui-btn spui-btn--white spui-btn--block spui-btn--lg spui-btn--icon" type="button">${icon('refresh', { size: 20 })}<span>Resend Confirmation Email</span></button>
  </section>`;
  return authPage({ title: 'Registration Complete', card, prefix: '../../' });
}
