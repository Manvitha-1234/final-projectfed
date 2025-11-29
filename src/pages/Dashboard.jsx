import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, Briefcase, Settings, DollarSign, MessageSquare, Activity, Star } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();

    if (!user) {
        return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Please log in to view dashboard.</div>;
    }

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div className="flex-between" style={{ marginBottom: '3rem' }}>
                <div>
                    <h1 className="heading-lg" style={{ marginBottom: '0.5rem' }}>Welcome back, {user.name}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Here's what's happening with your account today.</p>
                </div>
                <div className="badge" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Account
                </div>
            </div>

            {user.role === 'admin' && <AdminDashboard />}
            {user.role === 'professional' && <ProfessionalDashboard />}
            {user.role === 'user' && <UserDashboard />}
            {user.role === 'support' && <SupportDashboard />}
        </div>
    );
};

const StatCard = ({ icon, title, value, color }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ padding: '1rem', borderRadius: '12px', background: `rgba(${color}, 0.1)`, color: `rgb(${color})` }}>
            {icon}
        </div>
        <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{title}</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{value}</h3>
        </div>
    </div>
);

const AdminDashboard = () => (
    <>
        <div className="grid-cols-3" style={{ marginBottom: '3rem' }}>
            <StatCard icon={<Users size={24} />} title="Total Users" value="12,450" color="99, 102, 241" />
            <StatCard icon={<Briefcase size={24} />} title="Active Jobs" value="3,210" color="236, 72, 153" />
            <StatCard icon={<Activity size={24} />} title="Platform Revenue" value="$45,200" color="16, 185, 129" />
        </div>

        <h2 className="heading-lg" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Recent Activity</h2>
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                        <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>User</th>
                        <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Action</th>
                        <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Date</th>
                        <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {[1, 2, 3].map(i => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                            <td style={{ padding: '1rem' }}>User #{1000 + i}</td>
                            <td style={{ padding: '1rem' }}>New Registration</td>
                            <td style={{ padding: '1rem' }}>2 mins ago</td>
                            <td style={{ padding: '1rem' }}><span className="badge">Active</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </>
);

const ProfessionalDashboard = () => {
    const [messages, setMessages] = useState([
        { id: 1, client: 'TechCorp Inc.', text: 'Hey, can we discuss the project timeline?' },
        { id: 2, client: 'StartUp Two', text: 'Is the logo ready for review?' },
        { id: 3, client: 'John Doe', text: 'Thanks for the great work!' }
    ]);

    const handleViewAll = () => {
        alert('Navigating to all messages...');
    };

    return (
        <>
            <div className="grid-cols-3" style={{ marginBottom: '3rem' }}>
                <StatCard icon={<DollarSign size={24} />} title="Total Earnings" value="$8,450" color="16, 185, 129" />
                <StatCard icon={<Briefcase size={24} />} title="Active Projects" value="4" color="99, 102, 241" />
                <StatCard icon={<Star size={24} />} title="Rating" value="4.9" color="251, 191, 36" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div>
                    <h2 className="heading-lg" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Active Jobs</h2>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                            <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.2rem' }}>E-commerce Website Redesign</h3>
                                <span className="badge">In Progress</span>
                            </div>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Client: TechCorp Inc.</p>
                            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
                                <div style={{ width: '75%', height: '100%', background: 'var(--primary)', borderRadius: '3px' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.2rem' }}>Mobile App Logo</h3>
                                <span className="badge" style={{ color: '#fbbf24', background: 'rgba(251, 191, 36, 0.1)', borderColor: 'rgba(251, 191, 36, 0.2)' }}>Pending Review</span>
                            </div>
                            <p style={{ color: 'var(--text-muted)' }}>Client: StartUp Two</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="heading-lg" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Messages</h2>
                    <div className="glass-panel" style={{ padding: '1.5rem' }}>
                        {messages.map(msg => (
                            <div key={msg.id} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface-hover)' }}></div>
                                <div>
                                    <h4 style={{ fontSize: '0.9rem' }}>{msg.client}</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        <button onClick={handleViewAll} className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>View All</button>
                    </div>
                </div>
            </div>
        </>
    );
};

const UserDashboard = () => (
    <>
        <div className="grid-cols-3" style={{ marginBottom: '3rem' }}>
            <StatCard icon={<Briefcase size={24} />} title="Hired Pros" value="12" color="99, 102, 241" />
            <StatCard icon={<DollarSign size={24} />} title="Total Spent" value="$2,450" color="236, 72, 153" />
            <StatCard icon={<MessageSquare size={24} />} title="Unread Messages" value="2" color="16, 185, 129" />
        </div>

        <h2 className="heading-lg" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>My Hires</h2>
        <div className="glass-panel" style={{ padding: '2rem' }}>
            {[1, 2].map(i => (
                <div key={i} className="flex-between" style={{ padding: '1rem', borderBottom: '1px solid var(--border)', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ width: '50px', height: '50px', borderRadius: '8px', background: 'var(--surface-hover)' }}></div>
                        <div>
                            <h3 style={{ fontSize: '1.1rem' }}>Professional Name</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Web Development</p>
                        </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div className="badge" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>Active</div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Started 2 days ago</p>
                    </div>
                </div>
            ))}
        </div>
    </>
);

const SupportDashboard = () => {
    const [tickets, setTickets] = useState([
        { id: 1, user: 'User Name', issue: 'Login Issue', priority: 'High' },
        { id: 2, user: 'John Doe', issue: 'Payment Failed', priority: 'Medium' },
        { id: 3, user: 'Jane Smith', issue: 'Profile Update', priority: 'Low' },
        { id: 4, user: 'Mike Ross', issue: 'Bug Report', priority: 'High' }
    ]);

    const handleResolve = (id) => {
        setTickets(tickets.filter(t => t.id !== id));
        alert(`Ticket #${id} resolved!`);
    };

    return (
        <>
            <div className="grid-cols-3" style={{ marginBottom: '3rem' }}>
                <StatCard icon={<MessageSquare size={24} />} title="Open Tickets" value={tickets.length} color="236, 72, 153" />
                <StatCard icon={<Activity size={24} />} title="Avg Response Time" value="2m" color="99, 102, 241" />
                <StatCard icon={<Star size={24} />} title="Satisfaction" value="4.8" color="16, 185, 129" />
            </div>

            <h2 className="heading-lg" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Support Tickets</h2>
            <div className="glass-panel" style={{ padding: '2rem' }}>
                {tickets.length > 0 ? (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Ticket ID</th>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>User</th>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Issue</th>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Priority</th>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tickets.map(t => (
                                <tr key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem' }}>#T-84{t.id}</td>
                                    <td style={{ padding: '1rem' }}>{t.user}</td>
                                    <td style={{ padding: '1rem' }}>{t.issue}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span className="badge" style={{
                                            color: t.priority === 'High' ? '#f59e0b' : t.priority === 'Medium' ? '#3b82f6' : '#10b981',
                                            borderColor: `rgba(${t.priority === 'High' ? '245, 158, 11' : t.priority === 'Medium' ? '59, 130, 246' : '16, 185, 129'}, 0.2)`,
                                            background: `rgba(${t.priority === 'High' ? '245, 158, 11' : t.priority === 'Medium' ? '59, 130, 246' : '16, 185, 129'}, 0.1)`
                                        }}>
                                            {t.priority}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <button onClick={() => handleResolve(t.id)} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>Resolve</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                        No open tickets. Great job!
                    </div>
                )}
            </div>
        </>
    );
};

export default Dashboard;
