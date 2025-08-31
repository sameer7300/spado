import { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  id: number;
  username: string;
  is_superuser: boolean;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false
  });

  const checkAuth = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/pagebuilder/auth/user/', {
        withCredentials: true
      });
      
      setAuthState({
        user: response.data,
        isLoading: false,
        isAuthenticated: true
      });
      
      return response.data;
    } catch (error) {
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false
      });
      
      throw error;
    }
  };

  const login = async (username: string, password: string) => {
    try {
      // First get CSRF token
      await axios.get('http://localhost:8000/admin/login/', {
        withCredentials: true
      });

      // Get CSRF token from cookie
      const csrfToken = document.cookie
        .split('; ')
        .find(row => row.startsWith('csrftoken='))
        ?.split('=')[1];

      // Login request
      await axios.post(
        'http://localhost:8000/admin/login/',
        {
          username,
          password,
          csrfmiddlewaretoken: csrfToken,
          next: '/admin/'
        },
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'X-CSRFToken': csrfToken,
          },
          transformRequest: [(data) => {
            return Object.keys(data)
              .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
              .join('&');
          }]
        }
      );

      // Verify login by checking auth status
      const user = await checkAuth();
      return user;
    } catch (error) {
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false
      });
      throw error;
    }
  };

  const logout = async () => {
    try {
      await axios.post('http://localhost:8000/admin/logout/', {}, {
        withCredentials: true
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false
      });
    }
  };

  useEffect(() => {
    checkAuth().catch(() => {
      // Auth check failed, user not logged in
    });
  }, []);

  return {
    ...authState,
    login,
    logout,
    checkAuth
  };
};
