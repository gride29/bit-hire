"use client";

import React, { createContext, useState, useContext, useEffect } from "react";
import { setCookie, getCookie, deleteCookie } from "cookies-next";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }: any) => {
	const [authToken, setAuthToken] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	const login = (token: any, username: any) => {
		setCookie("authToken", token, { maxAge: 60 * 60 * 24 * 7 }); // 7 days
		setCookie("username", username, { maxAge: 60 * 60 * 24 * 7 }); // 7 days
		setAuthToken(token);
	};

	const logout = () => {
		deleteCookie("authToken");
		deleteCookie("username");
		setAuthToken(null);
	};

	useEffect(() => {
		const token = getCookie("authToken");
		if (token) {
			setAuthToken(token as any);
		}
		setIsLoading(false);
	}, []);

	return (
		<AuthContext.Provider
			value={{ authToken, login, logout, isLoading } as any}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => useContext(AuthContext);
