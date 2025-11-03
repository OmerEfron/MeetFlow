import React, { useState, useEffect } from 'react';
import { Booking, Room, User, UserRole, ViewMode } from './types';
import Header from './components/Header';
import ScheduleView from './components/ScheduleView';
import AdminPanel from './components/AdminPanel';
import BookingModal from './components/BookingModal';

const initialUsers: User[] = [
    { id: 'u1', name: 'Alex Doe', role: UserRole.USER, company: 'Innovate Inc.' },
    { id: 'u2', name: 'Jane Smith (Admin)', role: UserRole.ADMIN, company: 'Innovate Inc.' },
    { id: 'u3', name: 'Sam Wilson', role: UserRole.USER, company: 'Creative Solutions' },
];

const initialRooms: Room[] = [
    { id: 'r1', name: 'Ramle', capacity: 10 },
    { id: 'r2', name: 'Jerusalem', capacity: 20 },
];

const getInitialBookings = (): Booking[] => {
    const today = new Date();
    const getTodayAt = (hour: number, minute: number = 0) => {
        const d = new Date(today);
        d.setHours(hour, minute, 0, 0);
        return d;
    };
    return [
        { id: 'b1', roomId: 'r1', userId: 'u1', title: 'Project Sync', start: getTodayAt(9), end: getTodayAt(10, 30) },
        { id: 'b2', roomId: 'r2', userId: 'u2', title: 'Client Demo Prep', start: getTodayAt(11), end: getTodayAt(12) },
        { id: 'b3', roomId: 'r1', userId: 'u3', title: 'Team Standup', start: getTodayAt(14), end: getTodayAt(14, 30) },
    ];
};


const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[0]);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.SCHEDULE);
  
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [bookings, setBookings] = useState<Booking[]>(getInitialBookings());
  const [users, setUsers] = useState<User[]>(initialUsers);

  const [currentDate, setCurrentDate] = useState(new Date());
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (currentUser.role === UserRole.USER) {
      setViewMode(ViewMode.SCHEDULE);
    }
  }, [currentUser]);

  // --- Conflict ---
  const checkConflict = (bookingToCheck: { start: Date, end: Date, roomId: string }, bookingIdToIgnore?: string): boolean => {
    return bookings.some(existingBooking => {
      if (existingBooking.id === bookingIdToIgnore) return false;
      if (existingBooking.roomId !== bookingToCheck.roomId) return false;

      const newStart = bookingToCheck.start.getTime();
      const newEnd = bookingToCheck.end.getTime();
      const existingStart = existingBooking.start.getTime();
      const existingEnd = existingBooking.end.getTime();

      return newStart < existingEnd && newEnd > existingStart;
    });
  };

  // --- Booking Handlers ---
  const handleNewBooking = () => {
    setEditingBooking(null);
    setIsModalOpen(true);
  };
  
  const handleEditBooking = (booking: Booking) => {
    setEditingBooking(booking);
    setIsModalOpen(true);
  }

  const handleSaveBooking = (bookingData: Omit<Booking, 'id'> | Booking) => {
    if ('id' in bookingData) { // Update existing
      setBookings(bookings.map(b => b.id === bookingData.id ? bookingData : b));
    } else { // Create new
      const newBooking = { ...bookingData, id: `b${Date.now()}`};
      setBookings([...bookings, newBooking]);
    }
  };

  const handleDeleteBooking = (bookingId: string) => {
    setBookings(bookings.filter(b => b.id !== bookingId));
  };
  
  // --- Room Handlers ---
  const handleAddRoom = (roomData: Omit<Room, 'id'>) => {
    const newRoom = { ...roomData, id: `r${Date.now()}`};
    setRooms([...rooms, newRoom]);
  };
  
  const handleUpdateRoom = (updatedRoom: Room) => {
    setRooms(rooms.map(r => r.id === updatedRoom.id ? updatedRoom : r));
  };
  
  const handleDeleteRoom = (roomId: string) => {
    setRooms(rooms.filter(r => r.id !== roomId));
    // Also delete bookings associated with that room
    setBookings(bookings.filter(b => b.roomId !== roomId));
  };

  // --- User Handlers ---
  const handleAddUser = (userData: Omit<User, 'id'>) => {
    const newUser = { ...userData, id: `u${Date.now()}`};
    setUsers([...users, newUser]);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
    // Also delete bookings associated with that user
    setBookings(bookings.filter(b => b.userId !== userId));
    // If deleting current user, reset to first user
    if(currentUser.id === userId && users.length > 1) {
        setCurrentUser(users[0]);
    }
  };


  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900">
      <Header currentUser={currentUser} setCurrentUser={setCurrentUser} viewMode={viewMode} setViewMode={setViewMode} />
      <main>
        {viewMode === ViewMode.SCHEDULE ? (
          <ScheduleView 
            rooms={rooms} 
            bookings={bookings} 
            users={users}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            onNewBooking={handleNewBooking}
            onEditBooking={handleEditBooking}
            currentUser={currentUser}
          />
        ) : (
          currentUser.role === UserRole.ADMIN && (
            <AdminPanel 
              rooms={rooms}
              bookings={bookings}
              users={users}
              onAddRoom={handleAddRoom}
              onUpdateRoom={handleUpdateRoom}
              onDeleteRoom={handleDeleteRoom}
              onDeleteBooking={handleDeleteBooking}
              onAddUser={handleAddUser}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
            />
          )
        )}
      </main>
      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveBooking}
        rooms={rooms}
        currentUser={currentUser}
        existingBooking={editingBooking}
        checkConflict={checkConflict}
      />
    </div>
  );
};

export default App;
