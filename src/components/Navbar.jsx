import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, User, Settings, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="glass-panel" style={{
            position: 'sticky',
            top: '1rem',
            zIndex: 100,
            margin: '0 1rem',
            padding: '1rem 2rem'
        }}>
            <div className="flex-between">
                <Link to="/" className="flex-center" style={{ gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        display: 'flex'
                    }}>
                        <Briefcase color="white" size={24} />
                    </div>
                    <span style={{
                        background: 'linear-gradient(to right, #fff, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        ProConnect
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/search" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Find Pros</Link>
                    <Link to="/jobs" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Find Jobs</Link>

                    {user ? (
                        <div className="flex-center" style={{ gap: '1rem' }}>
                            <Link to="/dashboard" className="btn btn-ghost" style={{ padding: '0.5rem 1rem' }}>
                                <User size={18} />
                                <span>{user.name}</span>
                            </Link>
                            <button onClick={handleLogout} className="btn btn-ghost" style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex-center" style={{ gap: '1rem' }}>
                            <Link to="/login" className="btn btn-ghost">Log In</Link>
                            <Link to="/login" className="btn btn-primary">Get Started</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
