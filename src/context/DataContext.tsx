import React, { createContext, useContext, useState, useEffect } from 'react';
import { Booking, Lesson, DiagnosticResult, PlatformStats } from '../types';
import { initialLessons, initialPlatformStats } from '../data/initialData';

interface DataContextType {
  bookings: Booking[];
  lessons: Lesson[];
  diagnosticResults: DiagnosticResult[];
  stats: PlatformStats;
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  addLesson: (lesson: Omit<Lesson, 'id'>) => void;
  deleteLesson: (lessonId: string) => void;
  saveDiagnosticResult: (result: Omit<DiagnosticResult, 'id' | 'date'>) => DiagnosticResult;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  resetStatsToZero: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('be_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [lessons, setLessons] = useState<Lesson[]>(() => {
    const saved = localStorage.getItem('be_lessons_v2');
    return saved ? JSON.parse(saved) : initialLessons;
  });

  const [diagnosticResults, setDiagnosticResults] = useState<DiagnosticResult[]>(() => {
    const saved = localStorage.getItem('be_diagnostics');
    return saved ? JSON.parse(saved) : [];
  });

  const [stats, setStats] = useState<PlatformStats>(() => {
    const saved = localStorage.getItem('be_stats');
    return saved ? JSON.parse(saved) : initialPlatformStats;
  });

  useEffect(() => {
    localStorage.setItem('be_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('be_lessons_v2', JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem('be_diagnostics', JSON.stringify(diagnosticResults));
  }, [diagnosticResults]);

  useEffect(() => {
    localStorage.setItem('be_stats', JSON.stringify(stats));
  }, [stats]);

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt'>): Booking => {
    const newBooking: Booking = {
      ...bookingData,
      id: `bk-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    
    setBookings((prev) => [newBooking, ...prev]);

    // Update platform stats
    setStats((prev) => ({
      ...prev,
      totalBookings: prev.totalBookings + 1,
      totalRevenue: prev.totalRevenue + (bookingData.paid ? bookingData.price : 0),
      activeStudents: prev.activeStudents + 1,
      totalHoursTaught: prev.totalHoursTaught + Math.round(bookingData.durationMinutes / 60)
    }));

    return newBooking;
  };

  const addLesson = (lessonData: Omit<Lesson, 'id'>) => {
    const newLesson: Lesson = {
      ...lessonData,
      id: `les-${Date.now()}`
    };
    setLessons((prev) => [newLesson, ...prev]);
  };

  const deleteLesson = (lessonId: string) => {
    setLessons((prev) => prev.filter((l) => l.id !== lessonId));
  };

  const saveDiagnosticResult = (resultData: Omit<DiagnosticResult, 'id' | 'date'>): DiagnosticResult => {
    const newResult: DiagnosticResult = {
      ...resultData,
      id: `diag-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setDiagnosticResults((prev) => [newResult, ...prev]);
    return newResult;
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const resetStatsToZero = () => {
    setStats(initialPlatformStats);
  };

  return (
    <DataContext.Provider
      value={{
        bookings,
        lessons,
        diagnosticResults,
        stats,
        addBooking,
        addLesson,
        deleteLesson,
        saveDiagnosticResult,
        updateBookingStatus,
        resetStatsToZero
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
