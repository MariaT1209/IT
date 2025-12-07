import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google'; 
import { jwtDecode } from "jwt-decode"; 
import '../index.css'; 

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
      if (location.state && location.state.successMessage) {
          setMessage(location.state.successMessage);
          window.history.replaceState({}, document.title);
      }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    try {
        const response = await fetch('http://localhost:4000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        
        const data = await response.json();

        if (!response.ok) {
            setError(data.message || 'Eroare la autentificare.');
        } else {
            login(data); 
            navigate('/profile');
        }
    } catch (err) {
        console.error("Eroare rețea:", err);
        setError("Nu s-a putut conecta la server.");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
        const decoded = jwtDecode(credentialResponse.credential);
        console.log("Google User:", decoded);

        const response = await fetch('http://localhost:4000/api/auth/google-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: credentialResponse.credential }),
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.message || 'Eroare la autentificarea Google.');
        } else {
            login(data); 
            navigate('/profile');
        }
    } catch (err) {
        console.error("Google Login Error:", err);
        setError("Eroare la conectarea cu Google.");
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-modal">
        <h2 className="login-title">
            Bine ai revenit<br />
            mare grătaragiu!
        </h2>

        {message && <div className="success-banner"><i className="fa-solid fa-check-circle"></i> {message}</div>}
        {error && <div className="error-banner">{error}</div>}
        
        <form onSubmit={handleSubmit}>
            <div className="input-group">
                <img src="/images/e-mail.png" alt="Email Icon" className="custom-input-icon" />
                <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="E-mail" 
                    className="login-input" 
                    required 
                />
            </div>

            <div className="input-group">
                <img src="/images/pass.png" alt="Password Icon" className="custom-input-icon" />
                <input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="Password" 
                    className="login-input" 
                    required 
                />
            </div>
            
            <button type="submit" className="login-btn">Log in</button>
        </form>

        <div style={{ margin: '20px 0', display: 'flex', justifyContent: 'center' }}>
            <div className="google-divider" style={{color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem'}}>sau</div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
            <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Login Failed")}
                theme="filled_black" 
                shape="pill"
            />
        </div>

        <div className="login-footer-links">
            <Link to="/forgot-password" className="forgot-password">Forgot password</Link>
            <p className="no-account-text">
                No account? Press here to <Link to="/register" className="signup-link">sign up</Link>.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;