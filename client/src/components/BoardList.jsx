import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const BoardList = ({ token, onLogout }) => {
    const [boards, setBoards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newBoardName, setNewBoardName] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        fetchBoards();
    }, []);

    const fetchBoards = async () => {
        try {
            const response = await axios.get('http://localhost:5140/api/Boards', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBoards(response.data);
        } catch (error) {
            console.error('Error fetching boards:', error);
        } finally {
            setLoading(false);
        }
    };

    const createBoard = async (e) => {
        e.preventDefault();
        if (!newBoardName) return;

        try {
            await axios.post('http://localhost:5140/api/Boards',
                { name: newBoardName },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setNewBoardName('');
            fetchBoards();
        } catch (error) {
            console.error('Error creating board:', error);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>My Boards</h1>
                <button onClick={onLogout} style={{ backgroundColor: '#cc0000' }}>Logout</button>
            </div>

            <div className="card">
                <h3>Create New Board</h3>
                <form onSubmit={createBoard} style={{ display: 'flex' }}>
                    <input
                        type="text"
                        placeholder="Board Name"
                        value={newBoardName}
                        onChange={(e) => setNewBoardName(e.target.value)}
                    />
                    <button type="submit">Create</button>
                </form>
            </div>

            {loading ? <p>Loading...</p> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                    {boards.map(board => (
                        <div
                            key={board.id}
                            className="card"
                            style={{ background: '#0079bf', color: 'white', cursor: 'pointer' }}
                            onClick={() => navigate(`/boards/${board.id}`)}
                        >
                            <h3>{board.name}</h3>
                            <p>Created: {new Date(board.createdAt).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BoardList;
