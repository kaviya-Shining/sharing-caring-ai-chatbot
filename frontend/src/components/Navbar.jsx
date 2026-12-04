import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark glass-card mb-4" style={{ borderRadius: '0 0 15px 15px' }}>
            <div className="container">
                <Link className="navbar-brand font-weight-bold title-gradient" to="/">Sharing & Caring</Link>
                <div className="collapse navbar-collapse d-flex justify-content-end">
                    <ul className="navbar-nav">
                        {user ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/dashboard">Dashboard</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/feed">Smart Feed</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/post">Post Item</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/notifications">🔔 Notifications</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/chat">💬 Chat</Link>
                                </li>
                                <li className="nav-item ms-3">
                                    <button className="btn btn-outline-danger btn-sm mt-1" onClick={handleLogout}>Logout</button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-info" to="/register">Register</Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
