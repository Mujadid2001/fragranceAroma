import React, { useState } from "react";
import axios from 'axios'; // Import Axios for HTTP requests
import { AuthContext } from './AuthContext.js';

export const AuthProvider = ({ children }) => {
    // State variables to store the user, loading state, and error
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
   
    const login = async (email, password) => {
        setLoading(true);
        setError(null); // Clear previous errors
        try {
            const response = await axios.post('http://localhost:5500/login', {
                email: email,
                password: password
            });
            
            // Extract user data from response
            const userData = response.data.data;
            console.log('Login successful, user data:', userData);
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            axios.defaults.headers.common['Authorization'] = `Bearer ${userData.userId}`; // Set the auth token for all requests
            setError(null);
            
            // Return success indicator
            return { success: true };
            
        } catch (error) {
            console.error('Login error:', error);
            const errorMessage = error.response?.data?.message || 'Invalid email or password. Please try again.';
            setError({ message: errorMessage });
            
            // Return error indicator
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            setUser(null);
            localStorage.removeItem('user');
            delete axios.defaults.headers.common['Authorization']; // Clear the auth header
            setError(null);
        } catch (error) {
            setError(error.response ? error.response.data.errors : { message: "Failed to logout" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            error,
            setUser,
            loading,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
};
