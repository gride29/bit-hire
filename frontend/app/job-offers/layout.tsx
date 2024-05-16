export default function JobOffersLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<section>
			<div>{children}</div>
		</section>
	);
}
