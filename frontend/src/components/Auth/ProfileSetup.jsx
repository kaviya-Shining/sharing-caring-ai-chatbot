import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const ProfileSetup = () => {
    const { user, updateProfile } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        role: 'DONOR', address: '', phone_number: ''
    });

    useEffect(() => {
        if (!user) {
            navigate('/login');
        } else if (user.profile && user.profile.role !== 'UNASSIGNED') {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateProfile(formData);
            navigate('/dashboard');
        } catch (err) {
            console.error('Error updating profile:', err);
        }
    };

    return (
        <div className="container mt-5 animate-in">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card glass-card p-4">
                        <h3 className="text-center text-white mb-4">Complete Your Profile</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="form-label text-white">I am a...</label>
                                <select name="role" className="form-select form-control-lg" value={formData.role} onChange={handleChange}>
                                    <option value="DONOR">Donor (I want to give)</option>
                                    <option value="NGO">NGO / Volunteer (I want to collect/distribute)</option>
                                    <option value="RECEIVER">Receiver (I need help)</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white">Address / Location</label>
                                <input type="text" name="address" className="form-control" onChange={handleChange} required placeholder="Your City or exact address" />
                            </div>
                            <div className="mb-4">
                                <label className="form-label text-white">Phone Number</label>
                                <input type="text" name="phone_number" className="form-control" onChange={handleChange} required placeholder="For delivery coordination" />
                            </div>
                            <button type="submit" className="btn btn-success w-100 shadow-lg">Complete Setup</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileSetup;
