import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            await register(name, email, password);
            setSuccess('Registration successful! Redirecting to login...');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    const handleSocialLogin = (provider) => {
        window.location.href = `http://localhost:5000/api/auth/${provider}`;
    };

    return (
        <div className="container">
            <div className="auth-split-container">
                <div className="auth-image-panel" style={{ backgroundImage: "url('/images/signup_bg.png')" }}>
                    <div className="auth-image-overlay">
                        <div className="auth-image-text">
                            <h2>Join the Future</h2>
                            <p>Unlock premium features and experience state-of-the-art security with our innovative platform.</p>
                        </div>
                    </div>
                </div>
                <div className="auth-form-panel">
                    <div style={{ maxWidth: '400px', width: '100%', margin: '0 auto' }}>
                        <h2>Create Account</h2>
                        <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>Join AuthPro and secure your data.</p>
                
                {error && <div className="error-message">{error}</div>}
                {success && <div className="error-message" style={{ background: 'rgba(52, 211, 153, 0.1)', color: '#6ee7b7', borderColor: 'rgba(52, 211, 153, 0.2)' }}>{success}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            required 
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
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
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Sign Up</button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Or continue with</p>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button className="btn" style={{ background: '#db4437', color: 'white', padding: '0.5rem 1rem' }} onClick={() => handleSocialLogin('google')}>Google</button>
                        <button className="btn" style={{ background: '#333', color: 'white', padding: '0.5rem 1rem' }} onClick={() => handleSocialLogin('github')}>GitHub</button>
                    </div>
                </div>
                
                <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Log In</Link>
                </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
