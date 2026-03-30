import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UilUser, UilEnvelope, UilLock, UilCalendarAlt, UilPhone } from '@iconscout/react-unicons';
import './LoginPage.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        age: '',
        phone: ''
    });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords don't match!");
            return;
        }

        // --- Replace with real API call ---
        login({ email: formData.email, role: 'user' });
        navigate('/');
        // ----------------------------------
    };

    return (
        <form onSubmit={handleSubmit} className="login-container">
            <div className="header">
                <div className="text">Sign Up</div>
                <div className="underline"></div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="inputs">
                <div className="input">
                    <UilUser className="icon" />
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="input">
                    <UilCalendarAlt className="icon" />
                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                    />
                </div>
                <div className="input">
                    <UilPhone className="icon" />
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                </div>
                <div className="input">
                    <UilEnvelope className="icon" />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="input">
                    <UilLock className="icon" />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="input">
                    <UilLock className="icon" />
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="submit-container">
                <button type="submit" className="submit">Sign Up</button>
            </div>

            <div className="auth-switch">
                <p>Already have an account? <Link to="/login"><span>Login</span></Link></p>
            </div>
        </form>
    );
};

export default Register;
