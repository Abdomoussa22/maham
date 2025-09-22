"use client";

import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import md5 from "crypto-js/md5";
import { getToken, setToken, removeToken, getUserInfo, setUserInfo, removeUserInfo, validateToken, handleLoginSuccess } from "../axiosInstance";

interface UserInfo {
  userId: number;
  userName: string;
  nickName: string;
  avatar: string;
  roles: string[];
  permissions: string[];
  deptId: number;
  companyID: number;
  branchID: number;
}

interface AuthState {
  loginType: number;
  userInfo: UserInfo | null;
  token: string | null;
  name: string;
  avatar: string;
  roles: string[];
  permissions: string[];
  userId: number;
  authSource: string;
  userName: string;
  clientId: string;
  isLoading: boolean;
  isAuthenticated: boolean;
}

type AuthAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_AUTH_SOURCE"; payload: string }
  | { type: "LOGIN_SUCCESS"; payload: { token: string; userInfo?: UserInfo } }
  | { type: "LOGIN_FAILURE" }
  | { type: "LOGOUT" }
  | { type: "SET_USER_INFO"; payload: UserInfo }
  | { type: "SET_CLIENT_ID"; payload: string }
  | { type: "REFRESH_TOKEN"; payload: string }
  | { type: "INITIALIZE_AUTH"; payload: { token: string | null; userInfo: UserInfo | null } };

const initialState: AuthState = {
  loginType: 1,
  userInfo: null,
  token: null,
  name: "",
  avatar: "",
  roles: [],
  permissions: [],
  userId: 0,
  authSource: "",
  userName: "",
  clientId: "",
  isLoading: false,
  isAuthenticated: false,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };

    case "SET_AUTH_SOURCE":
      return { ...state, authSource: action.payload };

    case "LOGIN_SUCCESS":
      return {
        ...state,
        token: action.payload.token,
        userInfo: action.payload.userInfo || null,
        isAuthenticated: true,
        isLoading: false,
      };

    case "LOGIN_FAILURE":
      return {
        ...state,
        token: null,
        userInfo: null,
        isAuthenticated: false,
        isLoading: false,
      };

    case "LOGOUT":
      return {
        ...initialState,
        clientId: state.clientId, // Keep clientId
      };

    case "SET_USER_INFO":
      const userInfo = action.payload;
      return {
        ...state,
        userInfo,
        name: userInfo.nickName,
        avatar: userInfo.avatar,
        roles: userInfo.roles,
        permissions: userInfo.permissions,
        userId: userInfo.userId,
        userName: userInfo.userName,
      };

    case "SET_CLIENT_ID":
      return { ...state, clientId: action.payload };

    case "REFRESH_TOKEN":
      return { ...state, token: action.payload };

    case "INITIALIZE_AUTH":
      return {
        ...state,
        token: action.payload.token,
        userInfo: action.payload.userInfo,
        isAuthenticated: !!action.payload.token,
      };

    default:
      return state;
  }
};

