import { Outlet } from 'react-router';
import { TopBar } from './components/TopBar';

export function Root() {
  return (
    <>
      <TopBar userName="John Doe" userRole="Consultant" />
      <Outlet />
    </>
  );
}
