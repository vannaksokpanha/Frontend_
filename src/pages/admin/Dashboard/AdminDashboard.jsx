import Cards from '../../../component/dashboard/StatCards';
import Table from '../../../component/common/Table';
const AdminDashboard = () => {
  return (
    <div className="MainDash">
      <h1>Admin Dashboard</h1>
      <Cards />
      <h2>Recent Orders</h2>
      <Table />
    </div>
  );
};

export default AdminDashboard;
