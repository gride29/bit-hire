export default function CompanyProfilesLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<section className="flex flex-col items-center justify-center gap-4">
			<div>{children}</div>
		</section>
	);
}
