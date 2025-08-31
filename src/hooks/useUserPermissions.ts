import { useState, useEffect } from 'react';

export type UserRole = 'superadmin' | 'admin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdBy?: string;
  userLimit?: number; // For admins: how many users they can create
  createdUsers?: number; // Current count of users created
  isActive: boolean;
}

export interface UserPermissions {
  canCreateUsers: boolean;
  canDeleteUsers: boolean;
  canPromoteToAdmin: boolean;
  canManageSettings: boolean;
  canAccessAdmin: boolean;
  userCreationLimit: number;
}

// Mock user data - replace with real authentication context
const mockCurrentUser: User = {
  id: '1',
  name: 'Super Administrador',
  email: 'superadmin@example.com',
  role: 'superadmin',
  isActive: true
};

export const useUserPermissions = () => {
  const [currentUser, setCurrentUser] = useState<User>(mockCurrentUser);

  const getPermissions = (user: User): UserPermissions => {
    switch (user.role) {
      case 'superadmin':
        return {
          canCreateUsers: true,
          canDeleteUsers: true,
          canPromoteToAdmin: true,
          canManageSettings: true,
          canAccessAdmin: true,
          userCreationLimit: -1, // Unlimited
        };
      
      case 'admin':
        return {
          canCreateUsers: true,
          canDeleteUsers: true,
          canPromoteToAdmin: false,
          canManageSettings: false,
          canAccessAdmin: true,
          userCreationLimit: user.userLimit || 10, // Default 10, can be 50 or 100
        };
      
      case 'user':
      default:
        return {
          canCreateUsers: false,
          canDeleteUsers: false,
          canPromoteToAdmin: false,
          canManageSettings: false,
          canAccessAdmin: false,
          userCreationLimit: 0,
        };
    }
  };

  const permissions = getPermissions(currentUser);

  const canCreateMoreUsers = (user: User): boolean => {
    if (user.role === 'superadmin') return true;
    if (user.role === 'admin') {
      const limit = user.userLimit || 10;
      const created = user.createdUsers || 0;
      return created < limit;
    }
    return false;
  };

  return {
    currentUser,
    permissions,
    canCreateMoreUsers: canCreateMoreUsers(currentUser),
    setCurrentUser,
  };
};