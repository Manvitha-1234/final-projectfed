import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Briefcase, Shield, LifeBuoy } from 'lucide-react';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (role) => {
        login(role);
        navigate('/dashboard');
    };

    return (
        <div className="container flex-center" style={{ minHeight: '80vh' }}>
            <div className="glass-panel" style={{ padding: '3rem', maxWidth: '500px', width: '100%', textAlign: 'center' }}>
                <h1 className="heading-lg" style={{ marginBottom: '0.5rem' }}>Welcome Back</h1>
                <p className="text-lead" style={{ fontSize: '1rem', margin: '0 auto 2rem' }}>Select a role to simulate login:</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button onClick={() => handleLogin('user')} className="btn btn-ghost" style={{ justifyContent: 'flex-start', padding: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '8px', marginRight: '1rem' }}>
                            <User size={20} color="#6366f1" />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 'bold' }}>User</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hire professionals</div>
                        </div>
                    </button>

                    <button onClick={() => handleLogin('professional')} className="btn btn-ghost" style={{ justifyContent: 'flex-start', padding: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '8px', marginRight: '1rem' }}>
                            <Briefcase size={20} color="#ec4899" />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 'bold' }}>Professional</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Find work</div>
                        </div>
                    </button>

                    <button onClick={() => handleLogin('admin')} className="btn btn-ghost" style={{ justifyContent: 'flex-start', padding: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px', marginRight: '1rem' }}>
                            <Shield size={20} color="#10b981" />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 'bold' }}>Admin</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Manage platform</div>
                        </div>
                    </button>

                    <button onClick={() => handleLogin('support')} className="btn btn-ghost" style={{ justifyContent: 'flex-start', padding: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '8px', marginRight: '1rem' }}>
                            <LifeBuoy size={20} color="#f59e0b" />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 'bold' }}>Customer Support</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Resolve issues</div>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
