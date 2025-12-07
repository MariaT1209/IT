import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    telephone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError('Parola invalidă: Cele două parole nu coincid!');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          telephone: formData.telephone,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'A apărut o eroare la înregistrare.');
      } else {
        navigate('/login', { 
            state: { successMessage: "Autentificat cu succes! Te rugăm să te loghezi." } 
        });
      }

    } catch (err) {
      console.error(err);
      setError('Nu s-a putut conecta la server. Verifică conexiunea.');
    }
  };

  return (
    <div className="register-page-wrapper">
      <div className="signup-modal">
        <h2 className="signup-title">Gata să devii șef pe grătare?</h2>
        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit}>
          
          <div className="input-group">
            <img src="/images/fn.png" alt="User" className="custom-input-icon" />
            <input
              type="text"
              name="fullName"
              placeholder="Full name"
              value={formData.fullName}
              onChange={handleChange}
              className="signup-input"
              required
            />
          </div>

          <div className="input-group">
            <img src="/images/t.png" alt="Phone" className="custom-input-icon" />
            <input
              type="tel"
              name="telephone"
              placeholder="Telephone"
              value={formData.telephone}
              onChange={handleChange}
              className="signup-input"
              required
            />
          </div>

          <div className="input-group">
            <img src="/images/e-mail.png" alt="Email" className="custom-input-icon" />
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              value={formData.email}
              onChange={handleChange}
              className="signup-input"
              required
            />
          </div>

          <div className="input-group">
            <img src="/images/pass.png" alt="Pass" className="custom-input-icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="signup-input"
              required
            />
          </div>

          <div className="input-group">
            <img src="/images/pass.png" alt="Pass" className="custom-input-icon" />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="signup-input"
              required
            />
          </div>

          <button type="submit" className="signup-btn">Sign up</button>
        </form>
      </div>
    </div>
  );
};

export default Register;