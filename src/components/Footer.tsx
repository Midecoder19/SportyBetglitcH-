import '../styles/Footer.css';
import sporty from '../assets/sporty.png?url';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <img src={sporty} alt="SportyBet Logo" className="footer-logo" />
        <p>&copy; 2026 SportyBetglitcH. All rights reserved.</p>
        <p className="disclaimer">
          Use this service responsibly. Ensure all details are accurate before submission.
        </p>
      </div>
    </footer>
  );
};
