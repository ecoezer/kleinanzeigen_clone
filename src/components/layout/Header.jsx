import React from 'react';
import { Search, MessageCircle, User, PlusCircle, Menu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/global.css';

const Header = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-inner flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="logo flex items-center gap-2">
            <div className="logo-icon">K</div>
            <span className="logo-text">Kleinanzeigen</span>
          </Link>

          {/* Search Bar - Hidden on mobile initially, visible on desktop */}
          <div className="search-bar-wrapper">
            <form className="search-bar flex" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="What are you looking for?"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-btn btn-primary">
                <Search className="icon" />
              </button>
            </form>
          </div>

          {/* Actions */}
          <nav className="nav-actions flex items-center gap-4">
            <Link to="/messages" className="nav-item flex items-center gap-2">
              <MessageCircle className="icon" />
              <span className="nav-label">Messages</span>
            </Link>
            <Link to="/dashboard" className="nav-item flex items-center gap-2">
              <User className="icon" />
              <span className="nav-label">My Account</span>
            </Link>
            <Link to="/post" className="btn btn-primary">
              <PlusCircle className="icon" />
              <span>Post Ad</span>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-btn icon-btn">
            <Menu className="icon" />
          </button>
        </div>
      </div>

      <style>{`
        .header {
          background-color: var(--color-primary);
          color: var(--color-text-inverse);
          padding: var(--space-3) 0;
          box-shadow: var(--shadow-md);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-inner {
          height: 100%;
        }

        .logo {
          text-decoration: none;
          color: white;
          font-weight: 700;
          font-size: var(--font-size-xl);
        }

        .logo-icon {
          background: var(--color-accent);
          color: var(--color-primary);
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm);
        }

        .search-bar-wrapper {
          flex: 1;
          max-width: 600px;
          margin: 0 var(--space-8);
        }

        .search-bar {
          background: white;
          border-radius: var(--radius-md);
          overflow: hidden;
          padding: 2px;
        }

        .search-input {
          flex: 1;
          border: none;
          padding: var(--space-2) var(--space-4);
          font-size: var(--font-size-md);
          outline: none;
        }

        .search-btn {
          border-radius: var(--radius-sm);
          width: 40px;
          padding: 0;
        }

        .nav-item {
          color: rgba(255,255,255, 0.9);
          font-weight: 500;
          font-size: var(--font-size-sm);
        }
        
        .nav-item:hover {
          color: white;
        }

        .nav-label {
          display: none;
        }

        .mobile-menu-btn {
          display: none;
          color: white;
        }

        @media (min-width: 768px) {
          .nav-label {
            display: inline;
          }
          .mobile-menu-btn {
            display: none;
          }
        }
        
        @media (max-width: 768px) {
          .search-bar-wrapper {
             display: none; 
          }
           .nav-actions {
            display: none;
           }
           .mobile-menu-btn {
            display: block;
           }
        }
      `}</style>
    </header>
  );
};

export default Header;
