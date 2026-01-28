import '../styles/Header.css';
// import sporty from '../assets/sporty.png?url';

export const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          {/* <img src={sporty} alt="SportyBet Logo" className="logo-icon" /> */}
          <div className="logo-text">
            <h1>SportyBetglitcH</h1>
            <p className="tagline">⚡ Balance Booster Service</p>
          </div>
        </div>
        <div className="header-badge">
          <span className="badge-icon">✓</span>
          <span className="badge-text">Secure & Verified</span>
        </div>
      </div>
    </header>
  );
};
