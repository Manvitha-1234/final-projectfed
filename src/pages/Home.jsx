import React from 'react';
import { Search, Star, Shield, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
            {/* Hero Section */}
            <section style={{ textAlign: 'center', marginBottom: '6rem' }}>
                <div className="badge animate-in">
                    ✨ The #1 Platform for Professionals
                </div>
                <h1 className="heading-xl animate-in delay-100" style={{ marginTop: '1.5rem' }}>
                    Connect with Top Talent <br />
                    <span style={{ color: 'var(--primary)' }}>Instantly.</span>
                </h1>
                <p className="text-lead animate-in delay-200" style={{ margin: '0 auto 2.5rem' }}>
                    Find the perfect professional for your needs or land your dream job.
                    Secure, fast, and reliable connections for everyone.
                </p>

                <div className="animate-in delay-300 flex-center" style={{ gap: '1rem' }}>
                    <Link to="/search" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                        Find a Professional <ArrowRight size={20} />
                    </Link>
                    <Link to="/jobs" className="btn btn-ghost" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                        Find Work
                    </Link>
                </div>
            </section>

            {/* Stats/Trust */}
            <section className="glass-panel animate-in delay-300" style={{
                padding: '3rem',
                marginBottom: '6rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '2rem',
                textAlign: 'center'
            }}>
                <div>
                    <h3 className="heading-lg" style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>10k+</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Active Professionals</p>
                </div>
                <div>
                    <h3 className="heading-lg" style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>50k+</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Jobs Completed</p>
                </div>
                <div>
                    <h3 className="heading-lg" style={{ color: '#10b981', marginBottom: '0.5rem' }}>98%</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Satisfaction Rate</p>
                </div>
            </section>

            {/* Features */}
            <section style={{ marginBottom: '6rem' }}>
                <h2 className="heading-lg" style={{ textAlign: 'center', marginBottom: '3rem' }}>Why Choose ProConnect?</h2>
                <div className="grid-cols-3">
                    <FeatureCard
                        icon={<Shield size={32} color="var(--primary)" />}
                        title="Verified Professionals"
                        desc="Every professional is vetted to ensure high-quality service and safety."
                    />
                    <FeatureCard
                        icon={<Zap size={32} color="var(--secondary)" />}
                        title="Instant Matching"
                        desc="Our AI-powered algorithm matches you with the right person in seconds."
                    />
                    <FeatureCard
                        icon={<Star size={32} color="#fbbf24" />}
                        title="Top Rated Services"
                        desc="Read reviews and ratings from real users to make informed decisions."
                    />
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="glass-panel" style={{ padding: '2rem', transition: 'transform 0.3s ease' }}>
        <div style={{
            background: 'rgba(255,255,255,0.05)',
            width: '60px',
            height: '60px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem'
        }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)' }}>{desc}</p>
    </div>
);

export default Home;
