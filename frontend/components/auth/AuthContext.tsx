"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from "react";
import { setCookie, getCookie, deleteCookie } from "cookies-next";
import axios from "axios";
import { AuthContextType } from "@/types";

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
	children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
	const [authToken, setAuthToken] = useState<string | null>(null);
	const [isCompanyUser, setIsCompanyUser] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	const login = async (token: string, username: string) => {
		setCookie("authToken", token, { maxAge: 60 * 60 });
		setCookie("username", username, { maxAge: 60 * 60 });
		setAuthToken(token);

		try {
			const response = await axios.get(
				`/v1/user/getUserByUsername/${username}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			const fetchedUserId = response.data.id;
			setCookie("userId", fetchedUserId, { maxAge: 60 * 60 });
		} catch {
			// Error fetching user ID
		}

		try {
			const companyUserResponse = await axios.get(
				`/v1/user/isCompanyUser/${username}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			if (companyUserResponse.data === true) {
				setCookie("isCompanyUser", "true", {
					maxAge: 60 * 60,
				});
				setIsCompanyUser(true);
			}
		} catch {
			// Error fetching company user data
		}
	};

	const logout = () => {
		deleteCookie("authToken");
		deleteCookie("username");
		deleteCookie("userId");
		deleteCookie("isCompanyUser");
		setAuthToken(null);
		setIsCompanyUser(false);
	};

	useEffect(() => {
		const token = getCookie("authToken");
		const isCompanyUserCookie = getCookie("isCompanyUser");
		if (token) {
			setAuthToken(token as string);
		}
		if (isCompanyUserCookie) {
			setIsCompanyUser(true);
		}
		setIsLoading(false);
	}, []);

	return (
		<AuthContext.Provider
			value={{ authToken, login, logout, isLoading, isCompanyUser }}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = (): AuthContextType | null => useContext(AuthContext);
