import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import BoardList from './components/BoardList';
import BoardDetail from './components/BoardDetail';

function App() {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        setToken(null);
        navigate('/login');
    };

    return (
        <Routes>
            <Route
                path="/login"
                element={!token ? <Login setToken={setToken} /> : <Navigate to="/" />}
            />
            <Route
                path="/"
                element={token ? <BoardList token={token} onLogout={handleLogout} /> : <Navigate to="/login" />}
            />
            <Route
                path="/boards/:id"
                element={token ? <BoardDetail /> : <Navigate to="/login" />}
            />
        </Routes>
    );
}

export default App;
