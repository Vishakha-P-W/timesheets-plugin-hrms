import { User, Bell, HelpCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useState } from 'react';

interface TopBarProps {
  userName?: string;
  userRole?: string;
}

export function TopBar({ userName = 'John Doe', userRole = 'Employee' }: TopBarProps) {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Mock notifications
  const notifications = [
    { id: 1, message: 'Your timesheet for Feb 1-14 has been approved', time: '2 hours ago', unread: true },
    { id: 2, message: 'Reminder: Submit your timesheet by end of day', time: '5 hours ago', unread: true },
    { id: 3, message: 'New project code PROJ-004 has been added', time: '1 day ago', unread: false },
  ];

  const helpTopics = [
    { title: 'How to submit timesheet', link: '#' },
    { title: 'Understanding charge codes', link: '#' },
    { title: 'Marking leave days', link: '#' },
    { title: 'Editing submitted timesheets', link: '#' },
    { title: 'Contact support', link: '#' },
  ];

  return (
    <div className="bg-white text-[#32363a] shadow-md border-b border-[#e0e0e0]">
      <div className="px-6 py-3 flex items-center justify-between">
        {/* Left Section - Logo and Title */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#f3f0f7] rounded flex items-center justify-center border border-[#e0dae6]">
              <span className="text-[#6b5b7a] font-bold text-lg">TE</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-[#32363a]">Time Entry Portal</h1>
              <p className="text-xs text-[#6a6d70]">Workforce Management</p>
            </div>
          </div>
        </div>

        {/* Right Section - User Info and Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowHelp(false);
              }}
              className="p-2 hover:bg-[#f5f5f5] rounded-full transition-colors relative"
            >
              <Bell className="w-5 h-5 text-[#6a6d70]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#e9730c] rounded-full"></span>
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-[#e0e0e0] z-50">
                <div className="p-4 border-b border-[#e0e0e0]">
                  <h3 className="font-semibold text-[#32363a]">Notifications</h3>
                  <p className="text-xs text-[#6a6d70] mt-1">
                    {notifications.filter(n => n.unread).length} unread
                  </p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-b border-[#f0f0f0] hover:bg-[#fafafa] cursor-pointer ${
                        notification.unread ? 'bg-[#f9f8fb]' : ''
                      }`}
                    >
                      <p className="text-sm text-[#32363a]">{notification.message}</p>
                      <p className="text-xs text-[#6a6d70] mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <div className="p-3 text-center border-t border-[#e0e0e0]">
                  <button className="text-sm text-[#6b5b7a] hover:underline">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Help */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowHelp(!showHelp);
                setShowNotifications(false);
              }}
              className="p-2 hover:bg-[#f5f5f5] rounded-full transition-colors"
            >
              <HelpCircle className="w-5 h-5 text-[#6a6d70]" />
            </button>

            {/* Help Dropdown */}
            {showHelp && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-[#e0e0e0] z-50">
                <div className="p-4 border-b border-[#e0e0e0]">
                  <h3 className="font-semibold text-[#32363a]">Help & Support</h3>
                  <p className="text-xs text-[#6a6d70] mt-1">Quick access to resources</p>
                </div>
                <div className="p-2">
                  {helpTopics.map((topic, index) => (
                    <a
                      key={index}
                      href={topic.link}
                      className="block px-4 py-2.5 text-sm text-[#32363a] hover:bg-[#fafafa] rounded transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        alert(`Opening: ${topic.title}`);
                      }}
                    >
                      {topic.title}
                    </a>
                  ))}
                </div>
                <div className="p-3 border-t border-[#e0e0e0] bg-[#f9f8fb]">
                  <p className="text-xs text-[#6a6d70]">
                    Need more help? <a href="#" className="text-[#6b5b7a] hover:underline">Contact IT Support</a>
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-8 w-px bg-[#e0e0e0]"></div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-medium text-[#32363a]">{userName}</div>
              <div className="text-xs text-[#6a6d70]">{userRole}</div>
            </div>
            <div className="w-10 h-10 bg-[#e8e4ee] rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-[#6b5b7a]" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-[#fafafa] px-6 py-2 border-t border-[#e0e0e0]">
        <nav className="flex items-center gap-6 text-sm">
          <Link
            to="/"
            className={`pb-2 transition-colors ${
              isActive('/')
                ? 'text-[#6b5b7a] font-medium border-b-2 border-[#6b5b7a]'
                : 'text-[#6a6d70] hover:text-[#32363a]'
            }`}
          >
            Timesheet
          </Link>
          <Link
            to="/reports"
            className={`pb-2 transition-colors ${
              isActive('/reports')
                ? 'text-[#6b5b7a] font-medium border-b-2 border-[#6b5b7a]'
                : 'text-[#6a6d70] hover:text-[#32363a]'
            }`}
          >
            Reports
          </Link>
          <Link
            to="/approvals"
            className={`pb-2 transition-colors ${
              isActive('/approvals')
                ? 'text-[#6b5b7a] font-medium border-b-2 border-[#6b5b7a]'
                : 'text-[#6a6d70] hover:text-[#32363a]'
            }`}
          >
            Approvals
          </Link>
          <Link
            to="/history"
            className={`pb-2 transition-colors ${
              isActive('/history')
                ? 'text-[#6b5b7a] font-medium border-b-2 border-[#6b5b7a]'
                : 'text-[#6a6d70] hover:text-[#32363a]'
            }`}
          >
            History
          </Link>
        </nav>
      </div>
    </div>
  );
}