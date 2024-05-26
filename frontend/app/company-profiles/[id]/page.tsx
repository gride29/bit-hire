import { companies } from "@/components/company/data";
import {
	Card,
	CardHeader,
	CardBody,
	CardFooter,
	Button,
	Image,
} from "@nextui-org/react";
import { title } from "@/components/primitives";

export default function CompanyProfilePage({ params }: any) {
	const { id } = params;
	const companyId = typeof id === "string" ? parseInt(id) : undefined;
	const company = companies.find((company) => company.id === companyId);

	if (!company) {
		return <div>Loading...</div>;
	}

	return (
		<div className="w-full px-6 pb-20">
			<Card className="w-full p-6 shadow-lg">
				<CardHeader className="flex items-center space-x-4 mb-6">
					<Image
						src={company.logo}
						alt={`${company.name} logo`}
						width={60}
						height={60}
						className="rounded-md"
					/>
					<div>
						<h1 className="text-2xl font-bold">{company.name}</h1>
						<h2 className="text-lg text-gray-600">{company.location}</h2>
					</div>
				</CardHeader>
				<CardBody className="space-y-6">
					<div>
						<h3 className="text-xl font-semibold">Opis firmy</h3>
						<p>{company.description}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Sprzęt</h3>
						<p>{company.hardware.join(", ")}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Technologie</h3>
						<p>{company.technologies.join(", ")}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Projekty</h3>
						<ul className="list-disc list-inside">
							{company.projects.map((project, index) => (
								<li key={index}>{project}</li>
							))}
						</ul>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Benefity</h3>
						<p>{company.benefits.join(", ")}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold mb-3">Zdjęcia</h3>
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
							{company.photos.map((photo, index) => (
								<Image
									isZoomed
									key={index}
									src={photo}
									alt={`Company photo ${index + 1}`}
									className="rounded-md h-72 w-96"
								/>
							))}
						</div>
					</div>
				</CardBody>
				<CardFooter className="flex justify-center mt-6">
					<Button className="mt-4" color="primary">
						Aplikuj teraz
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
