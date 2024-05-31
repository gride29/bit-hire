"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import CompanyCard from "@/components/company/CompanyCard";

export default function CompanyProfilesPage() {
	const [companies, setCompanies] = useState([]);

	useEffect(() => {
		const fetchCompanies = async () => {
			try {
				const response = await axios.get("/v1/user/getAllCompanyUsers");
				const companyDetailsList = response.data.map((user: any) => ({
					id: user.id,
					...user.companyDetails,
					logo: user.userDetails.profilePicture,
				}));
				setCompanies(companyDetailsList);
			} catch (error) {
				console.error("Error fetching company data:", error);
			}
		};

		fetchCompanies();
	}, []);

	return (
		<div className="p-6">
			<div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
				{companies.map((company: any) => (
					<CompanyCard key={company.id} company={company} />
				))}
			</div>
		</div>
	);
}
