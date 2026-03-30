import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="App-glass App-glass-user">
      <Outlet />
    </div>
  );
};

export default AuthLayout;