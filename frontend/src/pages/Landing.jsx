import React from 'react';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { user } = useAuth();

  return (
    <div>
        <section className="hero">
            <div className="container hero-grid">
                <img 
                    src="/images/elemente.png" 
                    alt="Elemente decorative gratar" 
                    className="hero-background-image" 
                />
                
                <div className="hero-center">
                    <img 
                        src="/images/tema.png" 
                        alt="Pimp Your Grill Logo" 
                        className="hero-logo-image"
                    />
                </div>
            </div>
        </section>

        <section className="cta-banner">
            <div className="container">
                {user ? (
                    <div className="logged-in-banner-box">
                        Ai intrat în cont. Aici ar trebui cineva de la PR să vină cu un text mai bun :)
                    </div>
                ) : (
                    <h2>Înregistrează-te pentru a intra și tu în cea mai mare rețea de grătaragii din lume!</h2>
                )}
            </div>
        </section>

        <section className="main-content">
            <div className="container bottom-wrapper">
                <img 
                    src="/images/imagine jos.png" 
                    alt="Peter si gratare" 
                    className="bottom-single-image" 
                />
            </div>
        </section>
    </div>
  );
};

export default Landing;