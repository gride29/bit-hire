"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCookie } from "cookies-next";
import UserProfile from "@/components/profile/UserProfile";

export default function ProfilePage() {
	const [mounted, setMounted] = useState(false);
	const router = useRouter();
	const token = getCookie("authToken");

	useEffect(() => {
		setMounted(true);
		if (!token) {
			router.push("/login");
		}
	}, [token, router]);

	if (!token) {
		return null;
	}

	return mounted ? (
		<div>
			<UserProfile />
		</div>
	) : null;
}
