import { createBrowserRouter } from 'react-router';
import { Root } from './Root';
import { TimesheetPage } from './pages/Timesheet';
import { Reports } from './pages/Reports';
import { Approvals } from './pages/Approvals';
import { History } from './pages/History';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: TimesheetPage },
      { path: 'reports', Component: Reports },
      { path: 'approvals', Component: Approvals },
      { path: 'history', Component: History },
    ],
  },
]);