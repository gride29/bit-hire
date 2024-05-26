import AuthUserForm from "@/components/auth/AuthUserForm";
import { title } from "@/components/primitives";

export default function CompanyLoginPage() {
	return (
		<div>
			<AuthUserForm isCompany />
		</div>
	);
}
