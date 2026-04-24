import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [protectedData, setProtectedData] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProtectedData = async () => {
            try {
                const { data } = await api.get('/protected');
                setProtectedData(data);
            } catch (err) {
                setError('Failed to fetch protected data. Please try logging in again.');
            }
        };

        fetchProtectedData();
    }, []);

    return (
        <div className="container">
            <h1 style={{ marginBottom: '0.5rem' }}>Dashboard</h1>
            <p style={{ marginBottom: '2rem' }}>Welcome to your secure area.</p>

            <div className="glass-panel">
                <h3 style={{ color: 'var(--primary)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                    User Information
                </h3>
                {user ? (
                    <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <div><strong>ID:</strong> <span style={{ color: 'var(--text-muted)' }}>{user.id}</span></div>
                        <div><strong>Name:</strong> <span style={{ color: 'var(--text-muted)' }}>{user.name}</span></div>
                        <div><strong>Email:</strong> <span style={{ color: 'var(--text-muted)' }}>{user.email}</span></div>
                        <div>
                            <strong>Role:</strong> 
                            <span style={{ 
                                marginLeft: '0.5rem', 
                                padding: '0.2rem 0.6rem', 
                                background: user.role === 'admin' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                                color: user.role === 'admin' ? '#c4b5fd' : '#93c5fd',
                                borderRadius: '999px',
                                fontSize: '0.8rem'
                            }}>
                                {user.role.toUpperCase()}
                            </span>
                        </div>
                    </div>
                ) : (
                    <p>Loading user info...</p>
                )}
            </div>

            <div className="glass-panel" style={{ marginTop: '2rem' }}>
                <h3 style={{ color: 'var(--accent)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                    Protected API Response
                </h3>
                {error ? (
                    <p className="error-message" style={{ marginTop: '1rem' }}>{error}</p>
                ) : protectedData ? (
                    <pre style={{ 
                        background: 'rgba(0,0,0,0.3)', 
                        padding: '1rem', 
                        borderRadius: '8px', 
                        marginTop: '1rem',
                        overflowX: 'auto',
                        color: '#6ee7b7'
                    }}>
                        {JSON.stringify(protectedData, null, 2)}
                    </pre>
                ) : (
                    <p style={{ marginTop: '1rem' }}>Fetching data from secured backend...</p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
