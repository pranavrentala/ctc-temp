// utils.ts
import { UserData, UserType, UserStatus } from './types';
import { 
  GraduationCap, Briefcase, Building, Shield, User
} from 'lucide-react';
import { format } from 'date-fns';
import React from 'react';

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const getRoleIcon = (userType: UserType): React.ReactNode => {
  switch (userType) {
    case 'STUDENT': return <GraduationCap className="w-4 h-4" />;
    case 'ALUMNI': return <Briefcase className="w-4 h-4" />;
    case 'FACULTY': return <Building className="w-4 h-4" />;
    case 'ADMIN': return <Shield className="w-4 h-4" />;
    default: return <User className="w-4 h-4" />;
  }
};

export const getRoleColor = (userType: UserType): string => {
  switch (userType) {
    case 'STUDENT': return 'bg-gradient-to-r from-indigo-400 to-indigo-500';
    case 'ALUMNI': return 'bg-gradient-to-r from-violet-400 to-violet-500';
    case 'FACULTY': return 'bg-gradient-to-r from-amber-400 to-amber-500';
    case 'ADMIN': return 'bg-gradient-to-r from-rose-400 to-rose-500';
    default: return 'bg-gradient-to-r from-slate-400 to-slate-500';
  }
};

export const getStatusColor = (status: UserStatus): string => {
  switch (status) {
    case 'PENDING': return 'bg-gradient-to-r from-amber-400 to-amber-500';
    case 'APPROVED': return 'bg-gradient-to-r from-emerald-400 to-emerald-500';
    case 'REJECTED': return 'bg-gradient-to-r from-rose-400 to-rose-500';
    default: return 'bg-gradient-to-r from-slate-400 to-slate-500';
  }
};

export const transformUserData = (user: any): UserData => {
  const userType = (user.userType || user.role || 'STUDENT').toUpperCase() as UserType;
  const status = (user.status || 'PENDING').toUpperCase() as UserStatus;
  
  return {
    id: user.id || user.userId || Date.now(),
    fullName: user.fullName || user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Unknown User',
    username: user.username || user.userName || user.email?.split('@')[0] || 'user',
    email: user.email || 'No email provided',
    phone: user.phone || user.phoneNumber || user.mobile || 'Not provided',
    department: user.department || user.branch || user.field || 'General',
    year: user.year || user.currentYear || user.academicYear,
    graduationYear: user.graduationYear,
    company: user.company || user.currentCompany || user.designation || user.jobTitle,
    userType: userType,
    status: status,
    registrationDate: user.registrationDate || user.createdAt || user.appliedDate || user.joinedDate || new Date().toISOString(),
  };
};

export const formatDateForBackend = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  } catch (error) {
    return dateString;
  }
};

export const parseDateFromBackend = (dateString: string): string => {
  try {
    const parts = dateString.split('-');
    if (parts.length === 3) {
      const day = parseInt(parts[0]);
      const month = parseInt(parts[1]);
      const year = parseInt(parts[2]);
      return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    }
    return dateString;
  } catch (error) {
    return dateString;
  }
};

export const formatDisplayDate = (dateString: string): string => {
  try {
    const parts = dateString.split('-');
    if (parts.length === 3) {
      const day = parseInt(parts[0]);
      const month = parseInt(parts[1]) - 1;
      const year = parseInt(parts[2]);
      const date = new Date(year, month, day);
      return format(date, 'PPP');
    }
    return dateString;
  } catch (error) {
    return dateString;
  }
};