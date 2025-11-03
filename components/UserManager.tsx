import React, { useState } from 'react';
import { User, UserRole } from '../types';
import PlusIcon from './icons/PlusIcon';
import PencilIcon from './icons/PencilIcon';
import TrashIcon from './icons/TrashIcon';
import BuildingOfficeIcon from './icons/BuildingOfficeIcon';

interface UserManagerProps {
  users: User[];
  onAddUser: (user: Omit<User, 'id'>) => void;
  onUpdateUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
}

const UserManager: React.FC<UserManagerProps> = ({ users, onAddUser, onUpdateUser, onDeleteUser }) => {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newUserName, setNewUserName] = useState('');
  const [newUserCompany, setNewUserCompany] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>(UserRole.USER);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUserName.trim() && newUserCompany.trim()) {
      onAddUser({ name: newUserName.trim(), company: newUserCompany.trim(), role: newUserRole });
      setNewUserName('');
      setNewUserCompany('');
      setNewUserRole(UserRole.USER);
    }
  };

  const handleUpdateUser = (user: User) => {
    if (user.name.trim() && user.company.trim()) {
      onUpdateUser(user);
      setEditingUser(null);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
      <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-white">Manage Users</h3>
      
      <form onSubmit={handleAddUser} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <input
          type="text"
          value={newUserName}
          onChange={(e) => setNewUserName(e.target.value)}
          placeholder="New user name"
          className="md:col-span-1 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700"
        />
        <input
          type="text"
          value={newUserCompany}
          onChange={(e) => setNewUserCompany(e.target.value)}
          placeholder="Company name"
          className="md:col-span-1 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700"
        />
         <select
            value={newUserRole}
            onChange={(e) => setNewUserRole(e.target.value as UserRole)}
            className="md:col-span-1 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700"
        >
            <option value={UserRole.USER}>User</option>
            <option value={UserRole.ADMIN}>Admin</option>
        </select>
        <button type="submit" className="md:col-span-1 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md shadow">
          <PlusIcon className="h-5 w-5 mr-2" />
          Add User
        </button>
      </form>

      <div className="space-y-3">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-700/50 p-3 rounded-md">
            {editingUser?.id === user.id ? (
              <div className="flex-grow grid grid-cols-1 sm:grid-cols-3 gap-4">
                 <input
                    type="text"
                    value={editingUser.name}
                    onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                    className="border border-slate-300 dark:border-slate-600 rounded-md py-1 px-2 bg-white dark:bg-slate-700"
                  />
                  <input
                    type="text"
                    value={editingUser.company}
                    onChange={(e) => setEditingUser({ ...editingUser, company: e.target.value })}
                    className="border border-slate-300 dark:border-slate-600 rounded-md py-1 px-2 bg-white dark:bg-slate-700"
                  />
                   <select
                        value={editingUser.role}
                        onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value as UserRole })}
                        className="border border-slate-300 dark:border-slate-600 rounded-md py-1 px-2 bg-white dark:bg-slate-700"
                    >
                        <option value={UserRole.USER}>User</option>
                        <option value={UserRole.ADMIN}>Admin</option>
                    </select>
              </div>
            ) : (
              <div className="flex flex-col">
                <span className="font-medium text-slate-800 dark:text-slate-100">{user.name} <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300">{user.role}</span></span>
                <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center"><BuildingOfficeIcon className="w-4 h-4 mr-1"/> {user.company}</span>
              </div>
            )}
            <div className="flex items-center space-x-2 ml-4">
              {editingUser?.id === user.id ? (
                <>
                  <button onClick={() => handleUpdateUser(editingUser)} className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 p-2">Save</button>
                  <button onClick={() => setEditingUser(null)} className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 p-2">Cancel</button>
                </>
              ) : (
                <button onClick={() => setEditingUser(user)} className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600">
                  <PencilIcon className="h-5 w-5" />
                </button>
              )}
              <button onClick={() => onDeleteUser(user.id)} className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50">
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManager;
