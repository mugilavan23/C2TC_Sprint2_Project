import React, { useState, useEffect } from 'react';
import './AdminForm.css';

const AdminForm = ({ fetchAdmins, editingAdmin, setEditingAdmin }) => {
  // 1. Re-added a_id state
  const [a_id, setAId] = useState('');
  const [a_name, setAName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    if (editingAdmin) {
      // 2. Set a_id when editing
      setAId(editingAdmin.a_id);
      setAName(editingAdmin.a_name);
      setEmail(editingAdmin.email);
      setPassword(editingAdmin.password);
      setPhoneNumber(editingAdmin.phoneNumber);
      setRole(editingAdmin.role);
    } else {
      // 3. Clear a_id when not editing
      setAId('');
      setAName('');
      setEmail('');
      setPassword('');
      setPhoneNumber('');
      setRole('');
    }
  }, [editingAdmin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 4. Send a_id in the admin object
    const admin = { a_id, a_name, email, password, phoneNumber, role };

    try {
      if (editingAdmin) {
        // PUT request uses the ID from the state
        await fetch(`http://localhost:8080/adminservice/${a_id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(admin),
        });
      } else {
        // POST request also sends the manually entered ID
        await fetch('http://localhost:8080/adminservice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(admin),
        });
      }

      fetchAdmins();
      setEditingAdmin(null);
      
      // 5. Reset all fields, including a_id
      setAId('');
      setAName('');
      setEmail('');
      setPassword('');
      setPhoneNumber('');
      setRole('');
    } catch (error) {
      console.error('Error saving admin:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingAdmin ? 'Edit Admin' : 'Add Admin'}</h2>
      <form onSubmit={handleSubmit}>
        
        {/* 6. Re-added the Admin ID input field */}
        <input
          type="number"
          value={a_id}
          onChange={(e) => setAId(e.target.value)}
          placeholder="Admin ID"
          required
          disabled={!!editingAdmin} // Disable ID field when editing
        />
        
        <input
          type="text"
          value={a_name}
          onChange={(e) => setAName(e.target.value)}
          placeholder="Admin Name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Phone Number"
          required
        />
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role"
          required
        />
        <button type="submit">{editingAdmin ? 'Update Admin' : 'Add Admin'}</button>
      </form>
    </div>
  );
};

export default AdminForm;