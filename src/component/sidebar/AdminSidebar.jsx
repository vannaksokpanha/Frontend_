import { NavLink } from 'react-router-dom';
import adminLogo from '../../assets/OIP.webp';
import '../layout/AdminLayout/AdminLayout.css';
import {
  UilEstate, UilPackage, UilClipboardAlt, UilUsersAlt,
  UilUserCircle, UilChart, UilSetting, UilSignOutAlt,
} from '@iconscout/react-unicons';

const AdminMenu = [
  { icon: UilEstate,       heading: 'Dashboard', path: '/admin/dashboard' },
  { icon: UilPackage,      heading: 'Products',  path: '/admin/products'  },
  { icon: UilClipboardAlt, heading: 'Orders',    path: '/admin/orders'    },
  { icon: UilUsersAlt,     heading: 'Customers', path: '/admin/customers' },
  { icon: UilUserCircle,   heading: 'Staff',     path: '/admin/staff'     },
  { icon: UilChart,        heading: 'Analytics', path: '/admin/analytics' },
  { icon: UilSetting,      heading: 'Settings',  path: '/admin/settings'  },
  { icon: UilSignOutAlt,   heading: 'Logout',    path: '/logout'          },
];

const AdminSidebar = () => (
  <div className="sidebar">
    <div className="sidebar-logo">
      <img src={adminLogo} alt="Admin logo" />
      <h1>Ad<span>m</span>in</h1>
    </div>
    <div className="menu">
      {AdminMenu.map((item) => (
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

export default AdminSidebar;