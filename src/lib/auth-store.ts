import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthState } from '@/types/auth';

// Mock users for testing
export const mockUsers: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@gstock.com',
    role: 'ADMIN',
    firstName: 'Jean',
    lastName: 'Dupont',
    avatar: '/avatars/admin.jpg'
  },
  {
    id: 2,
    username: 'manager',
    email: 'manager@gstock.com',
    role: 'MANAGER',
    firstName: 'Marie',
    lastName: 'Martin',
    avatar: '/avatars/manager.jpg'
  },
  {
    id: 3,
    username: 'seller',
    email: 'seller@gstock.com',
    role: 'SELLER',
    firstName: 'Pierre',
    lastName: 'Dubois',
    avatar: '/avatars/seller.jpg'
  },
  {
    id: 4,
    username: 'viewer',
    email: 'viewer@gstock.com',
    role: 'VIEWER',
    firstName: 'Sophie',
    lastName: 'Bernard',
    avatar: '/avatars/viewer.jpg'
  }
];

// Password map for mock authentication
export const mockPasswords: Record<string, string> = {
  'admin@gstock.com': 'admin123',
  'manager@gstock.com': 'manager123',
  'seller@gstock.com': 'seller123',
  'viewer@gstock.com': 'viewer123'
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        const user = mockUsers.find((u) => u.email === email);

        if (!user || mockPasswords[email] !== password) {
          set({ isLoading: false });
          throw new Error('Identifiants incorrects');
        }

        set({
          user,
          isAuthenticated: true,
          isLoading: false
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false
        });
      },

      setUser: (user: User | null) => {
        set({
          user,
          isAuthenticated: !!user,
          isLoading: false
        });
      }
    }),
    {
      name: 'gstock-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);
