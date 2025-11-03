import React from 'react';
import { Booking, Room, User, UserRole } from '../types';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';
import PlusIcon from './icons/PlusIcon';
import UsersIcon from './icons/UsersIcon';
import ClockIcon from './icons/ClockIcon';
import BuildingOfficeIcon from './icons/BuildingOfficeIcon';

interface ScheduleViewProps {
  rooms: Room[];
  bookings: Booking[];
  users: User[];
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  onNewBooking: () => void;
  onEditBooking: (booking: Booking) => void;
  currentUser: User;
}

const ScheduleView: React.FC<ScheduleViewProps> = ({ rooms, bookings, users, currentDate, setCurrentDate, onNewBooking, onEditBooking, currentUser }) => {
  const weekDays: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const getStartOfWeek = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
    return new Date(d.setDate(diff));
  };
  
  const startOfWeek = getStartOfWeek(currentDate);

  const handlePrevWeek = () => {
    const newDate = new Date(startOfWeek);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(startOfWeek);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };
  
  const workHours = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 7 PM

  const getBookingStyle = (booking: Booking) => {
    const bookingStart = new Date(booking.start);
    const bookingEnd = new Date(booking.end);
    
    const startOffset = ((bookingStart.getHours() - workHours[0]) * 60 + bookingStart.getMinutes()) / (workHours.length * 60);
    const duration = (bookingEnd.getTime() - bookingStart.getTime()) / (1000 * 60 * 60 * workHours.length);

    return {
      left: `${startOffset * 100}%`,
      width: `${duration * 100}%`,
    };
  };

  const getUserForBooking = (userId: string) => users.find(u => u.id === userId);

  const canEdit = (booking: Booking) => {
    return currentUser.role === UserRole.ADMIN || currentUser.id === booking.userId;
  }

  const colors = [
    'bg-blue-200 border-blue-400 text-blue-800 dark:bg-blue-800/50 dark:border-blue-600 dark:text-blue-200',
    'bg-green-200 border-green-400 text-green-800 dark:bg-green-800/50 dark:border-green-600 dark:text-green-200',
    'bg-yellow-200 border-yellow-400 text-yellow-800 dark:bg-yellow-800/50 dark:border-yellow-600 dark:text-yellow-200',
    'bg-purple-200 border-purple-400 text-purple-800 dark:bg-purple-800/50 dark:border-purple-600 dark:text-purple-200',
    'bg-pink-200 border-pink-400 text-pink-800 dark:bg-pink-800/50 dark:border-pink-600 dark:text-pink-200',
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <button onClick={handlePrevWeek} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
            {startOfWeek.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          <button onClick={handleNextWeek} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
        <button
          onClick={onNewBooking}
          className="mt-4 sm:mt-0 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md shadow-lg transition-transform transform hover:scale-105"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          New Booking
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-x-auto">
        <div className="min-w-[1200px]">
          {/* Header */}
          <div className="grid grid-cols-[150px_repeat(7,_1fr)] border-b border-slate-200 dark:border-slate-700">
            <div className="p-3 font-semibold text-slate-600 dark:text-slate-300">Room</div>
            {Array.from({ length: 7 }).map((_, i) => {
              const day = new Date(startOfWeek);
              day.setDate(startOfWeek.getDate() + i);
              return (
                <div key={i} className="p-3 text-center border-l border-slate-200 dark:border-slate-700">
                  <div className="font-semibold text-slate-600 dark:text-slate-300">{weekDays[day.getDay()]}</div>
                  <div className="text-2xl font-bold text-slate-800 dark:text-white">{day.getDate()}</div>
                </div>
              );
            })}
          </div>

          {/* Body */}
          <div>
            {rooms.map((room, roomIndex) => (
              <div key={room.id} className="grid grid-cols-[150px_repeat(7,_1fr)] border-b border-slate-200 dark:border-slate-700 min-h-[80px]">
                <div className="p-3 border-r border-slate-200 dark:border-slate-700">
                  <p className="font-semibold">{room.name}</p>
                  <p className="text-xs text-slate-500 flex items-center"><UsersIcon className="w-3 h-3 mr-1" />{room.capacity}</p>
                </div>
                {Array.from({ length: 7 }).map((_, dayIndex) => {
                  const day = new Date(startOfWeek);
                  day.setDate(startOfWeek.getDate() + dayIndex);

                  const dayBookings = bookings.filter(b => {
                    const bookingDate = new Date(b.start);
                    return b.roomId === room.id && 
                           bookingDate.getFullYear() === day.getFullYear() &&
                           bookingDate.getMonth() === day.getMonth() &&
                           bookingDate.getDate() === day.getDate();
                  });

                  return (
                    <div key={dayIndex} className="relative border-l border-slate-200 dark:border-slate-700 p-1">
                       {dayBookings.map((booking, bookingIndex) => {
                           const user = getUserForBooking(booking.userId);
                           return (
                                <div 
                                    key={booking.id}
                                    style={getBookingStyle(booking)}
                                    className="absolute h-[calc(100%-0.5rem)] my-1 group"
                                >
                                    <button 
                                       onClick={() => canEdit(booking) && onEditBooking(booking)}
                                       className={`w-full h-full p-2 rounded-lg shadow-sm overflow-hidden text-left text-xs ${canEdit(booking) ? 'cursor-pointer group-hover:ring-2 ring-offset-2 ring-offset-slate-100 dark:ring-offset-slate-800 ring-indigo-500' : 'cursor-not-allowed'} ${colors[(roomIndex + bookingIndex) % colors.length]}`}>
                                       <p className="font-bold truncate">{booking.title}</p>
                                       <p className="flex items-center"><ClockIcon className="w-3 h-3 mr-1 flex-shrink-0"/>{new Date(booking.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(booking.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                       {user && (
                                        <>
                                            <p className="truncate flex items-center"><UsersIcon className="w-3 h-3 mr-1 flex-shrink-0"/>{user.name.split(' ')[0]}</p>
                                            <p className="truncate flex items-center"><BuildingOfficeIcon className="w-3 h-3 mr-1 flex-shrink-0"/>{user.company}</p>
                                        </>
                                       )}
                                   </button>
                                   
                                   {/* Tooltip */}
                                   <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max max-w-sm bg-slate-800 text-slate-100 rounded-lg shadow-lg p-3 text-sm z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none">
                                        <div className="font-bold text-base mb-1 border-b border-slate-600 pb-1">{booking.title}</div>
                                        <div className="space-y-0.5 text-slate-300">
                                            <p><span className="font-semibold text-slate-200">Room:</span> {room.name}</p>
                                            {user && (
                                                <>
                                                    <p><span className="font-semibold text-slate-200">By:</span> {user.name}</p>
                                                    <p><span className="font-semibold text-slate-200">Company:</span> {user.company}</p>
                                                </>
                                            )}
                                            <p><span className="font-semibold text-slate-200">Time:</span> {new Date(booking.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(booking.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </div>
                                        <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-800"></div>
                                    </div>
                               </div>
                           )
                       })}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;
