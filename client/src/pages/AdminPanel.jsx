import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllComplaints, updateComplaint, addScheme, addAnnouncement } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminPanel() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reply, setReply] = useState({});
    const [status, setStatus] = useState({});
    const [activeTab, setActiveTab] = useState('complaints');

    // Scheme form
    const [scheme, setScheme] = useState({ name: '', description: '', eligibility: '', deadline: '' });

    // Announcement form
    const [announcement, setAnnouncement] = useState({ title: '', message: '' });

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/dashboard');
            return;
        }
        getAllComplaints()
            .then(res => setComplaints(res.data))
            .catch(err => console.log(err))
            .finally(() => setLoading(false));
    }, []);

    const handleUpdate = async (id) => {
        try {
            await updateComplaint(id, {
                status: status[id],
                adminReply: reply[id]
            });
            alert('Complaint updated!');
            const res = await getAllComplaints();
            setComplaints(res.data);
        } catch (err) {
            alert('Error updating complaint');
        }
    };

    const handleAddScheme = async (e) => {
        e.preventDefault();
        try {
            await addScheme(scheme);
            alert('Scheme added successfully!');
            setScheme({ name: '', description: '', eligibility: '', deadline: '' });
        } catch (err) {
            alert('Error adding scheme');
        }
    };

    const handleAddAnnouncement = async (e) => {
        e.preventDefault();
        try {
            await addAnnouncement(announcement);
            alert('Announcement posted successfully!');
            setAnnouncement({ title: '', message: '' });
        } catch (err) {
            alert('Error posting announcement');
        }
    };

    const getStatusColor = (s) => {
        if (s === 'Resolved') return '#2e7d32';
        if (s === 'In Progress') return '#f57c00';
        return '#c62828';
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={styles.container}>

            {/* Navbar */}
            <div style={styles.navbar}>
                <h2 style={styles.navTitle}>🏡 Village Portal — Admin Panel</h2>
                <div style={styles.navRight}>
                    <span style={styles.welcome}>Hello, {user?.name} 👋</span>
                    <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
                </div>
            </div>

            <div style={styles.content}>

                {/* Stats */}
                <div style={styles.statsRow}>
                    <div style={styles.statCard}>
                        <h3>{complaints.length}</h3>
                        <p>Total Complaints</p>
                    </div>
                    <div style={styles.statCard}>
                        <h3>{complaints.filter(c => c.status === 'Pending').length}</h3>
                        <p>Pending</p>
                    </div>
                    <div style={styles.statCard}>
                        <h3>{complaints.filter(c => c.status === 'In Progress').length}</h3>
                        <p>In Progress</p>
                    </div>
                    <div style={styles.statCard}>
                        <h3>{complaints.filter(c => c.status === 'Resolved').length}</h3>
                        <p>Resolved</p>
                    </div>
                </div>

                {/* Tabs */}
                <div style={styles.tabRow}>
                    <button
                        style={{ ...styles.tabBtn, background: activeTab === 'complaints' ? '#1565c0' : 'white', color: activeTab === 'complaints' ? 'white' : '#333' }}
                        onClick={() => setActiveTab('complaints')}
                    >
                        📝 Complaints
                    </button>
                    <button
                        style={{ ...styles.tabBtn, background: activeTab === 'schemes' ? '#1565c0' : 'white', color: activeTab === 'schemes' ? 'white' : '#333' }}
                        onClick={() => setActiveTab('schemes')}
                    >
                        📋 Add Scheme
                    </button>
                    <button
                        style={{ ...styles.tabBtn, background: activeTab === 'announcements' ? '#1565c0' : 'white', color: activeTab === 'announcements' ? 'white' : '#333' }}
                        onClick={() => setActiveTab('announcements')}
                    >
                        📢 Post Announcement
                    </button>
                </div>

                {/* COMPLAINTS TAB */}
                {activeTab === 'complaints' && (
                    <div>
                        {loading && <p style={styles.msg}>Loading...</p>}
                        {!loading && complaints.length === 0 && (
                            <p style={styles.msg}>No complaints submitted yet.</p>
                        )}
                        <div style={styles.list}>
                            {complaints.map((c) => (
                                <div key={c._id} style={styles.card}>
                                    <div style={styles.cardTop}>
                                        <div>
                                            <span style={styles.category}>{c.category}</span>
                                            <span style={{ ...styles.statusBadge, background: getStatusColor(c.status) }}>
                                                {c.status}
                                            </span>
                                        </div>
                                        <p style={styles.date}>{new Date(c.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <h3 style={styles.complaintTitle}>{c.title}</h3>
                                    <p style={styles.description}>{c.description}</p>
                                    <div style={styles.villagerInfo}>
                                        <span>👤 {c.userId?.name}</span>
                                        <span>📱 {c.userId?.mobile}</span>
                                        <span>📍 {c.userId?.village}</span>
                                    </div>
                                    <div style={styles.controls}>
                                        <select
                                            style={styles.select}
                                            defaultValue={c.status}
                                            onChange={(e) => setStatus({ ...status, [c._id]: e.target.value })}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Resolved">Resolved</option>
                                        </select>
                                        <input
                                            style={styles.replyInput}
                                            placeholder="Type your reply to villager..."
                                            defaultValue={c.adminReply}
                                            onChange={(e) => setReply({ ...reply, [c._id]: e.target.value })}
                                        />
                                        <button style={styles.updateBtn} onClick={() => handleUpdate(c._id)}>
                                            Update
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* SCHEMES TAB */}
                {activeTab === 'schemes' && (
                    <div style={styles.formCard}>
                        <h3 style={styles.formTitle}>Add New Government Scheme</h3>
                        <form onSubmit={handleAddScheme}>
                            <label style={styles.label}>Scheme Name</label>
                            <input
                                style={styles.input}
                                placeholder="e.g. PM Awas Yojana"
                                value={scheme.name}
                                onChange={(e) => setScheme({ ...scheme, name: e.target.value })}
                                required
                            />
                            <label style={styles.label}>Description</label>
                            <textarea
                                style={{ ...styles.input, height: '100px', resize: 'vertical' }}
                                placeholder="Describe the scheme..."
                                value={scheme.description}
                                onChange={(e) => setScheme({ ...scheme, description: e.target.value })}
                                required
                            />
                            <label style={styles.label}>Eligibility</label>
                            <input
                                style={styles.input}
                                placeholder="e.g. BPL families only"
                                value={scheme.eligibility}
                                onChange={(e) => setScheme({ ...scheme, eligibility: e.target.value })}
                                required
                            />
                            <label style={styles.label}>Deadline (optional)</label>
                            <input
                                style={styles.input}
                                placeholder="e.g. 31 December 2025"
                                value={scheme.deadline}
                                onChange={(e) => setScheme({ ...scheme, deadline: e.target.value })}
                            />
                            <button style={styles.submitBtn} type="submit">
                                Add Scheme
                            </button>
                        </form>
                    </div>
                )}

                {/* ANNOUNCEMENTS TAB */}
                {activeTab === 'announcements' && (
                    <div style={styles.formCard}>
                        <h3 style={styles.formTitle}>Post New Announcement</h3>
                        <form onSubmit={handleAddAnnouncement}>
                            <label style={styles.label}>Title</label>
                            <input
                                style={styles.input}
                                placeholder="e.g. Water supply will be off tomorrow"
                                value={announcement.title}
                                onChange={(e) => setAnnouncement({ ...announcement, title: e.target.value })}
                                required
                            />
                            <label style={styles.label}>Message</label>
                            <textarea
                                style={{ ...styles.input, height: '120px', resize: 'vertical' }}
                                placeholder="Write the full announcement message..."
                                value={announcement.message}
                                onChange={(e) => setAnnouncement({ ...announcement, message: e.target.value })}
                                required
                            />
                            <button style={styles.submitBtn} type="submit">
                                Post Announcement
                            </button>
                        </form>
                    </div>
                )}

            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#f0f4f8' },
    navbar: { background: '#1565c0', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    navTitle: { color: 'white', fontSize: '1.1rem' },
    navRight: { display: 'flex', alignItems: 'center', gap: '1rem' },
    welcome: { color: 'white', fontSize: '14px' },
    logoutBtn: { background: 'white', color: '#1565c0', border: 'none', padding: '6px 14px', borderRadius: '6px', fontWeight: 'bold' },
    content: { padding: '2rem' },
    statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' },
    statCard: { background: 'white', padding: '1.2rem', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' },
    tabRow: { display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' },
    tabBtn: { padding: '10px 20px', borderRadius: '8px', border: '1px solid #ccc', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
    msg: { textAlign: 'center', color: '#888', marginTop: '2rem' },
    list: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    card: { background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' },
    cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' },
    category: { background: '#e3f2fd', color: '#1565c0', padding: '3px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', marginRight: '8px' },
    statusBadge: { color: 'white', padding: '3px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' },
    date: { fontSize: '12px', color: '#999' },
    complaintTitle: { fontSize: '1rem', marginBottom: '0.4rem', color: '#333' },
    description: { fontSize: '14px', color: '#666', marginBottom: '0.8rem' },
    villagerInfo: { display: 'flex', gap: '1rem', fontSize: '13px', color: '#555', background: '#f5f5f5', padding: '8px 12px', borderRadius: '8px', marginBottom: '1rem', flexWrap: 'wrap' },
    controls: { display: 'flex', gap: '0.8rem', alignItems: 'center', flexWrap: 'wrap' },
    select: { padding: '8px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' },
    replyInput: { flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px', minWidth: '200px' },
    updateBtn: { background: '#1565c0', color: 'white', border: 'none', padding: '8px 18px', borderRadius: '6px', fontSize: '14px', cursor: 'pointer' },
    formCard: { background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', maxWidth: '600px' },
    formTitle: { color: '#1565c0', marginBottom: '1.5rem' },
    label: { display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 'bold', color: '#555' },
    input: { width: '100%', padding: '10px', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #ccc', fontSize: '14px' },
    submitBtn: { width: '100%', padding: '12px', background: '#1565c0', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }
};