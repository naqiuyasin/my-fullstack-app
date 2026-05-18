import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Dashboard from './components/Dashboard';
import Toast from './components/Toast';

function App() {
    const [toast, setToast] = useState({ message: '', type: '' });

    const showToast = (message, type) => {
        setToast({ message, type });
        setTimeout(() => {
            setToast({ message: '', type: '' });
        }, 3000);
    };

    return (
        <Router>
            <div className="App">
                <Toast message={toast.message} type={toast.type} />
                <Switch>
                    <Route path="/login" component={() => <LoginForm showToast={showToast} />} />
                    <Route path="/register" component={() => <RegisterForm showToast={showToast} />} />
                    <Route path="/dashboard" component={Dashboard} />
                    <Route path="/" exact component={() => <h1>Welcome to the User Registration and Login System</h1>} />
                </Switch>
            </div>
        </Router>
    );
}

export default App;