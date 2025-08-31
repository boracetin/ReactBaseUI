// stores/authSlice.ts
import { AuthService } from '@/services/authService';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { AuthService } from '@/services/authService';

export interface User {
    id: string;
    email: string;
    name: string;
    roles: string[];
    permissions: string[];
}

interface AuthState {
    token: string | null;
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    token: null,
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
};

// Async Thunks
export const login = createAsyncThunk(
    'User/login',
    async (
        {
            email,
            password,
            sitecode,
        }: { email: string; password: string; sitecode: string },
        { rejectWithValue }
    ) => {
        try {
            const result = await AuthService.login(email, password, sitecode);
            if (!result.IsSuccessfull || !result.Data || !result.Data.Token) {
                return rejectWithValue('Login failed: Invalid response');
            }
            return result.Data.Token;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Login failed');
        }
    }
);

export const checkAuth = createAsyncThunk(
    'auth/checkAuth',
    async (_, { getState, rejectWithValue }) => {
        const state = getState() as { auth: AuthState };
        const token = state.auth.token;
        if (!token) return rejectWithValue('No token');

        try {
            const user = await AuthService.getCurrentUser();
            return user;
        } catch (error: any) {
            return rejectWithValue('Session expired');
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.token = null;
            state.user = null;
            state.isAuthenticated = false;
        },
        setToken: (state, action: PayloadAction<string | null>) => {
            state.token = action.payload;
            state.isAuthenticated = !!action.payload;
        },
        setUser: (state, action: PayloadAction<User | null>) => {
            state.user = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.token = action.payload;
                state.isAuthenticated = true;
                state.isLoading = false;
            })
            .addCase(login.rejected, (state, action) => {
                state.error = action.payload as string;
                state.isAuthenticated = false;
                state.isLoading = false;
            })
            .addCase(checkAuth.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.user = action.payload;
                state.isAuthenticated = true;
                state.isLoading = false;
            })
            .addCase(checkAuth.rejected, (state, action) => {
                state.token = null;
                state.user = null;
                state.isAuthenticated = false;
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const { logout, setToken, setUser } = authSlice.actions;
export default authSlice.reducer;
