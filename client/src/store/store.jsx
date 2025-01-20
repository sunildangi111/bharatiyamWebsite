import { configureStore } from '@reduxjs/toolkit';
import userAuthSlice from './userAuthSlice';
import profileSlice from './profileSlice';

const store = configureStore({
    reducer: {
        userAuth: userAuthSlice,
        profile: profileSlice,
    },
});

export default store;
