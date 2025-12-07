import React from 'react';

const Footer = () => {
  return (
    <footer>
        <div className="container footer-content">
            <div className="contact-text">Contact</div>
            
            <div className="social-icons">
                <img 
                    src="/images/sm.png" 
                    alt="Social Media Icons" 
                    className="footer-sm-image" 
                />
            </div>
        </div>
    </footer>
  );
};

export default Footer;