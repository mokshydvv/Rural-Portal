import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyComplaints } from '../services/api';

export default function MyComplaints() {
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getMyComplaints()
            .then(res => setComplaints(res.data))
            .catch(err => console.log(err))
            .finally(() => setLoading(false));
    }, []);

    const getStatusColor = (status) => {
        if (status === 'Resolved') return '#2e7d32';
        if (status === 'In Progress') return '#f57c00';
        return '#c62828';
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>← Back</button>
                <h2 style={styles.title}>🔍 My Complaints</h2>
            </div>

            {loading && <p style={styles.msg}>Loading...</p>}
            {!loading && complaints.length === 0 && (
                <p style={styles.msg}>You have not submitted any complaints yet.</p>
            )}

            <div style={styles.list}>
                {complaints.map((c) => (
                    <div key={c._id} style={styles.card}>
                        <div style={styles.cardTop}>
                            <span style={styles.category}>{c.category}</span>
                            <span style={{ ...styles.status, background: getStatusColor(c.status) }}>
                                {c.status}
                            </span>
                        </div>
                        <h3 style={styles.complaintTitle}>{c.title}</h3>
                        <p style={styles.description}>{c.description}</p>
                        {c.adminReply && (
                            <div style={styles.replyBox}>
                                <strong>Admin Reply:</strong> {c.adminReply}
                            </div>
                        )}
                        <p style={styles.date}>
                            Submitted: {new Date(c.createdAt).toLocaleDateString()}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#f0f4f8', padding: '2rem' },
    header: { display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' },
    backBtn: { background: 'none', border: '1px solid #ccc', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' },
    title: { color: '#2e7d32' },
    msg: { textAlign: 'center', color: '#888', marginTop: '2rem' },
    list: { display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '700px', margin: '0 auto' },
    card: { background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' },
    cardTop: { display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' },
    category: { background: '#e8f5e9', color: '#2e7d32', padding: '3px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' },
    status: { color: 'white', padding: '3px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' },
    complaintTitle: { fontSize: '1rem', marginBottom: '0.4rem', color: '#333' },
    description: { fontSize: '14px', color: '#666', marginBottom: '0.5rem' },
    replyBox: { background: '#e8f5e9', padding: '8px 12px', borderRadius: '8px', fontSize: '14px', marginBottom: '0.5rem' },
    date: { fontSize: '12px', color: '#999' }
};