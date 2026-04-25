import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={styles.container}>

            {/* Top Navbar */}
            <div style={styles.navbar}>
                <h2 style={styles.navTitle}>🏡 Village Portal</h2>
                <div style={styles.navRight}>
                    <span style={styles.welcome}>Hello, {user?.name} 👋</span>
                    <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
                </div>
            </div>

            {/* Main Content */}
            <div style={styles.content}>

                {/* Info Card */}
                <div style={styles.infoCard}>
                    <p>📍 Village: <strong>{user?.village || 'Not set'}</strong></p>
                    <p>📱 Mobile: <strong>{user?.mobile}</strong></p>
                    <p>👤 Role: <strong>{user?.role}</strong></p>
                </div>

                {/* Menu Cards */}
                <h3 style={styles.sectionTitle}>What do you need help with?</h3>
                <div style={styles.grid}>

                    <div style={styles.card} onClick={() => navigate('/submit-complaint')}>
                        <div style={styles.cardIcon}>📝</div>
                        <h4>Submit Complaint</h4>
                        <p>Report a problem in your village</p>
                    </div>

                    <div style={styles.card} onClick={() => navigate('/my-complaints')}>
                        <div style={styles.cardIcon}>🔍</div>
                        <h4>Track Complaint</h4>
                        <p>Check status of your complaints</p>
                    </div>

                    <div style={styles.card} onClick={() => navigate('/schemes')}>
                        <div style={styles.cardIcon}>📋</div>
                        <h4>Govt. Schemes</h4>
                        <p>View available government schemes</p>
                    </div>

                    <div style={styles.card} onClick={() => navigate('/announcements')}>
                        <div style={styles.cardIcon}>📢</div>
                        <h4>Announcements</h4>
                        <p>Latest news from your village</p>
                    </div>

                    <div style={styles.card}>
                        <div style={styles.cardIcon}>🚨</div>
                        <h4>Emergency Contacts</h4>
                        <p>Police: 100 | Ambulance: 108 | Fire: 101</p>
                    </div>

                </div>
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#f0f4f8' },
    navbar: { background: '#2e7d32', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    navTitle: { color: 'white', fontSize: '1.3rem' },
    navRight: { display: 'flex', alignItems: 'center', gap: '1rem' },
    welcome: { color: 'white', fontSize: '14px' },
    logoutBtn: { background: 'white', color: '#2e7d32', border: 'none', padding: '6px 14px', borderRadius: '6px', fontWeight: 'bold' },
    content: { padding: '2rem' },
    infoCard: { background: 'white', padding: '1rem 1.5rem', borderRadius: '10px', marginBottom: '2rem', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', display: 'flex', gap: '2rem', flexWrap: 'wrap' },
    sectionTitle: { marginBottom: '1rem', color: '#333', fontSize: '1.1rem' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' },
    card: { background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s' },
    cardIcon: { fontSize: '2rem', marginBottom: '0.5rem' },
};