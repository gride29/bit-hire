"use client";

import React, { createContext, useState, useContext, useEffect } from "react";
import { setCookie, getCookie, deleteCookie } from "cookies-next";
import axios from "axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }: any) => {
	const [authToken, setAuthToken] = useState(null);
	const [isCompanyUser, setIsCompanyUser] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	const login = async (token: any, username: any) => {
		setCookie("authToken", token, { maxAge: 60 * 60 }); // 1 hour
		setCookie("username", username, { maxAge: 60 * 60 }); // 1 hour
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
			setCookie("userId", fetchedUserId, { maxAge: 60 * 60 }); // 1 hour
		} catch (error) {
			console.error("Error fetching user ID:", error);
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
		} catch (error) {
			console.error("Error fetching company user data", error);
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
		const isCompanyUser = getCookie("isCompanyUser");
		if (token) {
			setAuthToken(token as any);
		}
		if (isCompanyUser) {
			setIsCompanyUser(true);
		}
		setIsLoading(false);
	}, []);

	return (
		<AuthContext.Provider
			value={{ authToken, login, logout, isLoading, isCompanyUser } as any}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => useContext(AuthContext);
