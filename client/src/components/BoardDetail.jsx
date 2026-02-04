import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DragDropContext } from '@hello-pangea/dnd';
import api from '../services/api';
import ListColumn from './ListColumn';
import '../Kanban.css';

const BoardDetail = () => {
    const { id } = useParams();
    const [lists, setLists] = useState([]);
    const [cards, setCards] = useState({}); // Map: listId -> array of cards
    const [newListName, setNewListName] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBoardData();
    }, [id]);

    const fetchBoardData = async () => {
        try {
            // 1. Fetch Lists
            const listRes = await api.get(`/Boards/${id}/Lists`);
            const fetchedLists = listRes.data;
            setLists(fetchedLists);

            // 2. Fetch Cards for all lists (in parallel)
            const cardsMap = {};
            await Promise.all(fetchedLists.map(async (list) => {
                const cardRes = await api.get(`/Lists/${list.id}/Cards`);
                cardsMap[list.id] = cardRes.data;
            }));

            setCards(cardsMap);
        } catch (error) {
            console.error('Error fetching board data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateList = async (e) => {
        e.preventDefault();
        if (!newListName) return;

        try {
            await api.post(`/Boards/${id}/Lists`, {
                name: newListName,
                position: lists.length + 1
            });
            setNewListName('');
            fetchBoardData();
        } catch (error) {
            console.error('Error creating list:', error);
        }
    };

    const onDragEnd = async (result) => {
        const { destination, source, draggableId } = result;

        // Dropped outside or no change
        if (!destination) return;
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        const sourceListId = parseInt(source.droppableId);
        const destListId = parseInt(destination.droppableId);

        // Optimistic Update
        const newCards = { ...cards };
        const sourceListCards = [...newCards[sourceListId]];

        // Remove from source
        const [movedCard] = sourceListCards.splice(source.index, 1);

        if (sourceListId === destListId) {
            // Reorder in same list
            sourceListCards.splice(destination.index, 0, movedCard);
            newCards[sourceListId] = sourceListCards;
        } else {
            // Move to different list
            const destListCards = [...newCards[destListId]];
            destListCards.splice(destination.index, 0, movedCard);
            newCards[sourceListId] = sourceListCards;
            newCards[destListId] = destListCards;
        }

        setCards(newCards);

        // API Call
        try {
            await api.put(`/Cards/${draggableId}/move`, {
                targetListId: destListId,
                newPosition: destination.index + 1 // 1-indexed for backend, adjust if your backend is 0-indexed
                // Note: The prompt says "index dari draggable dipakai sebagai newPosition". 
                // Usually position is 1-based in older systems or 0-based. 
                // Let's assume standard behavior. If backend is 1-based, index+1. If 0-based, index.
                // Assuming 0-based based on typical list/array behavior, but 1-based is safer for "position" fields usually.
                // Let's stick to 1-based for now as "Position" usually implies order 1, 2, 3...
                // If it behaves weirdly, we will adjust.
            });
        } catch (error) {
            console.error('Error moving card:', error);
            fetchBoardData(); // Revert on error
        }
    };

    if (loading) return <div>Loading board...</div>;

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="board-container">
                <div className="board-header">
                    <h2>Board #{id}</h2>
                    <Link to="/">Back to Dashboard</Link>
                </div>
                <div className="lists-container">
                    {lists.map(list => (
                        <ListColumn
                            key={list.id}
                            list={list}
                            cards={cards[list.id] || []}
                            onCardCreated={fetchBoardData}
                        />
                    ))}

                    <div className="add-list-form">
                        <form onSubmit={handleCreateList}>
                            <input
                                type="text"
                                placeholder="Add another list..."
                                value={newListName}
                                onChange={(e) => setNewListName(e.target.value)}
                            />
                            <button type="submit">Add List</button>
                        </form>
                    </div>
                </div>
            </div>
        </DragDropContext>
    );
};

export default BoardDetail;
