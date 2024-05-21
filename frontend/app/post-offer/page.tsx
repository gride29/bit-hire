import JobPostOfferForm from "@/components/job/JobPostOfferForm";
import { title } from "@/components/primitives";

export default function PostOfferPage() {
	return (
		<div className="px-6 space-y-10">
			<h1 className={title()}>Opublikuj ofertę pracy</h1>
			<JobPostOfferForm />
		</div>
	);
}
