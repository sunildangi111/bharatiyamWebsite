import React from "react";
import { useSelector } from "react-redux";
import Protected from "./Protected";

const AuthLayout = ({ children, authentication }) => {
    const isAuthenticated = useSelector((state) => state.userAuth?.isAuthenticated);
    const loading = useSelector((state) => state.userAuth?.loading); // Get loading state from Redux
    console.log("isAuthenticated: ", isAuthenticated);
    
    if (loading) {
        return <h1>Loading...</h1>; // Wait until Redux initializes
    }

    return (
        <Protected authentication={authentication}>
            {children}
        </Protected>
    );
};

export default AuthLayout;