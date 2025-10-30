import { useState } from 'react';

export const useSignupMutation = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const signup = async (payload) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const json = await response.json();
            setData(json);
            setLoading(false);
            return json;
        } catch (error) {
            setError(error);
            setLoading(false);
            throw error;
        }
    };

    return { data, loading, error, signup };
};

export const useSigninMutation = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const signin = async (payload) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/auth/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const json = await response.json();
            setData(json);
            localStorage.setItem('token', json.token);
            setLoading(false);
            return json;
        } catch (error) {
            setError(error);
            setLoading(false);
            throw error;
        }
    };

    return { data, loading, error, signin };
};

export const useSignoutMutation = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const signout = async () => {
        setLoading(true);
        setError(null);
        try {
            await fetch('/api/auth/signout', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            localStorage.removeItem('token');
            setLoading(false);
        } catch (error) {
            setError(error);
            setLoading(false);
            throw error;
        }
    };

    return { loading, error, signout };
};

export const useVerifyEmailMutation = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const verifyEmail = async (token) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/auth/verify-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token })
            });
            const json = await response.json();
            if (!response.ok) throw new Error(json.message || 'Verification failed');
            setData(json);
            setLoading(false);
            return json;
        } catch (error) {
            setError(error);
            setLoading(false);
            throw error;
        }
    };

    return { data, loading, error, verifyEmail };
};

export const useResendVerificationMutation = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const resendVerification = async (email) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/auth/resend-verification', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const json = await response.json();
            if (!response.ok) throw new Error(json.message || 'Failed to resend');
            setLoading(false);
            return json;
        } catch (error) {
            setError(error);
            setLoading(false);
            throw error;
        }
    };

    return { loading, error, resendVerification };
};