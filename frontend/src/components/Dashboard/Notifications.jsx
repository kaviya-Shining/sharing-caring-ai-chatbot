import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const Notifications = () => {
    const { token } = useContext(AuthContext);
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/notifications/', {
                headers: {
                    'Authorization': `Token ${token}`
                }
            });
            const data = await response.json();
            setNotifications(data);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        }
    };

    const markAsRead = async (id) => {
        try {
            await fetch(`http://127.0.0.1:8000/api/notifications/${id}/mark_read/`, {
                method: 'POST',
                headers: {
                    'Authorization': `Token ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n));
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    return (
        <div className="container mt-4 mb-5 animate-in">
            <h2 className="title-gradient mb-4" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                Your Notifications 🔔
            </h2>
            <div className="card glass-card p-4">
                {notifications.length === 0 ? (
                    <p className="text-white opacity-75">No notifications yet.</p>
                ) : (
                    <div className="list-group bg-transparent">
                        {notifications.map(notif => (
                            <div key={notif.id} className={`list-group-item bg-transparent text-white border-secondary mb-2 rounded ${notif.is_read ? 'opacity-50' : ''}`} style={{ borderLeft: notif.is_read ? 'none' : '4px solid #00f2fe' }}>
                                <div className="d-flex justify-content-between align-items-center">
                                    <p className="mb-0">{notif.message}</p>
                                    {!notif.is_read && (
                                        <button onClick={() => markAsRead(notif.id)} className="btn btn-sm btn-outline-info">
                                            Mark Read
                                        </button>
                                    )}
                                </div>
                                <small className="text-muted">{new Date(notif.created_at).toLocaleString()}</small>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notifications;
