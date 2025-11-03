
import React, { useState } from 'react';
import { Room } from '../types';
import PlusIcon from './icons/PlusIcon';
import PencilIcon from './icons/PencilIcon';
import TrashIcon from './icons/TrashIcon';
import UsersIcon from './icons/UsersIcon';

interface RoomManagerProps {
  rooms: Room[];
  onAddRoom: (room: Omit<Room, 'id'>) => void;
  onUpdateRoom: (room: Room) => void;
  onDeleteRoom: (roomId: string) => void;
}

const RoomManager: React.FC<RoomManagerProps> = ({ rooms, onAddRoom, onUpdateRoom, onDeleteRoom }) => {
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomCapacity, setNewRoomCapacity] = useState(1);

  const handleAddRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRoomName.trim()) {
      onAddRoom({ name: newRoomName.trim(), capacity: newRoomCapacity });
      setNewRoomName('');
      setNewRoomCapacity(1);
    }
  };

  const handleUpdateRoom = (room: Room) => {
    if (room.name.trim()) {
      onUpdateRoom(room);
      setEditingRoom(null);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
      <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-white">Manage Rooms</h3>
      
      <form onSubmit={handleAddRoom} className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          value={newRoomName}
          onChange={(e) => setNewRoomName(e.target.value)}
          placeholder="New room name"
          className="flex-grow border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700"
        />
        <input
          type="number"
          min="1"
          value={newRoomCapacity}
          onChange={(e) => setNewRoomCapacity(parseInt(e.target.value, 10))}
          placeholder="Capacity"
          className="w-full sm:w-24 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700"
        />
        <button type="submit" className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md shadow">
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Room
        </button>
      </form>

      <div className="space-y-3">
        {rooms.map((room) => (
          <div key={room.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-700/50 p-3 rounded-md">
            {editingRoom?.id === room.id ? (
              <div className="flex-grow flex items-center gap-4">
                 <input
                    type="text"
                    value={editingRoom.name}
                    onChange={(e) => setEditingRoom({ ...editingRoom, name: e.target.value })}
                    className="flex-grow border border-slate-300 dark:border-slate-600 rounded-md py-1 px-2 bg-white dark:bg-slate-700"
                  />
                  <input
                    type="number"
                    min="1"
                    value={editingRoom.capacity}
                    onChange={(e) => setEditingRoom({ ...editingRoom, capacity: parseInt(e.target.value, 10) || 1 })}
                    className="w-20 border border-slate-300 dark:border-slate-600 rounded-md py-1 px-2 bg-white dark:bg-slate-700"
                  />
              </div>
            ) : (
              <div className="flex flex-col">
                <span className="font-medium text-slate-800 dark:text-slate-100">{room.name}</span>
                <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center"><UsersIcon className="w-4 h-4 mr-1"/> Capacity: {room.capacity}</span>
              </div>
            )}
            <div className="flex items-center space-x-2">
              {editingRoom?.id === room.id ? (
                <>
                  <button onClick={() => handleUpdateRoom(editingRoom)} className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 p-2">Save</button>
                  <button onClick={() => setEditingRoom(null)} className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 p-2">Cancel</button>
                </>
              ) : (
                <button onClick={() => setEditingRoom(room)} className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600">
                  <PencilIcon className="h-5 w-5" />
                </button>
              )}
              <button onClick={() => onDeleteRoom(room.id)} className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50">
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomManager;
