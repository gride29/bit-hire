// pages/company-profiles/index.jsx
import { companies } from "@/components/company/data";
import CompanyCard from "@/components/company/CompanyCard";

export default function CompanyProfilesPage() {
	return (
		<div className="p-6">
			<div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
				{companies.map((company) => (
					<CompanyCard key={company.id} company={company} />
				))}
			</div>
		</div>
	);
}
