import { Outlet } from 'react-router-dom';
import StaffSidebar from '../../sidebar/StaffSidebar';
import StaffHeader from './StaffHeader';


const StaffLayout = () => (
  <div className="layout-wrapper">
    <StaffSidebar />
    <div className="layout-main">
      <StaffHeader />
      <div className="layout-content">
        <Outlet />
      </div>
    </div>
  </div>
);

export default StaffLayout;