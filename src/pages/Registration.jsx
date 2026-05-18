import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, CheckCircle } from 'lucide-react';
import { addMember } from '../services/db';
import './Registration.css';

const Registration = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        gender: '',
        address: '',
        phone: '',
        dob: '',
        email: '',
        maritalStatus: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Save to local storage mock DB
        addMember(formData);
        setSubmitted(true);
    };

    const handleRegisterAnother = () => {
        setFormData({
            fullName: '',
            gender: '',
            address: '',
            phone: '',
            dob: '',
            email: '',
            maritalStatus: ''
        });
        setSubmitted(false);
    };

    if (submitted) {
        return (
            <div className="registration-container success-state glass">
                <CheckCircle size={64} className="success-icon" />
                <h2>Registration complete. God bless you !!</h2>
                <button className="btn btn-primary mt-4" onClick={handleRegisterAnother} style={{ marginTop: '2rem' }}>
                    Register Another Member
                </button>
            </div>
        );
    }

    return (
        <div className="registration-container glass">
            <div className="form-header">
                <div className="icon-wrapper">
                    <UserPlus size={28} />
                </div>
                <h2>New Member Registration</h2>
                <p>Please enter the accurate details below to register a new member.</p>
            </div>

            <form onSubmit={handleSubmit} className="registration-form">
                <div className="form-group grid-span-full">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="gender">Gender</label>
                    <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="dob">Date of Birth</label>
                    <input
                        type="date"
                        id="dob"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group grid-span-full">
                    <label htmlFor="address">Address</label>
                    <textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        rows="3"
                        placeholder="Physical residential address"
                    ></textarea>
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+234..."
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="member@example.com"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="maritalStatus">Marital Status</label>
                    <select
                        id="maritalStatus"
                        name="maritalStatus"
                        value={formData.maritalStatus}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>Select Status</option>
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                        <option value="Divorced">Divorced</option>
                        <option value="Widowed">Widowed</option>
                    </select>
                </div>

                <div className="form-actions grid-span-full">
                    <button type="submit" className="btn btn-primary w-full">
                        Submit Registration
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Registration;