const AuthContext = createContext<{
  state: AuthState;
  login: (userInfo: {
    username: string;
    password: string;
    code: string;
    uuid: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  getInfo: () => Promise<void>;
  setAuthSource: (source: string) => void;
  setClientId: (clientId: string) => void;
  refreshToken: (token: string) => void;
} | null>(null);

export const useAuthStore = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error(
      "useAuthStore must be used within an AuthProvider. " +
      "Make sure to wrap your component tree with <AuthProvider> in your layout.tsx file."
    );
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const [isInitialized, setIsInitialized] = React.useState(false);

  // Initialize auth state from localStorage
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    const token = getToken();
    const userInfo = getUserInfo();

    // Sync token to cookie if it exists
    if (token) {
      setToken(token);
    }

    dispatch({
      type: "INITIALIZE_AUTH",
      payload: { token, userInfo }
    });

    // If we have a token, validate it and fetch user info if needed
    if (token) {
      console.log('[AUTH STORE] Token found, validating...');
      validateToken().then((result) => {
        if (result.isValid && result.userInfo) {
          console.log('[AUTH STORE] Token validation successful');
          dispatch({ type: "SET_USER_INFO", payload: result.userInfo });
        } else {
          console.warn('[AUTH STORE] Token validation failed, clearing authentication');
          removeToken();
          removeUserInfo();
          dispatch({ type: "LOGOUT" });
        }
      }).catch((error) => {
        console.warn('[AUTH STORE] Token validation error:', error);
        removeToken();
        removeUserInfo();
        dispatch({ type: "LOGOUT" });
      });
    }

    // Generate clientId if not exists
    if (!state.clientId) {
      const clientId = window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : Math.random().toString(36).substring(2) + Date.now().toString(36);
      dispatch({ type: "SET_CLIENT_ID", payload: clientId });
    }

    setIsInitialized(true);
  }, []);

  // Listen for token changes from other microservices
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'token') {
        const newToken = e.newValue;
        const newUserInfo = getUserInfo();

        console.log('[AUTH STORE] Cross-service token update detected:', {
          newToken: !!newToken,
          hasUserInfo: !!newUserInfo
        });

        dispatch({
          type: "INITIALIZE_AUTH",
          payload: { token: newToken, userInfo: newUserInfo }
        });

        // If token was removed, also remove user info
        if (!newToken) {
          dispatch({ type: "LOGOUT" });
        }
      } else if (e.key === 'userInfo') {
        const newUserInfo = e.newValue ? JSON.parse(e.newValue) : null;

        console.log('[AUTH STORE] Cross-service user info update detected:', {
          hasUserInfo: !!newUserInfo
        });

        if (newUserInfo) {
          dispatch({ type: "SET_USER_INFO", payload: newUserInfo });
        } else {
          // If userInfo was removed but token still exists, clear everything
          const currentToken = getToken();
          if (!currentToken) {
            dispatch({ type: "LOGOUT" });
          }
        }
      } else if (e.key === 'auth_redirect') {
        const redirectData = e.newValue ? JSON.parse(e.newValue) : null;

        console.log('[AUTH STORE] Cross-tab auth redirect detected:', redirectData);

        // Clear authentication state across all tabs when redirect happens
        dispatch({ type: "LOGOUT" });
      } else if (e.key === 'auth_success') {
        const successData = e.newValue ? JSON.parse(e.newValue) : null;

        console.log('[AUTH STORE] Cross-tab auth success detected:', successData);

        // Refresh authentication state when login succeeds in another tab
        const currentToken = getToken();
        const currentUserInfo = getUserInfo();

        if (currentToken) {
          dispatch({
            type: "INITIALIZE_AUTH",
            payload: { token: currentToken, userInfo: currentUserInfo }
          });

          // If we have token but no user info, validate it
          if (!currentUserInfo) {
            validateToken().then((result) => {
              if (result.isValid && result.userInfo) {
                dispatch({ type: "SET_USER_INFO", payload: result.userInfo });
              }
            }).catch(console.warn);
          }
        }
      }
    };

    // Listen for localStorage events from other windows/services
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Add focus and visibility change listeners for cross-tab synchronization
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleFocus = () => {
      const currentToken = getToken();
      const currentUserInfo = getUserInfo();

      console.log('[AUTH STORE] Window focused, checking authentication state...');

      // If we have token but missing user info, or state is inconsistent, re-validate
      if (currentToken && (!state.userInfo || !state.isAuthenticated)) {
        console.log('[AUTH STORE] Re-validating authentication on focus...');
        validateToken().then((result) => {
          if (result.isValid && result.userInfo) {
            console.log('[AUTH STORE] Re-validation successful');
            dispatch({
              type: "INITIALIZE_AUTH",
              payload: { token: currentToken, userInfo: result.userInfo }
            });
            dispatch({ type: "SET_USER_INFO", payload: result.userInfo });
          }
        }).catch((error) => {
          console.warn('[AUTH STORE] Re-validation failed:', error);
        });
      } else if (!currentToken && state.isAuthenticated) {
        // Token was removed in another tab, sync logout state
        console.log('[AUTH STORE] Token removed in another tab, logging out...');
        dispatch({ type: "LOGOUT" });
      }
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        // Tab became visible, sync authentication state
        handleFocus();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [state.userInfo, state.isAuthenticated]);

  // Don't render children until initialized on client side
  if (typeof window !== 'undefined' && !isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Initializing...</p>
        </div>
      </div>
    );
  }

  const login = async (userInfo: {
    username: string;
    password: string;
    code: string;
    uuid: string;
  }) => {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const { login: loginApi } = await import("./api");

      const username = userInfo.username.trim();
      const password = md5(userInfo.password).toString();
      const code = userInfo.code;
      const uuid = userInfo.uuid;
      const clientId = state.clientId;

      const res = await loginApi(username, password, code, uuid, clientId);

      if (res && res.code === 200) {
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { token: res.data }
        });

        // Automatically fetch user info after successful login
        try {
          await getInfo();
          console.log('[AUTH STORE] User info fetched successfully after login');

          // Use the enhanced login success handler for redirects and cross-tab sync
          const currentUserInfo = getUserInfo();
          handleLoginSuccess(res.data, currentUserInfo);
        } catch (error) {
          console.warn('[AUTH STORE] Failed to fetch user info after login:', error);
          // Try token validation as fallback
          try {
            const validationResult = await validateToken();
            if (validationResult.isValid && validationResult.userInfo) {
              console.log('[AUTH STORE] User info retrieved via token validation');
              dispatch({ type: "SET_USER_INFO", payload: validationResult.userInfo });

              // Use the enhanced login success handler with validated user info
              handleLoginSuccess(res.data, validationResult.userInfo);
            } else {
              // Even if user info failed, still handle login success with token
              handleLoginSuccess(res.data);
            }
          } catch (validationError) {
            console.warn('[AUTH STORE] Token validation also failed:', validationError);
            // Still handle login success with just the token
            handleLoginSuccess(res.data);
          }
        }
      } else {
        dispatch({ type: "LOGIN_FAILURE" });
        throw new Error(res?.msg || "Login failed");
      }
    } catch (error) {
      dispatch({ type: "LOGIN_FAILURE" });
      throw error;
    }
  };

  const getInfo = async () => {
    try {
      const { getInfo: getInfoApi } = await import("./api");
      const res = await getInfoApi();

      if (!res || !res.data || !res.data.user) {
        throw new Error("Invalid response from server");
      }

      const data = res.data;

      const userInfo: UserInfo = {
        userId: data.user.userId || 0,
        userName: data.user.userName || "",
        nickName: data.user.nickName || "",
        avatar: data.user.avatar || "",
        roles: data.roles && data.roles.length > 0 ? data.roles : ["ROLE_DEFAULT"],
        permissions: data.permissions || [],
        deptId: data.user.deptId || 0,
        companyID: data.user.companyID || 0,
        branchID: data.user.branchID || 0,
      };

      setUserInfo(userInfo);
      dispatch({ type: "SET_USER_INFO", payload: userInfo });
    } catch (error) {
      console.warn(error);
      throw new Error("Failed to get user info");
    }
  };

  const logout = async () => {
    try {
      const { logout: logoutApi } = await import("./api");

      if (state.token) {
        await logoutApi();
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      removeToken();
      removeUserInfo();
      dispatch({ type: "LOGOUT" });
    }
  };

  const setAuthSource = (source: string) => {
    dispatch({ type: "SET_AUTH_SOURCE", payload: source });
  };

  const setClientId = (clientId: string) => {
    dispatch({ type: "SET_CLIENT_ID", payload: clientId });
  };

  const refreshToken = (token: string) => {
    setToken(token);
    dispatch({ type: "REFRESH_TOKEN", payload: token });
  };

  return (
    <AuthContext.Provider
      value={{
        state,
        login,
        logout,
        getInfo,
        setAuthSource,
        setClientId,
        refreshToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default useAuthStore;