import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { ShieldCheck } from 'lucide-react';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPasswordLogin, setShowPasswordLogin] = useState(false);
  
  const { loginWithPassword, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let finalEmail = email;
      if (email === 'admin') finalEmail = 'admin@gmail.com';
      if (email === 'student') finalEmail = 'student@gmail.com';
      if (email === 'teacher') finalEmail = 'teacher@gmail.com';
      
      await loginWithPassword(finalEmail, password);
      toast.success("Welcome back! Loading your profile...");
      navigate('/');
    } catch(err) {
      toast.error(err.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      toast.success("Successfully logged in with Google!");
      navigate('/');
    } catch(err) {
      toast.error(err.message || "Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-icon">
            <ShieldCheck size={32} />
          </div>
          <h1>AttendMatrix</h1>
          <p>Production Grade College ERP</p>
        </div>

        <div className="login-modes">
          {!showPasswordLogin ? (
            <div className="student-teacher-flow">
              <p className="mode-description">
                Secure access for Students and Faculty members.
              </p>
              
              <button 
                className="btn-google" 
                onClick={handleGoogleLogin} 
                disabled={loading}
              >
                <ShieldCheck size={20} />
                <span>{loading ? 'Connecting...' : 'Continue with Google'}</span>
              </button>

              <div className="divider">
                <span>OR</span>
              </div>

              <button 
                className="btn-primary" 
                onClick={() => setShowPasswordLogin(true)}
                style={{ width: '100%', marginBottom: '12px' }}
              >
                Login with Email & Password
              </button>

              <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <p style={{marginBottom: '4px'}}><b>Administrator:</b> admin / admin123</p>
                <p style={{marginBottom: '4px'}}><b>Faculty:</b> teacher / teacher123</p>
                <p><b>Student:</b> student / student123</p>
              </div>
            </div>
          ) : (
            <div className="admin-flow">
              <h3 style={{ textAlign: 'center', marginBottom: '20px', color: 'var(--text-primary)' }}>Member Login</h3>
              <form onSubmit={handleLogin} className="login-form">
                <div className="input-group">
                  <label>Email / Username</label>
                  <input 
                    type="text" 
                    placeholder="e.g. admin or student" 
                    required 
                    className="input-field" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                  />
                </div>
                <div className="input-group">
                  <label>Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    required 
                    className="input-field" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? 'Authenticating...' : 'Sign In'}
                </button>
                <div style={{ textAlign: 'center' }}>
                  <button 
                    type="button" 
                    className="btn-link" 
                    onClick={() => setShowPasswordLogin(false)}
                  >
                    Back to Google Access
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="login-footer">
          <p>Managed by Institute IT Department</p>
          <p className="v-tag">v2.1.0-PROD</p>
        </div>
      </div>
    </div>
  );
}
