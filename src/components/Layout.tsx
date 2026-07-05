import { Link } from 'react-router-dom';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
}

export function Layout({ children, showNav = true }: LayoutProps) {
  return (
    <div className="layout">
      {showNav && (
        <header className="header">
          <Link to="/" className="logo">
            <span className="logo-dots">
              <span className="dot dot-pink" />
              <span className="dot dot-orange" />
              <span className="dot dot-cyan" />
            </span>
            <span className="logo-text">أثر</span>
          </Link>
        </header>
      )}
      <main className="main-content">{children}</main>
    </div>
  );
}
