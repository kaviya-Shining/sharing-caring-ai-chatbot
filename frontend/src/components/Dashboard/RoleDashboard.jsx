import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const RoleDashboard = () => {
    const { user } = useContext(AuthContext);

    if (!user) return null;

    const isDonor = user.profile?.role === 'DONOR';

    return (
        <div className="container mt-4 mb-5 animate-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="title-gradient mb-0" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                        Hello, {user.first_name || user.username} 👋
                    </h2>
                    <p className="text-muted mt-2 mb-0" style={{ fontSize: '1.1rem' }}>
                        Your personal {user.profile?.role} command center
                    </p>
                </div>
                <div className="d-flex gap-3">
                    <Link to="/notifications" className="btn btn-outline-info px-4 py-2 shadow-sm" style={{ borderRadius: '30px' }}>
                        🔔 Notifications
                    </Link>
                    <Link to="/chat" className="btn btn-outline-primary px-4 py-2 shadow-sm" style={{ borderRadius: '30px' }}>
                        💬 Open Chat
                    </Link>
                    <Link to="/post" className="btn btn-primary px-4 py-2 shadow-lg" style={{ borderRadius: '30px' }}>
                        {isDonor ? '🎁 Make a Donation' : '🚨 Request Help'}
                    </Link>
                </div>
            </div>
            
            {/* Stats Row */}
            <div className="row mb-4">
                <div className="col-md-4 mb-3">
                    <div className="card glass-card text-center h-100 py-4" style={{ borderLeft: '4px solid #4facfe' }}>
                        <div className="card-body">
                            <h5 className="text-white opacity-75 mb-3">{isDonor ? 'Total Donations' : 'Active Requests'}</h5>
                            <h2 className="display-4 font-weight-bold text-white mb-0">12</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card glass-card text-center h-100 py-4" style={{ borderLeft: '4px solid #00f2fe' }}>
                        <div className="card-body">
                            <h5 className="text-white opacity-75 mb-3">{isDonor ? 'People Helped' : 'Items Received'}</h5>
                            <h2 className="display-4 font-weight-bold text-white mb-0">48</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card glass-card text-center h-100 py-4" style={{ borderLeft: '4px solid #ff0844' }}>
                        <div className="card-body">
                            <h5 className="text-white opacity-75 mb-3">Impact Score</h5>
                            <h2 className="display-4 font-weight-bold text-white mb-0 title-gradient">9.8</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                {/* Profile Details */}
                <div className="col-md-4 mb-4">
                    <div className="card glass-card h-100 p-4">
                        <h4 className="text-white mb-4">Profile Details</h4>
                        <div className="d-flex align-items-center mb-3">
                            <div className="bg-dark rounded-circle d-flex justify-content-center align-items-center me-3" style={{ width: '50px', height: '50px' }}>
                                👤
                            </div>
                            <div>
                                <p className="small text-muted mb-0">Role</p>
                                <h6 className="text-white mb-0">{user.profile?.role}</h6>
                            </div>
                        </div>
                        <div className="d-flex align-items-center mb-3">
                            <div className="bg-dark rounded-circle d-flex justify-content-center align-items-center me-3" style={{ width: '50px', height: '50px' }}>
                                📍
                            </div>
                            <div>
                                <p className="small text-muted mb-0">Location</p>
                                <h6 className="text-white mb-0">{user.profile?.address || 'Not specified'}</h6>
                            </div>
                        </div>
                        <div className="d-flex align-items-center">
                            <div className="bg-dark rounded-circle d-flex justify-content-center align-items-center me-3" style={{ width: '50px', height: '50px' }}>
                                📞
                            </div>
                            <div>
                                <p className="small text-muted mb-0">Phone</p>
                                <h6 className="text-white mb-0">{user.profile?.phone_number || 'Not specified'}</h6>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="col-md-8 mb-4">
                    <div className="card glass-card h-100 p-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="text-white mb-0">Recent Activity</h4>
                            <span className="badge bg-success">Live</span>
                        </div>
                        
                        <div className="list-group list-group-flush bg-transparent">
                            <div className="list-group-item bg-transparent border-secondary px-0 py-3 text-white">
                                <div className="d-flex w-100 justify-content-between">
                                    <h6 className="mb-1">{isDonor ? 'Donated 50 Winter Blankets' : 'Requested 50 Winter Blankets'}</h6>
                                    <small className="text-info">2 days ago</small>
                                </div>
                                <p className="mb-1 small opacity-75">Status: <strong className="text-success">Accepted by Volunteer</strong></p>
                            </div>
                            <div className="list-group-item bg-transparent border-secondary px-0 py-3 text-white">
                                <div className="d-flex w-100 justify-content-between">
                                    <h6 className="mb-1">{isDonor ? 'Donated 10 boxes of Apples' : 'Requested Medical Supplies'}</h6>
                                    <small className="text-info">1 week ago</small>
                                </div>
                                <p className="mb-1 small opacity-75">Status: <strong className="text-success">Delivered successfully</strong></p>
                            </div>
                            <div className="list-group-item bg-transparent border-0 px-0 py-3 text-white">
                                <div className="d-flex w-100 justify-content-between">
                                    <h6 className="mb-1">{isDonor ? 'Account created and verified' : 'NGO profile verified by Admin'}</h6>
                                    <small className="text-info">1 month ago</small>
                                </div>
                                <p className="mb-1 small opacity-75">Welcome to the Sharing & Caring network!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoleDashboard;
