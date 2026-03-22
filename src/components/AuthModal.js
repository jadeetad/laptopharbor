import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AuthModal.css';

function PasswordField({ label, placeholder, value, onChange }) {
  const [show, setShow] = useState(false);
  return (
    <div className="auth-field">
      <label>{label}</label>
      <div className="pw-wrap">
        <input
          type={show ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
        <button type="button" className="pw-eye" onClick={() => setShow(v => !v)}>
          {show ?(
  <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
) : (
  <svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
)}
        </button>
      </div>
    </div>
  );
}



export default function AuthModal({ onClose }) {
  const { signIn, signUp } = useAuth();

  const [loginEmail, setLoginEmail]       = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError]       = useState('');
  const [loginLoading, setLoginLoading]   = useState(false);

  const [signupName, setSignupName]           = useState('');
  const [signupEmail, setSignupEmail]         = useState('');
  const [signupPassword, setSignupPassword]   = useState('');
  const [signupConfirm, setSignupConfirm]     = useState('');
  const [signupError, setSignupError]         = useState('');
  const [signupSuccess, setSignupSuccess]     = useState(false);
  const [signupLoading, setSignupLoading]     = useState(false);

  const handleLogin = async e => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    const { error } = await signIn(loginEmail, loginPassword);
    setLoginLoading(false);
    if (error) { setLoginError(error.message); return; }
    onClose();
  };

  const handleSignup = async e => {
    e.preventDefault();
    setSignupError('');
    if (signupPassword !== signupConfirm) { setSignupError('Passwords do not match'); return; }
    if (signupPassword.length < 6) { setSignupError('Password must be at least 6 characters'); return; }
    setSignupLoading(true);
    const [firstName, ...rest] = signupName.trim().split(' ');
    const lastName = rest.join(' ');
    const { error } = await signUp(signupEmail, signupPassword, firstName, lastName);
    setSignupLoading(false);
    if (error) { setSignupError(error.message); return; }
    setSignupSuccess(true);
  };

  const [activeTab, setActiveTab] = useState('login');

  return (
  <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="auth-modal">
      <button className="modal-x" onClick={onClose}>
        <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      {/* LOGIN */}
      <div className="auth-side">
        <div className="auth-lbl">Welcome back</div>
        <div className="auth-title">Sign in</div>
        {loginError && <div className="auth-error">{loginError}</div>}
        <form onSubmit={handleLogin}>
          <div className="auth-field">
            <label>Email address</label>
            <input type="email" placeholder="you@example.com" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required/>
          </div>
          <PasswordField label="Password" placeholder="••••••••" value={loginPassword} onChange={e => setLoginPassword(e.target.value)}/>
          <div className="auth-forgot"><a href="#">Forgot password?</a></div>
          <button className="auth-btn" type="submit" disabled={loginLoading}>
            {loginLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <div className="auth-hint">
          No account?{' '}
          <a href="#" onClick={e => {
            e.preventDefault();
            setSignupName(''); setSignupEmail(''); setSignupPassword(''); setSignupConfirm(''); setSignupError('');
          }}>Create one →</a>
        </div>
      </div>

      {/* SIGN UP */}
      <div className="auth-side auth-side-right">
        <div className="auth-lbl">New here</div>
        <div className="auth-title">Create account</div>
        {signupSuccess ? (
          <div className="auth-success">
            <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            <p>Account created! Check your email to confirm, then sign in.</p>
          </div>
        ) : (
          <>
            {signupError && <div className="auth-error">{signupError}</div>}
            <form onSubmit={handleSignup}>
              <div className="auth-field">
                <label>Full name</label>
                <input type="text" placeholder="Your name" value={signupName} onChange={e => setSignupName(e.target.value)} required/>
              </div>
              <div className="auth-field">
                <label>Email address</label>
                <input type="email" placeholder="you@example.com" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} required/>
              </div>
              <PasswordField label="Password" placeholder="••••••••" value={signupPassword} onChange={e => setSignupPassword(e.target.value)}/>
              <PasswordField label="Confirm password" placeholder="••••••••" value={signupConfirm} onChange={e => setSignupConfirm(e.target.value)}/>
              <button className="auth-btn" type="submit" disabled={signupLoading} style={{marginTop:'6px'}}>
                {signupLoading ? 'Creating...' : 'Create Account'}
              </button>
            </form>
            <div className="auth-hint">
              Have an account?{' '}
              <a href="#" onClick={e => {
                e.preventDefault();
                setLoginEmail(''); setLoginPassword(''); setLoginError('');
              }}>Sign in →</a>
            </div>
          </>
        )}
      </div>
    </div>
  </div>
);
}
