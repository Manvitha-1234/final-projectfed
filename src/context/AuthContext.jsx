import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { name: 'John Doe', role: 'user' | 'professional' | 'admin' }

    const login = (role) => {
        setUser({
            name: role === 'admin' ? 'Admin User' : role === 'professional' ? 'Jane Pro' : 'John User',
            role,
            avatar: `https://ui-avatars.com/api/?name=${role}&background=random`
        });
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
