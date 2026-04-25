import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSchemes } from '../services/api';

export default function Schemes() {
    const navigate = useNavigate();
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getSchemes()
            .then(res => setSchemes(res.data))
            .catch(err => console.log(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>← Back</button>
                <h2 style={styles.title}>📋 Government Schemes</h2>
            </div>

            {loading && <p style={styles.msg}>Loading...</p>}
            {!loading && schemes.length === 0 && (
                <p style={styles.msg}>No schemes available right now.</p>
            )}

            <div style={styles.list}>
                {schemes.map((s) => (
                    <div key={s._id} style={styles.card}>
                        <h3 style={styles.schemeName}>{s.name}</h3>
                        <p style={styles.description}>{s.description}</p>
                        <div style={styles.infoRow}>
                            <span style={styles.tag}>✅ Eligibility: {s.eligibility}</span>
                            {s.deadline && <span style={styles.tag}>📅 Deadline: {s.deadline}</span>}
                        </div>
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
    schemeName: { color: '#1565c0', marginBottom: '0.5rem' },
    description: { fontSize: '14px', color: '#555', marginBottom: '0.8rem' },
    infoRow: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
    tag: { background: '#e8f5e9', color: '#2e7d32', padding: '4px 10px', borderRadius: '20px', fontSize: '13px' }
};