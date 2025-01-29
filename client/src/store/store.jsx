import { configureStore } from '@reduxjs/toolkit';
import userAuthSlice from './userAuthSlice';
import profileSlice from './profileSlice';
import alertReducer from './alertSlice';


const store = configureStore({
    reducer: {
        userAuth: userAuthSlice,
        profile: profileSlice,
        alert: alertReducer,
    },
});

export default store;
