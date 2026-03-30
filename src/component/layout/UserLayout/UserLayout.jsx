import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import './UserLayout.css';

const UserLayout = () => (
  <div className="user-layout-wrapper">
    <Navbar />
    <div className="user-layout-content">
      <Outlet />
    </div>
    <Footer />
  </div>
);

export default UserLayout;