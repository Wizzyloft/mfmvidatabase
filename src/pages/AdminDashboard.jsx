import React, { useState, useEffect } from 'react';
import { Search, Download, Edit2, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import { getMembers, updateMember, deleteMember } from '../services/db';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [members, setMembers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editFormData, setEditFormData] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem('isAdminAuthenticated') !== 'true') {
            navigate('/login');
            return;
        }
        fetchMembers();
    }, [navigate]);

    const fetchMembers = () => {
        setMembers(getMembers());
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const filteredMembers = members.filter(member => {
        const term = searchTerm.toLowerCase();
        return (
            member.fullName.toLowerCase().includes(term) ||
            member.address.toLowerCase().includes(term)
        );
    });

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this member?")) {
            deleteMember(id);
            fetchMembers();
        }
    };

    const handleEditClick = (member) => {
        setEditingId(member.id);
        setEditFormData(member);
    };

    const handleEditChange = (e) => {
        setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
    };

    const saveEdit = () => {
        updateMember(editingId, editFormData);
        setEditingId(null);
        fetchMembers();
    };

    const cancelEdit = () => {
        setEditingId(null);
    };

    const exportToExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(members.map(m => ({
            'Full Name': m.fullName,
            'Gender': m.gender,
            'Date of Birth': m.dob,
            'Address': m.address,
            'Phone Number': m.phone,
            'Email': m.email,
            'Marital Status': m.maritalStatus,
            'Registration Date': new Date(m.createdAt).toLocaleDateString()
        })));
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Members");
        XLSX.writeFile(workbook, "MFM_Members_Database.xlsx");
    };

    return (
        <div className="admin-container fade-in-up">
            <div className="admin-header glass">
                <div className="header-title">
                    <h2>Admin Dashboard</h2>
                    <p>Total Registered: {members.length}</p>
                </div>
                <div className="header-actions">
                    <div className="search-bar">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by Name or Address..."
                            value={searchTerm}
                            onChange={handleSearch}
                        />
                    </div>
                    <button className="btn btn-secondary excel-btn" onClick={exportToExcel}>
                        <Download size={18} /> Export Excel
                    </button>
                </div>
            </div>

            <div className="table-container glass">
                {filteredMembers.length === 0 ? (
                    <div className="empty-state">
                        <p>No members found.</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="members-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Contact Info</th>
                                    <th>Address</th>
                                    <th>Demographics</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredMembers.map(member => (
                                    <tr key={member.id}>
                                        {editingId === member.id ? (
                                            <td colSpan="5" className="edit-row">
                                                <div className="edit-form-grid">
                                                    <input type="text" name="fullName" value={editFormData.fullName} onChange={handleEditChange} placeholder="Full Name" />
                                                    <input type="text" name="phone" value={editFormData.phone} onChange={handleEditChange} placeholder="Phone" />
                                                    <input type="email" name="email" value={editFormData.email} onChange={handleEditChange} placeholder="Email" />
                                                    <input type="text" name="address" value={editFormData.address} onChange={handleEditChange} placeholder="Address" />
                                                    <select name="gender" value={editFormData.gender} onChange={handleEditChange}>
                                                        <option value="Male">Male</option>
                                                        <option value="Female">Female</option>
                                                    </select>
                                                    <select name="maritalStatus" value={editFormData.maritalStatus} onChange={handleEditChange}>
                                                        <option value="Single">Single</option>
                                                        <option value="Married">Married</option>
                                                        <option value="Divorced">Divorced</option>
                                                        <option value="Widowed">Widowed</option>
                                                    </select>
                                                    <div className="edit-actions">
                                                        <button className="btn-sm btn-primary" onClick={saveEdit}>Save</button>
                                                        <button className="btn-sm btn-secondary" onClick={cancelEdit}>Cancel</button>
                                                    </div>
                                                </div>
                                            </td>
                                        ) : (
                                            <>
                                                <td>
                                                    <div className="td-primary">{member.fullName}</div>
                                                </td>
                                                <td>
                                                    <div className="td-secondary">{member.phone}</div>
                                                    <div className="td-tertiary">{member.email}</div>
                                                </td>
                                                <td>
                                                    <div className="td-secondary line-clamp">{member.address}</div>
                                                </td>
                                                <td>
                                                    <div className="td-secondary">{member.gender}, {member.maritalStatus}</div>
                                                    <div className="td-tertiary">DOB: {member.dob}</div>
                                                </td>
                                                <td className="actions-cell">
                                                    <button className="icon-btn edit-btn" onClick={() => handleEditClick(member)} title="Edit">
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button className="icon-btn delete-btn" onClick={() => handleDelete(member.id)} title="Delete">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
