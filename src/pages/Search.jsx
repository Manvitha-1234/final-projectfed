import React, { useState } from 'react';
import { Search as SearchIcon, MapPin, Star, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MOCK_PROS = [
    { id: 1, name: 'Sarah Jenkins', role: 'UX Designer', rating: 4.9, location: 'New York, NY', hourly: '$85', tags: ['Figma', 'React', 'Prototyping'] },
    { id: 2, name: 'David Chen', role: 'Full Stack Dev', rating: 5.0, location: 'San Francisco, CA', hourly: '$120', tags: ['Node.js', 'React', 'AWS'] },
    { id: 3, name: 'Emily Wilson', role: 'Content Writer', rating: 4.8, location: 'Remote', hourly: '$60', tags: ['SEO', 'Copywriting', 'Blogs'] },
    { id: 4, name: 'Michael Ross', role: 'Plumber', rating: 4.7, location: 'Chicago, IL', hourly: '$90', tags: ['Repairs', 'Installations'] },
    { id: 5, name: 'Jessica Lee', role: 'Legal Consultant', rating: 4.9, location: 'Boston, MA', hourly: '$200', tags: ['Contracts', 'IP Law'] },
    { id: 6, name: 'Tom Harris', role: 'Personal Trainer', rating: 4.8, location: 'Austin, TX', hourly: '$75', tags: ['Fitness', 'Nutrition'] },
];

const Search = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');
    const navigate = useNavigate();

    const filteredPros = MOCK_PROS.filter(pro =>
        pro.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pro.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div className="flex-between" style={{ marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 className="heading-lg" style={{ margin: 0 }}>Find Professionals</h1>

                <div className="glass-panel" style={{ display: 'flex', padding: '0.5rem', gap: '0.5rem' }}>
                    <div style={{ position: 'relative' }}>
                        <SearchIcon size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search by name or role..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: 'white',
                                padding: '0.75rem 1rem 0.75rem 3rem',
                                outline: 'none',
                                width: '300px'
                            }}
                        />
                    </div>
                    <button className="btn btn-ghost" style={{ padding: '0.5rem' }}>
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="grid-cols-3">
                {filteredPros.map(pro => (
                    <div key={pro.id} className="glass-panel" style={{ padding: '1.5rem', transition: 'transform 0.2s' }}>
                        <div className="flex-between" style={{ marginBottom: '1rem' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                {pro.name[0]}
                            </div>
                            <div className="badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                                {pro.hourly}/hr
                            </div>
                        </div>

                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{pro.name}</h3>
                        <p style={{ color: 'var(--primary)', marginBottom: '1rem', fontWeight: 500 }}>{pro.role}</p>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            <div className="flex-center" style={{ gap: '0.25rem' }}>
                                <Star size={16} fill="#fbbf24" color="#fbbf24" />
                                <span>{pro.rating}</span>
                            </div>
                            <div className="flex-center" style={{ gap: '0.25rem' }}>
                                <MapPin size={16} />
                                <span>{pro.location}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                            {pro.tags.map(tag => (
                                <span key={tag} style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <button onClick={() => navigate(`/profile/${pro.id}`)} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            View Profile
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Search;
