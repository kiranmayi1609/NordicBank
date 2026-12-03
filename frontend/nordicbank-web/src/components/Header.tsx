function Header() {
  return (
    <header className="header">
      <div>
        <h2>Welcome to NordicBank</h2>
        <p>Your digital banking dashboard</p>
      </div>

      <div className="header-user">
        <span>Demo User</span>
        <div className="user-avatar">DU</div>
      </div>
    </header>
  );
}

export default Header;