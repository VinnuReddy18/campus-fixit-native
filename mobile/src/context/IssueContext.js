import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { issuesAPI } from '../api/client';

// Initial state
const initialState = {
    issues: [],
    currentIssue: null,
    stats: {
        total: 0,
        open: 0,
        inProgress: 0,
        resolved: 0,
    },
    isLoading: false,
    error: null,
    filters: {
        category: '',
        status: '',
    },
};

// Action types
const ISSUE_ACTIONS = {
    SET_LOADING: 'SET_LOADING',
    SET_ISSUES: 'SET_ISSUES',
    SET_CURRENT_ISSUE: 'SET_CURRENT_ISSUE',
    ADD_ISSUE: 'ADD_ISSUE',
    UPDATE_ISSUE: 'UPDATE_ISSUE',
    SET_STATS: 'SET_STATS',
    SET_FILTERS: 'SET_FILTERS',
    SET_ERROR: 'SET_ERROR',
    CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
function issueReducer(state, action) {
    switch (action.type) {
        case ISSUE_ACTIONS.SET_LOADING:
            return { ...state, isLoading: action.payload };
        case ISSUE_ACTIONS.SET_ISSUES:
            return { ...state, issues: action.payload, isLoading: false };
        case ISSUE_ACTIONS.SET_CURRENT_ISSUE:
            return { ...state, currentIssue: action.payload, isLoading: false };
        case ISSUE_ACTIONS.ADD_ISSUE:
            return {
                ...state,
                issues: [action.payload, ...state.issues],
                isLoading: false
            };
        case ISSUE_ACTIONS.UPDATE_ISSUE:
            return {
                ...state,
                issues: state.issues.map(issue =>
                    issue.id === action.payload.id ? action.payload : issue
                ),
                currentIssue: state.currentIssue?.id === action.payload.id
                    ? action.payload
                    : state.currentIssue,
                isLoading: false,
            };
        case ISSUE_ACTIONS.SET_STATS:
            return { ...state, stats: action.payload };
        case ISSUE_ACTIONS.SET_FILTERS:
            return { ...state, filters: { ...state.filters, ...action.payload } };
        case ISSUE_ACTIONS.SET_ERROR:
            return { ...state, error: action.payload, isLoading: false };
        case ISSUE_ACTIONS.CLEAR_ERROR:
            return { ...state, error: null };
        default:
            return state;
    }
}

// Create context
const IssueContext = createContext(null);

// Provider component
export function IssueProvider({ children }) {
    const [state, dispatch] = useReducer(issueReducer, initialState);

    // Issue actions
    const issueActions = {
        // Fetch user's issues (student)
        fetchMyIssues: useCallback(async (filters = {}) => {
            try {
                dispatch({ type: ISSUE_ACTIONS.SET_LOADING, payload: true });
                const response = await issuesAPI.getMyIssues(filters);
                dispatch({ type: ISSUE_ACTIONS.SET_ISSUES, payload: response.data });
            } catch (error) {
                dispatch({ type: ISSUE_ACTIONS.SET_ERROR, payload: error.message });
            }
        }, []),

        // Fetch all issues (admin)
        fetchAllIssues: useCallback(async (filters = {}) => {
            try {
                dispatch({ type: ISSUE_ACTIONS.SET_LOADING, payload: true });
                const response = await issuesAPI.getAllIssues(filters);
                dispatch({ type: ISSUE_ACTIONS.SET_ISSUES, payload: response.data });
            } catch (error) {
                dispatch({ type: ISSUE_ACTIONS.SET_ERROR, payload: error.message });
            }
        }, []),

        // Fetch single issue
        fetchIssueById: useCallback(async (id) => {
            try {
                dispatch({ type: ISSUE_ACTIONS.SET_LOADING, payload: true });
                const response = await issuesAPI.getIssueById(id);
                dispatch({ type: ISSUE_ACTIONS.SET_CURRENT_ISSUE, payload: response.data });
                return response.data;
            } catch (error) {
                dispatch({ type: ISSUE_ACTIONS.SET_ERROR, payload: error.message });
                return null;
            }
        }, []),

        // Create new issue
        createIssue: useCallback(async (issueData) => {
            try {
                dispatch({ type: ISSUE_ACTIONS.SET_LOADING, payload: true });
                const response = await issuesAPI.createIssue(issueData);
                dispatch({ type: ISSUE_ACTIONS.ADD_ISSUE, payload: response.data });
                return { success: true, data: response.data };
            } catch (error) {
                dispatch({ type: ISSUE_ACTIONS.SET_ERROR, payload: error.message });
                return { success: false, error: error.message };
            }
        }, []),

        // Update issue status (admin)
        updateIssueStatus: useCallback(async (id, status) => {
            try {
                dispatch({ type: ISSUE_ACTIONS.SET_LOADING, payload: true });
                const response = await issuesAPI.updateStatus(id, status);
                dispatch({ type: ISSUE_ACTIONS.UPDATE_ISSUE, payload: response.data });
                return { success: true };
            } catch (error) {
                dispatch({ type: ISSUE_ACTIONS.SET_ERROR, payload: error.message });
                return { success: false, error: error.message };
            }
        }, []),

        // Add remarks to issue (admin)
        addRemarks: useCallback(async (id, remarks) => {
            try {
                dispatch({ type: ISSUE_ACTIONS.SET_LOADING, payload: true });
                const response = await issuesAPI.addRemarks(id, remarks);
                dispatch({ type: ISSUE_ACTIONS.UPDATE_ISSUE, payload: response.data });
                return { success: true };
            } catch (error) {
                dispatch({ type: ISSUE_ACTIONS.SET_ERROR, payload: error.message });
                return { success: false, error: error.message };
            }
        }, []),

        // Fetch stats
        fetchStats: useCallback(async () => {
            try {
                const response = await issuesAPI.getStats();
                dispatch({ type: ISSUE_ACTIONS.SET_STATS, payload: response.data });
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        }, []),

        // Set filters
        setFilters: useCallback((filters) => {
            dispatch({ type: ISSUE_ACTIONS.SET_FILTERS, payload: filters });
        }, []),

        // Clear error
        clearError: useCallback(() => {
            dispatch({ type: ISSUE_ACTIONS.CLEAR_ERROR });
        }, []),
    };

    return (
        <IssueContext.Provider value={{ ...state, ...issueActions }}>
            {children}
        </IssueContext.Provider>
    );
}

// Custom hook
export function useIssues() {
    const context = useContext(IssueContext);
    if (!context) {
        throw new Error('useIssues must be used within an IssueProvider');
    }
    return context;
}
