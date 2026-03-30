import { Outlet } from 'react-router-dom';
import AdminSidebar from '../../sidebar/AdminSidebar';
import './AdminLayout.css';

const AdminLayout = () => {
  return (
    <div className="layout-wrapper">
      <div className="layout-main">
        <AdminSidebar />
        <div className="layout-content">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default AdminLayout;