import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const Feed = () => {
    const { user } = useContext(AuthContext);
    const [feed, setFeed] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeed();
    }, []);

    const fetchFeed = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/items/feed/');
            setFeed(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching feed:', error);
            setLoading(false);
        }
    };

    const handleAccept = async (itemId) => {
        try {
            await axios.post(`http://localhost:8000/api/items/${itemId}/accept/`);
            fetchFeed(); // refresh feed to remove accepted item
        } catch (error) {
            alert(error.response?.data?.detail || 'Error accepting item');
        }
    };

    if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary" /></div>;

    return (
        <div className="container mt-4 animate-in">
            <h3 className="mb-3 text-white title-gradient">AI Smart Feed</h3>
            <p className="text-muted small">Items are sorted by AI Urgency Score automatically.</p>
            
            {feed.length === 0 ? (
                <div className="alert alert-info glass-card border-0 text-white">No pending items found.</div>
            ) : (
                feed.map((item, index) => (
                    <div key={item.id} className={`card mb-4 glass-card border-0 animate-in`} style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className={`card-title mb-0 font-weight-bold ${item.is_request ? 'text-warning' : 'text-success'}`}>
                                    {item.is_request ? '🚨 REQUEST:' : '🎁 DONATION:'} {item.title}
                                </h5>
                                <span className={`badge ${item.urgency_score >= 5 ? 'bg-danger' : 'bg-secondary'}`}>
                                    Urgency: {item.urgency_score}/10
                                </span>
                            </div>
                            <p className="card-text text-light opacity-75">{item.description}</p>
                            <hr className="border-secondary opacity-25" />
                            <ul className="list-inline text-muted small mb-3">
                                <li className="list-inline-item me-3"><strong className="text-white opacity-50">Type:</strong> {item.item_type}</li>
                                <li className="list-inline-item me-3"><strong className="text-white opacity-50">Quantity:</strong> {item.quantity}</li>
                                <li className="list-inline-item me-3"><strong className="text-white opacity-50">Location:</strong> {item.location}</li>
                                {item.pickup_time && <li className="list-inline-item"><strong className="text-white opacity-50">Pickup Time:</strong> {new Date(item.pickup_time).toLocaleString()}</li>}
                            </ul>
                            
                            {user && user.profile && (
                                <button 
                                    className={`btn btn-sm px-4 rounded-pill ${item.is_request ? 'btn-warning' : 'btn-success'}`}
                                    onClick={() => handleAccept(item.id)}
                                >
                                    Accept {item.is_request ? 'Request' : 'Donation'}
                                </button>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Feed;
