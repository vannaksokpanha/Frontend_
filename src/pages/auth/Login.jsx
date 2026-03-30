import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UilEnvelope, UilLock } from '@iconscout/react-unicons';
import './Loginpage.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // --- Replace with real API call when backend is ready ---
        let role = 'user';
        if (email.includes('admin')) role = 'admin';
        else if (email.includes('staff')) role = 'staff';

        login({ email, role });

        if (role === 'admin') navigate('/admin/dashboard');
        else if (role === 'staff') navigate('/staff/dashboard');
        else navigate('/');
        // --------------------------------------------------------
    };

    return (
        <form onSubmit={handleSubmit} className="login-container">
            <div className="header">
                <div className="text">Login</div>
                <div className="underline"></div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="inputs">
            <div className="input">
                <UilEnvelope className="icon" />
                <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="input">
                    <UilLock className="icon" />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
            </div>

            <div className="forget-password">
                Forget Password?{' '}
                <Link to="/forgot-password"><span>Click here!</span></Link>
            </div>

            <div className="submit-container">
                <button type="submit" className="submit">Login</button>
            </div>

            <div className="auth-switch">
                <p>Don't have an account? <Link to="/register"><span>Sign Up</span></Link></p>
            </div>
        </form>
    );
};

export default Login;
