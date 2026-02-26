import React, { useState, useEffect } from 'react';
import { adminAPI, teamAPI } from '../services/api';
import './AdminPanel.css';

const AdminPanel = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [newMember, setNewMember] = useState({
    name: '',
    position: '',
    linkedin: '',
    email: '',
    department: 'IT',
    order: 1,
    image: null
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await adminAPI.login(password);
      if (response.data.token) {
        setIsLoggedIn(true);
        localStorage.setItem('adminToken', response.data.token);
        fetchTeamMembers();
      }
    } catch (error) {
      alert('Invalid password');
    }
  };

  const fetchTeamMembers = async () => {
    try {
      const response = await adminAPI.getTeam();
      setTeamMembers(response.data);
    } catch (error) {
      console.error('Error fetching team:', error);
      // If unauthorized, logout
      if (error.response?.status === 401) {
        localStorage.removeItem('adminToken');
        setIsLoggedIn(false);
      }
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', newMember.name);
      formData.append('position', newMember.position);
      formData.append('linkedin', newMember.linkedin);
      formData.append('email', newMember.email);
      formData.append('department', newMember.department);
      formData.append('order', newMember.order);
      if (newMember.image) {
        formData.append('image', newMember.image);
      }

      await teamAPI.create(formData);
      
      alert('Team member added successfully!');
      setNewMember({
        name: '',
        position: '',
        linkedin: '',
        email: '',
        department: 'IT',
        order: teamMembers.length + 1,
        image: null
      });
      fetchTeamMembers();
    } catch (error) {
      alert('Error adding team member: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleDeleteMember = async (id) => {
    if (window.confirm('Are you sure you want to toggle this team member?')) {
      try {
        await teamAPI.delete(id);
        fetchTeamMembers();
      } catch (error) {
        alert('Error updating team member');
      }
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsLoggedIn(true);
      fetchTeamMembers();
    }
  }, []);

  // ... rest of your AdminPanel component remains the same
  // Just update the delete button text:
  // {member.isActive ? 'Deactivate' : 'Activate'}
};

export default AdminPanel;