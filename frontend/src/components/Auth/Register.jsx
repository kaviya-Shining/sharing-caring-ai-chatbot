import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '', email: '', password: '', first_name: '', last_name: '', role: 'DONOR'
    });
    const [error, setError] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            navigate('/dashboard');
        } catch (err) {
            setError('Registration failed. Username might be taken.');
        }
    };

    return (
        <div className="container mt-5 animate-in">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card glass-card p-4">
                        <h2 className="text-center text-white title-gradient mb-4">Create Account</h2>
                        {error && <div className="alert alert-danger">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label text-white">First Name</label>
                                    <input type="text" name="first_name" className="form-control" onChange={handleChange} />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label text-white">Last Name</label>
                                    <input type="text" name="last_name" className="form-control" onChange={handleChange} />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white">I am a...</label>
                                <select name="role" className="form-select bg-dark text-white border-secondary" onChange={handleChange} value={formData.role}>
                                    <option value="DONOR">Donor (I want to donate)</option>
                                    <option value="NGO">NGO / Volunteer (I want to help/receive)</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white">Username</label>
                                <input type="text" name="username" className="form-control" onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white">Email</label>
                                <input type="email" name="email" className="form-control" onChange={handleChange} required />
                            </div>
                            <div className="mb-4">
                                <label className="form-label text-white">Password</label>
                                <input type="password" name="password" className="form-control" onChange={handleChange} required />
                            </div>
                            <button type="submit" className="btn btn-primary w-100 shadow-lg">Sign Up</button>
                        </form>
                        <p className="text-center mt-3 text-white opacity-75">
                            Already have an account? <Link to="/login" className="text-info">Login here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
