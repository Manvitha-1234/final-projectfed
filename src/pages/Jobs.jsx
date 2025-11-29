import React, { useState } from 'react';
import { Briefcase, MapPin, DollarSign, Clock, Filter, Search as SearchIcon } from 'lucide-react';

const MOCK_JOBS = [
    { id: 1, title: 'Senior React Developer', company: 'TechCorp', type: 'Full-time', location: 'Remote', salary: '$120k - $150k', posted: '2 days ago', tags: ['React', 'TypeScript', 'Node.js'] },
    { id: 2, title: 'UX/UI Designer', company: 'Creative Studio', type: 'Contract', location: 'New York, NY', salary: '$80 - $100/hr', posted: '1 day ago', tags: ['Figma', 'Prototyping', 'User Research'] },
    { id: 3, title: 'Marketing Manager', company: 'Growth Inc.', type: 'Full-time', location: 'San Francisco, CA', salary: '$100k - $130k', posted: '3 days ago', tags: ['SEO', 'Content Strategy', 'Analytics'] },
    { id: 4, title: 'Freelance Copywriter', company: 'StartUp Two', type: 'Freelance', location: 'Remote', salary: '$50/hr', posted: '5 hours ago', tags: ['Copywriting', 'Blogs', 'Social Media'] },
    { id: 5, title: 'DevOps Engineer', company: 'Cloud Systems', type: 'Full-time', location: 'Austin, TX', salary: '$130k - $160k', posted: '1 week ago', tags: ['AWS', 'Docker', 'Kubernetes'] },
    { id: 6, title: 'Mobile App Developer', company: 'Appify', type: 'Contract', location: 'London, UK', salary: '$90/hr', posted: '4 days ago', tags: ['React Native', 'iOS', 'Android'] },
];

const Jobs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [appliedJobs, setAppliedJobs] = useState([]);

    const filteredJobs = MOCK_JOBS.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleApply = (id) => {
        if (appliedJobs.includes(id)) return;
        setAppliedJobs([...appliedJobs, id]);
        alert('Application submitted successfully!');
    };

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div className="flex-between" style={{ marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 className="heading-lg" style={{ margin: 0 }}>Find Jobs</h1>

                <div className="glass-panel" style={{ display: 'flex', padding: '0.5rem', gap: '0.5rem' }}>
                    <div style={{ position: 'relative' }}>
                        <SearchIcon size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search jobs or companies..."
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
                {filteredJobs.map(job => (
                    <div key={job.id} className="glass-panel" style={{ padding: '1.5rem', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div className="flex-between" style={{ marginBottom: '1rem', alignItems: 'flex-start' }}>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{job.title}</h3>
                                <p style={{ color: 'var(--primary)', fontWeight: 500 }}>{job.company}</p>
                            </div>
                            <div className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8' }}>
                                {job.type}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
                                <MapPin size={16} />
                                <span>{job.location}</span>
                            </div>
                            <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
                                <DollarSign size={16} />
                                <span>{job.salary}</span>
                            </div>
                            <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
                                <Clock size={16} />
                                <span>{job.posted}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', marginTop: 'auto' }}>
                            {job.tags.map(tag => (
                                <span key={tag} style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <button
                            onClick={() => handleApply(job.id)}
                            className={`btn ${appliedJobs.includes(job.id) ? 'btn-ghost' : 'btn-primary'}`}
                            style={{ width: '100%', justifyContent: 'center' }}
                            disabled={appliedJobs.includes(job.id)}
                        >
                            {appliedJobs.includes(job.id) ? 'Applied' : 'Apply Now'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Jobs;
