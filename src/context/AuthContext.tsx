import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, TeacherProfile } from '../types';
import { initialTeacher } from '../data/initialData';

interface AuthContextType {
  currentUser: User | null;
  teacherProfile: TeacherProfile;
  loginAsAdmin: (user: string, pass: string) => boolean;
  loginAsStudent: (name: string, email: string, targetLang?: 'English' | 'Spanish', currentLvl?: string, targetLvl?: string) => void;
  loginAsTeacher: () => void;
  updateTeacherProfile: (updated: Partial<TeacherProfile>) => void;
  updateStudentProfile: (updated: Partial<User>) => void;
  logout: () => void;
  isAdmin: boolean;
  isTeacher: boolean;
  isStudent: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('be_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [teacherProfile, setTeacherProfile] = useState<TeacherProfile>(() => {
    const saved = localStorage.getItem('be_teacher_profile_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialTeacher;
      }
    }
    return initialTeacher;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('be_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('be_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('be_teacher_profile_v2', JSON.stringify(teacherProfile));
  }, [teacherProfile]);

  const loginAsAdmin = (user: string, pass: string): boolean => {
    if (user.trim() === 'admin' && pass.trim() === 'admin123') {
      const adminUser: User = {
        id: 'admin-01',
        name: 'Administrator',
        email: 'admin@be-international.com',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
      };
      setCurrentUser(adminUser);
      return true;
    }
    return false;
  };

  const loginAsStudent = (name: string, email: string, targetLang: 'English' | 'Spanish' = 'English', currentLvl: string = 'A2', targetLvl: string = 'C1') => {
    const studentUser: User = {
      id: `std-${Date.now()}`,
      name: name || 'Student',
      email: email || 'student@example.com',
      role: 'student',
      targetLanguage: targetLang,
      currentLevel: currentLvl,
      targetLevel: targetLvl,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'
    };
    setCurrentUser(studentUser);
  };

  const loginAsTeacher = () => {
    const teacherUser: User = {
      id: teacherProfile.id,
      name: teacherProfile.name,
      email: 'carolserra698@gmail.com',
      role: 'teacher',
      avatar: teacherProfile.avatar
    };
    setCurrentUser(teacherUser);
  };

  const updateTeacherProfile = (updated: Partial<TeacherProfile>) => {
    setTeacherProfile((prev) => ({ ...prev, ...updated }));
  };

  const updateStudentProfile = (updated: Partial<User>) => {
    if (!currentUser) return;
    setCurrentUser((prev) => (prev ? { ...prev, ...updated } : null));
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const isAdmin = currentUser?.role === 'admin';
  const isTeacher = currentUser?.role === 'teacher';
  const isStudent = currentUser?.role === 'student';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        teacherProfile,
        loginAsAdmin,
        loginAsStudent,
        loginAsTeacher,
        updateTeacherProfile,
        updateStudentProfile,
        logout,
        isAdmin,
        isTeacher,
        isStudent
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
