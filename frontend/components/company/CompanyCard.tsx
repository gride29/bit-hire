import { Card, CardHeader, CardBody, Image } from "@nextui-org/react";
import NextLink from "next/link";
import { Company } from "@/types";

interface CompanyCardProps {
	company: Company;
}

const CompanyCard = ({ company }: CompanyCardProps) => {
	return (
		<NextLink href={`/company-profiles/${company.id}`} legacyBehavior>
			<a className="block">
				<Card className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
					<CardHeader className="flex items-center space-x-4 mb-2">
						<Image
							src={company.logo}
							alt={`${company.companyName} logo`}
							width={48}
							height={48}
							className="rounded-md"
						/>
						<div className="flex items-center space-x-4">
							<h1 className="text-2xl font-bold">{company.companyName}</h1>
							<h2 className="text-lg mt-0.5">{company.location}</h2>
						</div>
					</CardHeader>
					<CardBody>
						<p className="text-md mb-4">{company.description}</p>
						<p className="text-sm ">
							<strong>Technologie:</strong> {company?.technologies?.join(", ")}
						</p>
					</CardBody>
				</Card>
			</a>
		</NextLink>
	);
};

export default CompanyCard;
