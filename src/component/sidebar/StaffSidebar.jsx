import { NavLink } from 'react-router-dom';
import adminLogo from '../../assets/OIP.webp';
import {
  UilEstate, UilPackage, UilClipboardAlt,
  UilUsersAlt, UilUserCircle, UilSignOutAlt,
} from '@iconscout/react-unicons';

const StaffMenu = [
  { icon: UilEstate,       heading: 'Dashboard', path: '/staff/dashboard' },
  { icon: UilPackage,      heading: 'Products',  path: '/staff/products'  },
  { icon: UilClipboardAlt, heading: 'Orders',    path: '/staff/orders'    },
  { icon: UilUsersAlt,     heading: 'Customers', path: '/staff/customers' },
  { icon: UilUserCircle,   heading: 'Profile',   path: '/staff/profile'   },
  { icon: UilSignOutAlt,   heading: 'Logout',    path: '/logout'          },
];

const StaffSidebar = () => (
  <div className="sidebar">
    <div className="sidebar-logo">
      <img src={adminLogo} alt="Staff logo" />
      <h1>Sta<span>f</span>f</h1>
    </div>
    <div className="menu">
      {StaffMenu.map((item) => (
        <NavLink
          to={item.path}
          key={item.heading}
          className={({ isActive }) => isActive ? 'menuItem active' : 'menuItem'}
        >
          <item.icon />
          <span>{item.heading}</span>
        </NavLink>
      ))}
    </div>
  </div>
);

export default StaffSidebar;