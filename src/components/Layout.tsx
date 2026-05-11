import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

function Layout() {
  return (
    <>
      <Navbar walletBalance={250} userName="User" />
      <Outlet />
      <BottomNav />
    </>
  );
}

export default Layout;
