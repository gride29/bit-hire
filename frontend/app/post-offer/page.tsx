"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import JobPostOfferForm from "@/components/job/JobPostOfferForm";
import { title } from "@/components/primitives";
import { getCookie } from "cookies-next";

export default function PostOfferPage() {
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
				"Nie masz uprawnień do publikowania ofert pracy. Ta sekcja jest dostępna tylko dla użytkowników firmowych."
			);
			router.push("/");
		}
	}, [token, isCompanyUser, router]);

	if (!token || !isCompanyUser) {
		return null;
	}

	return mounted ? (
		<div className="px-6 space-y-10">
			<h1 className={title()}>Opublikuj ofertę pracy</h1>
			<JobPostOfferForm />
		</div>
	) : null;
}
