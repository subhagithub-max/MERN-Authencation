import React, { createContext, useState, useEffect } from 'react';
import api, { setAccessToken } from '../api/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            try {
                const { data } = await api.post('/auth/refresh');
                setAccessToken(data.accessToken);
                const res = await api.get('/protected');
                setUser(res.data.user);
            } catch (err) {
                console.log('No active session.');
            } finally {
                setLoading(false);
            }
        };

        initAuth();

        const handleAuthError = () => {
            setUser(null);
        };
        window.addEventListener('auth-error', handleAuthError);

        return () => window.removeEventListener('auth-error', handleAuthError);
    }, []);

    const login = async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        setAccessToken(data.accessToken);
        setUser(data.user);
    };

    const register = async (name, email, password) => {
        const { data } = await api.post('/auth/register', { name, email, password });
        return data; 
    };

    const logout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (err) {
            console.error(err);
        } finally {
            setAccessToken(null);
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
