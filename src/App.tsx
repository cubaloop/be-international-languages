import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { BookingModal } from './components/booking/BookingModal';
import { DiagnosticModal } from './components/diagnostic/DiagnosticModal';
import { LoginModal } from './components/auth/LoginModal';

import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { TeacherProfilePage } from './pages/TeacherProfilePage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Scroll to top on tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-brand-500 selection:text-white transition-colors duration-200">
      {/* Top Navigation with Theme Toggle */}
      <Navbar
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Routed Page View */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomePage
            onOpenBooking={() => setIsBookingOpen(true)}
            onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'library' && (
          <LibraryPage onOpenBooking={() => setIsBookingOpen(true)} />
        )}

        {activeTab === 'teacher' && (
          <TeacherProfilePage onOpenBooking={() => setIsBookingOpen(true)} />
        )}

        {activeTab === 'student' && (
          <StudentDashboardPage
            onOpenBooking={() => setIsBookingOpen(true)}
            onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'admin' && <AdminDashboardPage />}
      </main>

      {/* Global Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      <DiagnosticModal
        isOpen={isDiagnosticOpen}
        onClose={() => setIsDiagnosticOpen(false)}
        onBookTrial={() => setIsBookingOpen(true)}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSuccess={(role) => {
          if (role === 'admin') setActiveTab('admin');
          else if (role === 'teacher') setActiveTab('teacher');
          else setActiveTab('student');
        }}
      />

      {/* Direct WhatsApp Quick Chat Widget (Targeting Carol Serra: +971 564317976) */}
      <WhatsAppButton phoneNumber="971564317976" floating />

      {/* Mobile Sticky Bottom App Bar */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <DataProvider>
            <AppContent />
          </DataProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
