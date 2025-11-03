export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  company: string;
}

export interface Room {
  id: string;
  name: string;
  capacity: number;
}

export interface Booking {
  id: string;
  roomId: string;
  userId: string;
  title: string;
  start: Date;
  end: Date;
}

export type NewBooking = Omit<Booking, 'id'>;

export enum ViewMode {
    SCHEDULE = 'schedule',
    ADMIN = 'admin',
}
