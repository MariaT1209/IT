import React, { useState } from 'react';
import '../index.css'; 

const ForgotPassword = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if(email) {
        alert(`Un link de resetare a fost trimis la ${email} (simulare).`);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-modal">
        <h2 className="login-title">Forgot password</h2>
        
        <form onSubmit={handleSubmit}>
            <div className="input-group">
                <img 
                    src="/images/e-mail.png" 
                    alt="Email Icon" 
                    className="custom-input-icon" 
                />
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail"
                    className="login-input"
                    required
                />
            </div>
            
            <button type="submit" className="login-btn">Send</button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;