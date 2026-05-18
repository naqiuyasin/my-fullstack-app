import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const history = useHistory();

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('/api/profile', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setUser(response.data);
            } catch (error) {
                console.error('Error fetching user profile:', error);
                history.push('/login');
            }
        };

        fetchUserProfile();
    }, [history]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        history.push('/login');
    };

    return (
        <div className="dashboard">
            {user ? (
                <div className="user-info">
                    <h1>Welcome, {user.full_name}</h1>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Registration Date: {new Date(user.created_at).toLocaleDateString()}</p>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
};

export default Dashboard;