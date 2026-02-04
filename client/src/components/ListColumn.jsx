import React, { useState } from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import api from '../services/api';

const ListColumn = ({ list, cards, onCardCreated }) => {
    const [newCardName, setNewCardName] = useState('');

    const handleCreateCard = async (e) => {
        e.preventDefault();
        if (!newCardName) return;

        try {
            await api.post(`/Lists/${list.id}/Cards`, {
                name: newCardName,
                description: '',
                position: cards.length + 1,
                dueDate: null
            });
            setNewCardName('');
            onCardCreated(); // Trigger parent refresh
        } catch (error) {
            console.error('Error creating card:', error);
        }
    };

    return (
        <div className="list-column">
            <div className="list-header">{list.name}</div>

            <Droppable droppableId={list.id.toString()}>
                {(provided, snapshot) => (
                    <div
                        className={`cards-container ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        style={{ minHeight: '100px' }} // Ensure there's a drop target even if empty
                    >
                        {cards.map((card, index) => (
                            <Draggable key={card.id} draggableId={card.id.toString()} index={index}>
                                {(provided, snapshot) => (
                                    <div
                                        className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        style={{
                                            ...provided.draggableProps.style,
                                            opacity: snapshot.isDragging ? 0.5 : 1
                                        }}
                                    >
                                        {card.name}
                                    </div>
                                )}
                            </Draggable>
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>

            <form onSubmit={handleCreateCard} className="add-card-form">
                <input
                    type="text"
                    placeholder="Add a card..."
                    value={newCardName}
                    onChange={(e) => setNewCardName(e.target.value)}
                />
                {newCardName && <button type="submit">Add</button>}
            </form>
        </div>
    );
};

export default ListColumn;
