import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminForm from '../components/adminForm';
import { useState } from 'react';

const Admin = () => {
    const navigate = useNavigate();

    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        if (isAdmin) {
            navigate("/admin/dashboard");
        }
    }, [isAdmin, navigate]);

    return <div>{!isAdmin && <AdminForm setIsAdmin={setIsAdmin} />}</div>;
}

export default Admin
