export default function SubmissionPageLayout({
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
