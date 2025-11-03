import React from 'react';
import { Booking, Room, User, UserRole } from '../types';
import RoomManager from './RoomManager';
import BookingManager from './BookingManager';
import UserManager from './UserManager';

interface AdminPanelProps {
  rooms: Room[];
  bookings: Booking[];
  users: User[];
  onAddRoom: (room: Omit<Room, 'id'>) => void;
  onUpdateRoom: (room: Room) => void;
  onDeleteRoom: (roomId: string) => void;
  onDeleteBooking: (bookingId: string) => void;
  onAddUser: (user: Omit<User, 'id'>) => void;
  onUpdateUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = (props) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Admin Dashboard</h2>
      <UserManager
        users={props.users}
        onAddUser={props.onAddUser}
        onUpdateUser={props.onUpdateUser}
        onDeleteUser={props.onDeleteUser}
      />
      <RoomManager
        rooms={props.rooms}
        onAddRoom={props.onAddRoom}
        onUpdateRoom={props.onUpdateRoom}
        onDeleteRoom={props.onDeleteRoom}
      />
      <BookingManager
        bookings={props.bookings}
        rooms={props.rooms}
        users={props.users}
        onDeleteBooking={props.onDeleteBooking}
      />
    </div>
  );
};

export default AdminPanel;
