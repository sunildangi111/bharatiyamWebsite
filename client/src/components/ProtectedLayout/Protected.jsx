import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Protected({ children, authentication = true }) {
    const navigate = useNavigate();
    const authStatus = useSelector((state) => state.userAuth?.isAuthenticated);
    const loading = useSelector((state) => state.userAuth?.loading); // Get loading state from Redux
    const [initialLoad, setInitialLoad] = useState(true);
    
    useEffect(() => {
        if (loading) {
            return; // Wait until Redux state is initialized
        }
        
        console.log("authStatus: ", authStatus);
        console.log("authentication: ", authentication);
        if (authentication && !authStatus) {
            console.log("hey Pappu 2");
            navigate("/login"); // Redirect to login if not authenticated
        } else if (!authentication && authStatus) {
            console.log("hey Pappu");
            
            navigate("/"); // Redirect home if already authenticated
        }

        setInitialLoad(false); // Mark initial load as complete
    }, [authStatus, authentication, navigate, loading]);

    if (loading || initialLoad) {
        return <h1>Loading...</h1>; // Show loading spinner until Redux state is ready
    }

    return <>{children}</>;
}