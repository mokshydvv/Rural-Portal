import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAnnouncements } from '../services/api';

export default function Announcements() {
    const navigate = useNavigate();
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAnnouncements()
            .then(res => setAnnouncements(res.data))
            .catch(err => console.log(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>← Back</button>
                <h2 style={styles.title}>📢 Announcements</h2>
            </div>

            {loading && <p style={styles.msg}>Loading...</p>}
            {!loading && announcements.length === 0 && (
                <p style={styles.msg}>No announcements right now.</p>
            )}

            <div style={styles.list}>
                {announcements.map((a) => (
                    <div key={a._id} style={styles.card}>
                        <h3 style={styles.announcementTitle}>{a.title}</h3>
                        <p style={styles.message}>{a.message}</p>
                        <p style={styles.date}>{new Date(a.createdAt).toLocaleDateString()}</p>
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
    card: { background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', borderLeft: '4px solid #2e7d32' },
    announcementTitle: { color: '#333', marginBottom: '0.5rem' },
    message: { fontSize: '14px', color: '#555', marginBottom: '0.5rem' },
    date: { fontSize: '12px', color: '#999' }
};