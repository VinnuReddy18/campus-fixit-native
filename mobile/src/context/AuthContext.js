import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { authAPI, tokenStorage, userStorage } from '../api/client';

// Initial state
const initialState = {
    user: null,
    token: null,
    isLoading: true,
    isAuthenticated: false,
    error: null,
};

// Action types
const AUTH_ACTIONS = {
    RESTORE_TOKEN: 'RESTORE_TOKEN',
    LOGIN_SUCCESS: 'LOGIN_SUCCESS',
    LOGOUT: 'LOGOUT',
    SET_ERROR: 'SET_ERROR',
    CLEAR_ERROR: 'CLEAR_ERROR',
    SET_LOADING: 'SET_LOADING',
};

// Reducer
function authReducer(state, action) {
    switch (action.type) {
        case AUTH_ACTIONS.RESTORE_TOKEN:
            return {
                ...state,
                token: action.payload.token,
                user: action.payload.user,
                isAuthenticated: !!action.payload.token,
                isLoading: false,
            };
        case AUTH_ACTIONS.LOGIN_SUCCESS:
            return {
                ...state,
                token: action.payload.token,
                user: action.payload.user,
                isAuthenticated: true,
                isLoading: false,
                error: null,
            };
        case AUTH_ACTIONS.LOGOUT:
            return {
                ...state,
                token: null,
                user: null,
                isAuthenticated: false,
                isLoading: false,
            };
        case AUTH_ACTIONS.SET_ERROR:
            return {
                ...state,
                error: action.payload,
                isLoading: false,
            };
        case AUTH_ACTIONS.CLEAR_ERROR:
            return {
                ...state,
                error: null,
            };
        case AUTH_ACTIONS.SET_LOADING:
            return {
                ...state,
                isLoading: action.payload,
            };
        default:
            return state;
    }
}

// Create context
const AuthContext = createContext(null);

// Provider component
export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Restore token on app load
    useEffect(() => {
        const restoreToken = async () => {
            try {
                const token = await tokenStorage.get();
                const user = await userStorage.get();

                dispatch({
                    type: AUTH_ACTIONS.RESTORE_TOKEN,
                    payload: { token, user },
                });
            } catch (error) {
                console.error('Error restoring token:', error);
                dispatch({
                    type: AUTH_ACTIONS.RESTORE_TOKEN,
                    payload: { token: null, user: null },
                });
            }
        };

        restoreToken();
    }, []);

    // Auth actions
    const authActions = {
        login: async (email, password) => {
            try {
                dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

                const response = await authAPI.login({ email, password });
                const { token, ...user } = response.data;

                await tokenStorage.save(token);
                await userStorage.save(user);

                dispatch({
                    type: AUTH_ACTIONS.LOGIN_SUCCESS,
                    payload: { token, user },
                });

                return { success: true };
            } catch (error) {
                dispatch({
                    type: AUTH_ACTIONS.SET_ERROR,
                    payload: error.message,
                });
                return { success: false, error: error.message };
            }
        },

        register: async (name, email, password, role = 'student') => {
            try {
                dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

                const response = await authAPI.register({ name, email, password, role });
                const { token, ...user } = response.data;

                await tokenStorage.save(token);
                await userStorage.save(user);

                dispatch({
                    type: AUTH_ACTIONS.LOGIN_SUCCESS,
                    payload: { token, user },
                });

                return { success: true };
            } catch (error) {
                dispatch({
                    type: AUTH_ACTIONS.SET_ERROR,
                    payload: error.message,
                });
                return { success: false, error: error.message };
            }
        },

        logout: async () => {
            await tokenStorage.remove();
            await userStorage.remove();
            dispatch({ type: AUTH_ACTIONS.LOGOUT });
        },

        clearError: () => {
            dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
        },
    };

    return (
        <AuthContext.Provider value={{ ...state, ...authActions }}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
