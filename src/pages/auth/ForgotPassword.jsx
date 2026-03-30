import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UilEnvelope } from '@iconscout/react-unicons';
import './LoginPage.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // --- Replace with real API call ---
        setMessage(`Password reset link sent to ${email}`);
        // ----------------------------------
    };

    return (
        <form onSubmit={handleSubmit} className="login-container">
            <div className="header">
                <div className="text">Reset Password</div>
                <div className="underline"></div>
            </div>

            {message && <div className="success-message">{message}</div>}

            <div className="inputs">
                <div className="input">
                    <UilEnvelope className="icon" />
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
            </div>

            <div className="submit-container">
                <button type="submit" className="submit">Send Reset Link</button>
            </div>

            <div className="auth-switch">
                <p>Remember your password? <Link to="/login"><span>Back to Login</span></Link></p>
            </div>
        </form>
    );
};

export default ForgotPassword;
