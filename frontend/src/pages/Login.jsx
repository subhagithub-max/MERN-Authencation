import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { setAccessToken } from '../api/axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const token = queryParams.get('accessToken');
        const err = queryParams.get('error');

        if (err) {
            setError(err === 'auth_failed' ? 'Social Authentication Failed' : 'Server Error occur during social login');
        }

        if (token) {
            setAccessToken(token);
            // Reload context/user dynamically by redirecting
            navigate('/dashboard');
            window.location.reload(); 
        }
    }, [location, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    const handleSocialLogin = (provider) => {
        window.location.href = `http://localhost:5000/api/auth/${provider}`;
    };

    return (
        <div className="container">
            <div className="auth-split-container">
                <div className="auth-image-panel" style={{ backgroundImage: "url('/images/login_bg.png')" }}>
                    <div className="auth-image-overlay">
                        <div className="auth-image-text">
                            <h2>Welcome Back</h2>
                            <p>Experience the most secure and beautifully designed authentication platform.</p>
                        </div>
                    </div>
                </div>
                <div className="auth-form-panel">
                    <div style={{ maxWidth: '400px', width: '100%', margin: '0 auto' }}>
                        <h2>Sign In</h2>
                        <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>Sign in to continue to AuthPro.</p>
                
                {error && <div className="error-message">{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input 
                            type="email" 
                            className="form-input" 
                            required 
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input 
                            type="password" 
                            className="form-input" 
                            required 
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Sign In</button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Or continue with</p>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button className="btn" style={{ background: '#db4437', color: 'white', padding: '0.5rem 1rem' }} onClick={() => handleSocialLogin('google')}>Google</button>
                        <button className="btn" style={{ background: '#333', color: 'white', padding: '0.5rem 1rem' }} onClick={() => handleSocialLogin('github')}>GitHub</button>
                    </div>
                </div>
                
                <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
                    Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Register</Link>
                </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
