// src/redux/userAuthSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isProfile: false, // Will hold user data like email or phone
};

const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        setProfile: (state, action) => {
            state.isProfile = true;
        },
        deleteProfile: (state) => {
            state.isProfile = false;
        },
    },
});

export const { setProfile, deleteProfile } = profileSlice.actions;
export default profileSlice.reducer;
