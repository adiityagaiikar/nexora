import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import { apiFetchRaw, apiRequest, jsonRequestOptions } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const stored = localStorage.getItem('nexora_user');
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    });

    const [token, setToken] = useState(() => localStorage.getItem('nexora_token') || null);

    const persistAuth = useCallback((nextUser, nextToken) => {
        setUser(nextUser);
        setToken(nextToken);
        localStorage.setItem('nexora_user', JSON.stringify(nextUser));
        localStorage.setItem('nexora_token', nextToken);
    }, []);

    const clearAuth = useCallback(() => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('nexora_user');
        localStorage.removeItem('nexora_token');
    }, []);

    const login = useCallback(async ({ email, password }) => {
        const data = await apiRequest('/api/auth/login', jsonRequestOptions('POST', { email, password }));

        if (!data?.token || !data?.user) {
            throw new Error('Invalid login response from server.');
        }

        persistAuth(data.user, data.token);
        toast.success('Welcome back. Logged in successfully.');
        return data;
    }, [persistAuth]);

    const register = useCallback(async ({ name, email, password }) => {
        const data = await apiRequest('/api/auth/register', jsonRequestOptions('POST', { name, email, password }));

        if (!data?.token || !data?.user) {
            throw new Error('Invalid registration response from server.');
        }

        persistAuth(data.user, data.token);
        toast.success('Account created. You are now signed in.');
        return data;
    }, [persistAuth]);

    const logout = useCallback(() => {
        clearAuth();
    }, [clearAuth]);

    const authFetch = useCallback(async (endpoint, options = {}) => {
        return apiFetchRaw(endpoint, {
            ...options,
            token,
            includeAuth: true,
        });
    }, [token]);

    const value = useMemo(() => ({
        user,
        token,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        logout,
        authFetch,
    }), [authFetch, login, logout, register, token, user]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
    return ctx;
}
