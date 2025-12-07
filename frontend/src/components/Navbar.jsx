import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../index.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
      return location.pathname === path ? 'active-link' : '';
  };

  return (
    <header>
        <div className="container header-content">
            <div className="logo">
                <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
                    Pimp Your Grill
                </Link>
                <img src="/images/IT.png" alt="IT Logo" className="navbar-it-logo" />
            </div>

            <nav>
                <ul>
                    {user ? (
                        <>
                            <li>
                                <Link to="/profile" className={`nav-btn ${isActive('/profile')}`}>
                                    Profil
                                </Link>
                            </li>
                            <li>
                                <Link to="/grills" className={isActive('/grills')}>
                                    Best grills
                                </Link>
                            </li>
                            <li>
                                <button onClick={logout} className="nav-btn">
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/grills" className={isActive('/grills')}>Best grills</Link></li>
                            <li>
                                <Link to="/login" className={`nav-btn ${isActive('/login')}`}>
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link to="/register" className={`nav-btn ${isActive('/register')}`}>
                                    Register
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </div>
    </header>
  );
};

export default Navbar;