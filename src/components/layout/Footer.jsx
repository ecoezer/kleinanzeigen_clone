import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>Kleinanzeigen</h4>
                        <ul>
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>Press</li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Support</h4>
                        <ul>
                            <li>Help Center</li>
                            <li>Safety Tips</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Legal</h4>
                        <ul>
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                            <li>Impressum</li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Kleinanzeigen Clone. All rights reserved.</p>
                </div>
            </div>

            <style>{`
        .footer {
          background-color: white;
          border-top: 1px solid var(--color-border);
          padding: var(--space-8) 0 var(--space-4);
          margin-top: auto;
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--space-8);
          margin-bottom: var(--space-8);
        }

        .footer-section h4 {
          font-weight: 600;
          margin-bottom: var(--space-4);
          color: var(--color-text-main);
        }

        .footer-section ul li {
          margin-bottom: var(--space-2);
          color: var(--color-text-secondary);
          cursor: pointer;
        }

        .footer-section ul li:hover {
          color: var(--color-primary);
          text-decoration: underline;
        }

        .footer-bottom {
          border-top: 1px solid var(--color-border);
          padding-top: var(--space-4);
          text-align: center;
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
        }
      `}</style>
        </footer>
    );
};

export default Footer;
