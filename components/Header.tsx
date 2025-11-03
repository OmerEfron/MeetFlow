import React from 'react';
import { User, UserRole, ViewMode } from '../types';
import CalendarIcon from './icons/CalendarIcon';

interface HeaderProps {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  viewMode: ViewMode;
  setViewMode: (view: ViewMode) => void;
}

const allUsers: User[] = [
    { id: 'u1', name: 'Alex Doe', role: UserRole.USER, company: 'Innovate Inc.' },
    { id: 'u2', name: 'Jane Smith (Admin)', role: UserRole.ADMIN, company: 'Innovate Inc.' },
];


const Header: React.FC<HeaderProps> = ({ currentUser, setCurrentUser, viewMode, setViewMode }) => {
  return (
    <header className="bg-white dark:bg-slate-800/50 backdrop-blur-sm shadow-md sticky top-0 z-20 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-4">
          <CalendarIcon className="h-8 w-8 text-indigo-500" />
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">MeetFlow</h1>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="hidden sm:flex items-center space-x-2">
            {currentUser.role === UserRole.ADMIN && (
              <>
                <button
                  onClick={() => setViewMode(ViewMode.SCHEDULE)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    viewMode === ViewMode.SCHEDULE ? 'bg-indigo-100 dark:bg-indigo-500/30 text-indigo-700 dark:text-indigo-300' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  Schedule
                </button>
                <button
                  onClick={() => setViewMode(ViewMode.ADMIN)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    viewMode === ViewMode.ADMIN ? 'bg-indigo-100 dark:bg-indigo-500/30 text-indigo-700 dark:text-indigo-300' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  Admin Panel
                </button>
              </>
            )}
          </div>
          
          <div>
            <label htmlFor="user-select" className="sr-only">Select user</label>
            <select
                id="user-select"
                value={currentUser.id}
                onChange={(e) => {
                    const selectedUser = allUsers.find(u => u.id === e.target.value);
                    if (selectedUser) {
                        setCurrentUser(selectedUser);
                        if(selectedUser.role === UserRole.USER) {
                            setViewMode(ViewMode.SCHEDULE);
                        }
                    }
                }}
                className="block w-full pl-3 pr-8 py-2 text-sm border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-200"
            >
                {allUsers.map(user => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                ))}
            </select>
          </div>
        </div>
      </div>
       {currentUser.role === UserRole.ADMIN && (
          <div className="sm:hidden flex items-center justify-center space-x-2 border-t border-slate-200 dark:border-slate-700 py-2">
             <button
              onClick={() => setViewMode(ViewMode.SCHEDULE)}
              className={`flex-1 py-2 text-sm font-medium rounded-md ${
                viewMode === ViewMode.SCHEDULE ? 'bg-indigo-100 dark:bg-indigo-500/30 text-indigo-700 dark:text-indigo-300' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Schedule
            </button>
            <button
              onClick={() => setViewMode(ViewMode.ADMIN)}
              className={`flex-1 py-2 text-sm font-medium rounded-md ${
                viewMode === ViewMode.ADMIN ? 'bg-indigo-100 dark:bg-indigo-500/30 text-indigo-700 dark:text-indigo-300' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Admin
            </button>
          </div>
        )}
    </header>
  );
};

export default Header;
