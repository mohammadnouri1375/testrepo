/* eslint-disable react-refresh/only-export-components */
import { FC, useState, useEffect, createContext, useContext, Dispatch, SetStateAction } from 'react';
import { LayoutSplashScreen } from '../../../../_metronic/layout/core';
import { WithChildren } from '../../../../_metronic/helpers';
import { UserType } from '../../../types/Auth/User.type';
import ApiService from '../../../services/ApiService';
import toast from 'react-hot-toast';

type AuthContextProps = {
  currentUser: UserType | undefined;
  setCurrentUser: Dispatch<SetStateAction<UserType | undefined>>;
  currentRole: string | undefined;
  setcurrentRole: Dispatch<SetStateAction<string | undefined>>;
  saveUser: (user: UserType | undefined) => void;
  logout: () => void;
};

const initAuthContextPropsState = {
  currentUser: undefined,
  setCurrentUser: () => {},
  currentRole: undefined,
  setcurrentRole: () => {},
  saveUser: () => {},
  logout: () => {},
};

const AuthContext = createContext<AuthContextProps>(initAuthContextPropsState);

const useAuth = () => {
  return useContext(AuthContext);
};

const AuthProvider: FC<WithChildren> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserType | undefined>(
    localStorage.getItem('LOGGED_USER') ? JSON.parse(localStorage.getItem('LOGGED_USER')!) : undefined,
  );
  const [currentRole, setcurrentRole] = useState<string | undefined>(() => {
    const storedRoles = localStorage.getItem('LOGGED_ROLE');
    if (storedRoles) {
      const parsedRoles = JSON.parse(storedRoles);
      return parsedRoles;
    }
    return undefined;
  });

  const saveUser = (user: UserType | undefined) => {
    if (user) {
      const roleName = user.role ? user.role : '';
      localStorage.setItem('LOGGED_USER', JSON.stringify(user));
      setCurrentUser(user);
      localStorage.setItem('LOGGED_ROLE', JSON.stringify(roleName));
      setcurrentRole(roleName);
    } else {
      localStorage.removeItem('LOGGED_USER');
      setCurrentUser(undefined);
      localStorage.removeItem('LOGGED_ROLE');
      setcurrentRole(undefined);
    }
  };

  const logout = async () => {
    localStorage.removeItem('LOGGED_USER');
    setCurrentUser(undefined);
    localStorage.removeItem('LOGGED_ROLE');
    setcurrentRole(undefined);
    window.location.href = '/auth/login';
  };

  useEffect(() => {
    const handleAuthError = () => {
      logout();
    };
    window.addEventListener('auth-error', handleAuthError);

    return () => {
      window.removeEventListener('auth-error', handleAuthError);
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        currentRole,
        setcurrentRole,
        saveUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const AuthInit: FC<WithChildren> = ({ children }) => {
  const { currentUser, logout } = useAuth();
  const [showSplashScreen, setShowSplashScreen] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (currentUser) {
          await ApiService.AuthServices.getLoggedUser();
        }
      } catch (error) {
        toast.error('خطا در بررسی وضعیت احراز هویت');
        logout();
      } finally {
        setShowSplashScreen(false);
      }
    };

    checkAuth();
  }, [currentUser, logout]);

  return showSplashScreen ? <LayoutSplashScreen /> : <>{children}</>;
};

export { AuthProvider, AuthInit, useAuth };
