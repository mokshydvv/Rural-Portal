import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitComplaint } from '../services/api';

export default function SubmitComplaint() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ category: '', title: '', description: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await submitComplaint(form);
            alert('Complaint submitted successfully!');
            navigate('/my-complaints');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
        setLoading(false);
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>← Back</button>
                    <h2 style={styles.title}>📝 Submit Complaint</h2>
                </div>
                {error && <p style={styles.error}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <label style={styles.label}>Category</label>
                    <select style={styles.input} name="category" onChange={handleChange} required>
                        <option value="">Select a category</option>
                        <option value="Water">💧 Water</option>
                        <option value="Road">🛣️ Road</option>
                        <option value="Electricity">⚡ Electricity</option>
                        <option value="Health">🏥 Health</option>
                        <option value="Education">🎓 Education</option>
                        <option value="Other">📌 Other</option>
                    </select>

                    <label style={styles.label}>Title</label>
                    <input
                        style={styles.input}
                        name="title"
                        placeholder="Short title of your complaint"
                        onChange={handleChange}
                        required
                    />

                    <label style={styles.label}>Description</label>
                    <textarea
                        style={{ ...styles.input, height: '120px', resize: 'vertical' }}
                        name="description"
                        placeholder="Describe your problem in detail..."
                        onChange={handleChange}
                        required
                    />

                    <button style={styles.button} type="submit" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Complaint'}
                    </button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#f0f4f8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' },
    card: { background: 'white', padding: '2rem', borderRadius: '12px', width: '100%', maxWidth: '500px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
    header: { display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' },
    backBtn: { background: 'none', border: '1px solid #ccc', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' },
    title: { color: '#2e7d32' },
    label: { display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 'bold', color: '#555' },
    input: { width: '100%', padding: '10px', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #ccc', fontSize: '14px' },
    button: { width: '100%', padding: '12px', background: '#2e7d32', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px' },
    error: { color: 'red', marginBottom: '1rem', textAlign: 'center' }
};