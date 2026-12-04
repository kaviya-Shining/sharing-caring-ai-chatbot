import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const PostItem = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        title: '', description: '', item_type: 'FOOD', quantity: '', location: '', pickup_time: '', is_request: false
    });

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...formData };
            if (!payload.pickup_time) delete payload.pickup_time; // Don't send empty string for datetime
            
            await axios.post('http://localhost:8000/api/items/', payload);
            navigate('/feed');
        } catch (error) {
            console.error('Error posting item:', error);
            alert('Failed to post item.');
        }
    };

    if (!user) return <div className="container mt-5 text-center text-white">Please login to post.</div>;

    return (
        <div className="container mt-4 animate-in">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card glass-card p-4">
                        <h4 className="text-white title-gradient mb-4">Post a Donation or Request</h4>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label text-white">Title</label>
                                <input type="text" name="title" className="form-control" onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white">Description (AI Urgency Check)</label>
                                <textarea name="description" className="form-control" rows="3" onChange={handleChange} required placeholder="Describe the items or why they are needed. E.g. 'Urgent need for winter coats'"></textarea>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label text-white">Item Type</label>
                                    <select name="item_type" className="form-select" onChange={handleChange}>
                                        <option value="FOOD">Food</option>
                                        <option value="CLOTHES">Clothes</option>
                                        <option value="BOOKS">Books</option>
                                        <option value="OTHER">Other</option>
                                    </select>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label text-white">Quantity</label>
                                    <input type="text" name="quantity" className="form-control" onChange={handleChange} required />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label text-white">Location</label>
                                    <input type="text" name="location" className="form-control" onChange={handleChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label text-white">Pickup Time (Optional)</label>
                                    <input type="datetime-local" name="pickup_time" className="form-control" onChange={handleChange} />
                                </div>
                            </div>
                            <div className="mb-4 form-check mt-2">
                                <input type="checkbox" name="is_request" className="form-check-input" id="isReqCheck" onChange={handleChange} />
                                <label className="form-check-label text-warning" htmlFor="isReqCheck">🚨 Mark as Urgent Request (Not a donation)</label>
                            </div>
                            <button type="submit" className="btn btn-primary w-100 shadow-lg py-2">Submit to AI Network</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostItem;
