import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ setToken }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5140/api/Auth/login', {
                email,
                password
            });

            const token = response.data.token;
            localStorage.setItem('token', token);
            setToken(token);
            navigate('/');
        } catch (err) {
            console.error(err);
            if (err.response) {
                // Server responded with a status code outside 2xx range
                setError(`Login Failed: ${err.response.status} - ${typeof err.response.data === 'string' ? err.response.data : JSON.stringify(err.response.data)}`);
            } else if (err.request) {
                // Request was made but no response received (CORS, Network Error)
                setError('Network Error: No response received. Check CORS or Server URL.');
            } else {
                setError(`Error: ${err.message}`);
            }
        }
    };

    return (
        <div className="card" style={{ maxWidth: '400px', margin: 'auto' }}>
            <h2>Login to Mini Trello</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '10px' }}>
                    <label>Email: </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', boxSizing: 'border-box' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Password: </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', boxSizing: 'border-box' }}
                    />
                </div>
                <button type="submit" style={{ width: '100%' }}>Login</button>
            </form>
        </div>
    );
};

export default Login;
