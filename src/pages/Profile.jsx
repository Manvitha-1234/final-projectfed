import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Mail, Phone, Globe, ArrowLeft, CheckCircle } from 'lucide-react';

const MOCK_PROS = [
    { id: 1, name: 'Sarah Jenkins', role: 'UX Designer', rating: 4.9, location: 'New York, NY', hourly: '$85', tags: ['Figma', 'React', 'Prototyping'], bio: 'Passionate UX Designer with 5+ years of experience creating intuitive and user-centric digital products.' },
    { id: 2, name: 'David Chen', role: 'Full Stack Dev', rating: 5.0, location: 'San Francisco, CA', hourly: '$120', tags: ['Node.js', 'React', 'AWS'], bio: 'Full Stack Developer specializing in scalable web applications and cloud architecture.' },
    { id: 3, name: 'Emily Wilson', role: 'Content Writer', rating: 4.8, location: 'Remote', hourly: '$60', tags: ['SEO', 'Copywriting', 'Blogs'], bio: 'Creative Content Writer with a knack for storytelling and SEO optimization.' },
    { id: 4, name: 'Michael Ross', role: 'Plumber', rating: 4.7, location: 'Chicago, IL', hourly: '$90', tags: ['Repairs', 'Installations'], bio: 'Licensed Plumber with over 10 years of experience in residential and commercial plumbing.' },
    { id: 5, name: 'Jessica Lee', role: 'Legal Consultant', rating: 4.9, location: 'Boston, MA', hourly: '$200', tags: ['Contracts', 'IP Law'], bio: 'Experienced Legal Consultant providing expert advice on contracts and intellectual property.' },
    { id: 6, name: 'Tom Harris', role: 'Personal Trainer', rating: 4.8, location: 'Austin, TX', hourly: '$75', tags: ['Fitness', 'Nutrition'], bio: 'Certified Personal Trainer dedicated to helping clients achieve their fitness goals.' },
];

const Profile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const pro = MOCK_PROS.find(p => p.id === parseInt(id)) || MOCK_PROS[0]; // Fallback to first if not found

    const handleContact = () => {
        alert(`Message sent to ${pro.name}!`);
    };

    const handleHire = () => {
        alert(`Hiring request sent to ${pro.name}!`);
    };

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ marginBottom: '2rem', paddingLeft: 0 }}>
                <ArrowLeft size={20} /> Back to Search
            </button>

            <div className="glass-panel" style={{ padding: '3rem' }}>
                <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                            {pro.name[0]}
                        </div>
                        <div>
                            <h1 className="heading-lg" style={{ marginBottom: '0.5rem' }}>{pro.name}</h1>
                            <p style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '1rem' }}>{pro.role}</p>
                            <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)' }}>
                                <div className="flex-center" style={{ gap: '0.5rem' }}>
                                    <MapPin size={18} /> {pro.location}
                                </div>
                                <div className="flex-center" style={{ gap: '0.5rem' }}>
                                    <Star size={18} fill="#fbbf24" color="#fbbf24" /> {pro.rating} (120 reviews)
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <div className="heading-lg" style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>{pro.hourly}</div>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>per hour</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={handleContact} className="btn btn-ghost">Contact</button>
                            <button onClick={handleHire} className="btn btn-primary">Hire Now</button>
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>About</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '2rem' }}>
                            {pro.bio}
                        </p>

                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Skills</h3>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {pro.tags.map(tag => (
                                <span key={tag} style={{ padding: '0.5rem 1rem', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)' }}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(0,0,0,0.2)' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Verified Info</h3>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                                <CheckCircle size={20} color="#10b981" /> <span>Identity Verified</span>
                            </li>
                            <li className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                                <CheckCircle size={20} color="#10b981" /> <span>Payment Verified</span>
                            </li>
                            <li className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                                <CheckCircle size={20} color="#10b981" /> <span>Phone Verified</span>
                            </li>
                            <li className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                                <CheckCircle size={20} color="#10b981" /> <span>Email Verified</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
