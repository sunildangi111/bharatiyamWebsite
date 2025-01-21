import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isProfile: false,
};

const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        setProfile: (state) => {
            state.isProfile = true;
        },
        deleteProfile: (state) => {
            state.isProfile = false;
        },
    },
});

export const { setProfile, deleteProfile } = profileSlice.actions;
export default profileSlice.reducer;