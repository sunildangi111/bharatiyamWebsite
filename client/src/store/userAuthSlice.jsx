// src/redux/userAuthSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isAuthenticated: false,
    user: null,
    isProfile: false, // Will hold user data like email or phone
};

const userAuthSlice = createSlice({
    name: 'userAuth',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.isAuthenticated = true;
            state.user = action.payload;
            state.isProfile = true;
        },
        clearUser: (state) => {
            state.isAuthenticated = false;
            state.user = null;
            state.isProfile = false;
        },
    },
});

export const { setUser, clearUser } = userAuthSlice.actions;
export default userAuthSlice.reducer;
