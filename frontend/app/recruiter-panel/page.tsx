"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CompanyPanel from "@/components/company/CompanyPanel";
import { title } from "@/components/primitives";
import { getCookie } from "cookies-next";

export default function RecruiterPanel() {
	const [mounted, setMounted] = useState(false);
	const router = useRouter();
	const token = getCookie("authToken");
	const isCompanyUser = getCookie("isCompanyUser") === "true";

	useEffect(() => {
		setMounted(true);
		if (!token) {
			router.push("/login");
			return;
		}

		if (!isCompanyUser) {
			alert(
				"Nie masz uprawnień do przeglądania panelu rekrutera. Ta sekcja jest dostępna tylko dla użytkowników firmowych."
			);
			router.push("/");
		}
	}, [token, isCompanyUser, router]);

	if (!token || !isCompanyUser) {
		return null;
	}

	return mounted ? (
		<div>
			<CompanyPanel />
		</div>
	) : null;
}
