import React, { useState, useEffect } from 'react';
import '../index.css';
import { useDispatch, useSelector } from "react-redux";
import { authService } from '../supabase/authService';
import { userService } from '../supabase/userService';
import { setUser, clearUser } from "../store/userAuthSlice";
import { useNavigate } from 'react-router-dom'; // 
import { supabase } from '../supabase/supabaseClient';

function Dashboard() {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.userAuth.user);
    const navigate = useNavigate();
    console.log("User Offline: ",user.role)
    
    return (
        <div>
            <h1>Dashboard</h1>
            <p>Welcome, {user.full_name}</p>
        </div>
    );
}

export default Dashboard;