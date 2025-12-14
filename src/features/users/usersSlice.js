import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
    const response = await axios.get(USERS_URL);
    return response.data;
});

const initialState = {
    entities: [],
    loading: false,
    error: null,
};

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        addUser: (state, action) => {
            // Simulate adding a user with a new ID
            const newUser = { ...action.payload, id: Date.now() };
            state.entities.push(newUser);
        },
        updateUser: (state, action) => {
            const { id, ...changes } = action.payload;
            const existingUser = state.entities.find(user => user.id === id);
            if (existingUser) {
                Object.assign(existingUser, changes);
            }
        },
        deleteUser: (state, action) => {
            const id = action.payload;
            state.entities = state.entities.filter(user => user.id !== id);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.entities = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { addUser, updateUser, deleteUser } = usersSlice.actions;

export const selectAllUsers = (state) => state.users.entities;
export const selectUsersLoading = (state) => state.users.loading;
export const selectUsersError = (state) => state.users.error;

export default usersSlice.reducer;
