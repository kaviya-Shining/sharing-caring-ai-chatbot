import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const ChatBox = () => {
    const { token, user } = useContext(AuthContext);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [receiverId, setReceiverId] = useState('');
    const [usersList, setUsersList] = useState([]);

    useEffect(() => {
        fetchMessages();
        fetchUsers();
        // Simple polling for new messages every 5 seconds
        const interval = setInterval(fetchMessages, 5000);
        return () => clearInterval(interval);
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/messages/', {
                headers: { 'Authorization': `Token ${token}` }
            });
            const data = await response.json();
            setMessages(data);
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/users/', {
                headers: { 'Authorization': `Token ${token}` }
            });
            const data = await response.json();
            // Exclude self
            setUsersList(data.filter(u => u.id !== user.id));
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !receiverId) return;

        try {
            await fetch('http://127.0.0.1:8000/api/messages/', {
                method: 'POST',
                headers: {
                    'Authorization': `Token ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    receiver: receiverId,
                    content: newMessage
                })
            });
            setNewMessage('');
            fetchMessages(); // refresh instantly
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    // Filter messages for selected user conversation
    const conversation = messages.filter(m => 
        (m.sender === user.id && m.receiver === parseInt(receiverId)) || 
        (m.sender === parseInt(receiverId) && m.receiver === user.id)
    );

    return (
        <div className="container mt-4 mb-5 animate-in">
            <h2 className="title-gradient mb-4" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                Messages 💬
            </h2>
            <div className="row">
                <div className="col-md-4 mb-4">
                    <div className="card glass-card p-3 h-100">
                        <h5 className="text-white mb-3">Contacts</h5>
                        <div className="list-group bg-transparent">
                            {usersList.map(u => (
                                <button 
                                    key={u.id} 
                                    onClick={() => setReceiverId(u.id)}
                                    className={`list-group-item list-group-item-action bg-transparent text-white border-secondary ${receiverId === u.id ? 'active' : ''}`}
                                    style={{ borderLeft: receiverId === u.id ? '4px solid #4facfe' : 'none' }}
                                >
                                    {u.first_name || u.username} <span className="badge bg-secondary rounded-pill float-end">{u.profile?.role}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="col-md-8 mb-4">
                    <div className="card glass-card p-4 h-100 d-flex flex-column">
                        {!receiverId ? (
                            <div className="text-center text-white opacity-50 my-auto">
                                Select a contact to start chatting
                            </div>
                        ) : (
                            <>
                                <div className="chat-history flex-grow-1 overflow-auto mb-3" style={{ maxHeight: '400px' }}>
                                    {conversation.length === 0 ? (
                                        <p className="text-center text-muted">No messages yet.</p>
                                    ) : (
                                        conversation.map(msg => {
                                            const isMe = msg.sender === user.id;
                                            return (
                                                <div key={msg.id} className={`d-flex mb-3 ${isMe ? 'justify-content-end' : 'justify-content-start'}`}>
                                                    <div className={`p-3 rounded-3 ${isMe ? 'bg-primary text-white' : 'bg-dark text-white'}`} style={{ maxWidth: '75%' }}>
                                                        <p className="mb-1">{msg.content}</p>
                                                        <small className="opacity-50" style={{ fontSize: '0.7rem' }}>
                                                            {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                                        </small>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                                <form onSubmit={sendMessage} className="d-flex mt-auto">
                                    <input 
                                        type="text" 
                                        className="form-control me-2" 
                                        placeholder="Type a message..." 
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                    />
                                    <button type="submit" className="btn btn-info px-4 rounded-pill shadow">Send</button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatBox;
