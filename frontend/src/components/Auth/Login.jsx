import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const user = await login(credentials.username, credentials.password);
            if (user.profile && user.profile.role === 'UNASSIGNED') {
                navigate('/setup-profile');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            setError('Invalid credentials or backend error.');
        }
    };

    return (
        <div className="container mt-5 animate-in">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card glass-card p-4">
                        <h2 className="text-center text-white title-gradient mb-4">Welcome Back</h2>
                        {error && <div className="alert alert-danger">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label text-white">Username</label>
                                <input type="text" name="username" className="form-control" onChange={handleChange} required />
                            </div>
                            <div className="mb-4">
                                <label className="form-label text-white">Password</label>
                                <input type="password" name="password" className="form-control" onChange={handleChange} required />
                            </div>
                            <button type="submit" className="btn btn-primary w-100 shadow-lg">Login</button>
                        </form>
                        <p className="text-center mt-3 text-white opacity-75">
                            Don't have an account? <Link to="/register" className="text-info">Register here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
