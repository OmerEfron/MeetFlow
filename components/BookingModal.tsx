
import React, { useState, useEffect } from 'react';
import { Booking, Room, User } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (booking: Omit<Booking, 'id'> | Booking) => void;
  rooms: Room[];
  currentUser: User;
  existingBooking?: Booking | null;
  checkConflict: (booking: Omit<Booking, 'id' | 'userId' | 'title'>, bookingIdToIgnore?: string) => boolean;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onSave, rooms, currentUser, existingBooking, checkConflict }) => {
  const [title, setTitle] = useState('');
  const [roomId, setRoomId] = useState<string>('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (existingBooking) {
      setTitle(existingBooking.title);
      setRoomId(existingBooking.roomId);
      
      const startDate = new Date(existingBooking.start);
      setDate(startDate.toISOString().split('T')[0]);
      setStartTime(startDate.toTimeString().substring(0, 5));

      const endDate = new Date(existingBooking.end);
      setEndTime(endDate.toTimeString().substring(0, 5));
    } else {
      // Reset form for new booking
      setTitle('');
      setRoomId(rooms.length > 0 ? rooms[0].id : '');
      const today = new Date();
      setDate(today.toISOString().split('T')[0]);
      setStartTime('09:00');
      setEndTime('10:00');
    }
  }, [existingBooking, isOpen, rooms]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title || !roomId || !date || !startTime || !endTime) {
      setError('All fields are required.');
      return;
    }

    const start = new Date(`${date}T${startTime}`);
    const end = new Date(`${date}T${endTime}`);

    if (start >= end) {
      setError('End time must be after start time.');
      return;
    }
    
    if (checkConflict({ start, end, roomId }, existingBooking?.id)) {
        setError('This time slot is already booked for the selected room.');
        return;
    }

    const bookingData = {
      title,
      roomId,
      userId: currentUser.id,
      start,
      end,
    };
    
    if (existingBooking) {
        onSave({ ...bookingData, id: existingBooking.id });
    } else {
        onSave(bookingData);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-md transform transition-all">
        <div className="p-6">
          <h3 className="text-lg font-medium leading-6 text-slate-900 dark:text-white">
            {existingBooking ? 'Edit Meeting' : 'Book a Room'}
          </h3>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Meeting Title</label>
              <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700" />
            </div>
            <div>
              <label htmlFor="room" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Room</label>
              <select id="room" value={roomId} onChange={e => setRoomId(e.target.value)} className="mt-1 block w-full border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700">
                {rooms.map(room => <option key={room.id} value={room.id}>{room.name}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Date</label>
              <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="start-time" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Start Time</label>
                <input type="time" id="start-time" value={startTime} onChange={e => setStartTime(e.target.value)} step="1800" className="mt-1 block w-full border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700" />
              </div>
              <div>
                <label htmlFor="end-time" className="block text-sm font-medium text-slate-700 dark:text-slate-300">End Time</label>
                <input type="time" id="end-time" value={endTime} onChange={e => setEndTime(e.target.value)} step="1800" className="mt-1 block w-full border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-slate-700" />
              </div>
            </div>
            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
          </form>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-lg">
          <button type="submit" onClick={handleSubmit} className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm dark:bg-indigo-500 dark:hover:bg-indigo-600">
            Save
          </button>
          <button type="button" onClick={onClose} className="mt-3 w-full inline-flex justify-center rounded-md border border-slate-300 dark:border-slate-600 shadow-sm px-4 py-2 bg-white dark:bg-slate-700 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
