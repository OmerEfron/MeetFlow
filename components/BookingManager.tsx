import React from 'react';
import { Booking, Room, User } from '../types';
import TrashIcon from './icons/TrashIcon';

interface BookingManagerProps {
  bookings: Booking[];
  rooms: Room[];
  users: User[];
  onDeleteBooking: (bookingId: string) => void;
}

const BookingManager: React.FC<BookingManagerProps> = ({ bookings, rooms, users, onDeleteBooking }) => {
  const getRoomName = (roomId: string) => rooms.find(r => r.id === roomId)?.name || 'Unknown Room';
  const getUser = (userId: string) => users.find(u => u.id === userId);
  
  const sortedBookings = [...bookings].sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
      <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-white">All Bookings</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
          <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
            <tr>
              <th scope="col" className="px-6 py-3">Title</th>
              <th scope="col" className="px-6 py-3">Room</th>
              <th scope="col" className="px-6 py-3">User</th>
              <th scope="col" className="px-6 py-3">Company</th>
              <th scope="col" className="px-6 py-3">Date</th>
              <th scope="col" className="px-6 py-3">Time</th>
              <th scope="col" className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {sortedBookings.map((booking) => {
              const user = getUser(booking.userId);
              return (
                <tr key={booking.id} className="bg-white border-b dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{booking.title}</td>
                  <td className="px-6 py-4">{getRoomName(booking.roomId)}</td>
                  <td className="px-6 py-4">{user?.name || 'Unknown User'}</td>
                  <td className="px-6 py-4">{user?.company || 'N/A'}</td>
                  <td className="px-6 py-4">{new Date(booking.start).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{`${new Date(booking.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${new Date(booking.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => onDeleteBooking(booking.id)} className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50">
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
       {sortedBookings.length === 0 && <p className="text-center text-slate-500 dark:text-slate-400 py-8">No bookings found.</p>}
    </div>
  );
};

export default BookingManager;
