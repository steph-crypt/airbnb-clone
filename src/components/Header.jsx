import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.scss';

export function Header() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo">
          <span className="site-header__logo-icon" aria-hidden="true">
            ◎
          </span>
          <span>staybnb</span>
        </Link>

        <nav className="site-header__nav" aria-label="Main">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')} end>
            Explore
          </NavLink>
          {isAuthenticated ? (
            <>
              <span className="site-header__user">Hi, {user?.name}</span>
              <button type="button" className="site-header__btn" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login" className="site-header__btn site-header__btn--primary">
              Log in
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
