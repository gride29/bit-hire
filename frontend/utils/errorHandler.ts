import { toast } from "react-toastify";

type ErrorMessages = {
	[key: string]: string;
};

const ERROR_MESSAGES: ErrorMessages = {
	fetchUserData: "Nie udało się pobrać danych użytkownika",
	fetchJobs: "Nie udało się pobrać ofert pracy",
	fetchFavoriteJobs: "Nie udało się pobrać ulubionych ofert",
	fetchSubmissions: "Nie udało się pobrać aplikacji",
	fetchCategories: "Nie udało się pobrać kategorii",
	deleteSubmission: "Nie udało się usunąć aplikacji",
	deleteFavorite: "Nie udało się usunąć z ulubionych",
	deleteJob: "Nie udało się usunąć oferty pracy",
	updateJob: "Nie udało się zaktualizować oferty",
	updateUser: "Nie udało się zaktualizować danych użytkownika",
	updateStatus: "Nie udało się zaktualizować statusu",
	createJob: "Nie udało się opublikować oferty",
	submitApplication: "Nie udało się wysłać aplikacji",
	default: "Wystąpił nieoczekiwany błąd",
};

export function handleError(error: unknown, context: string): void {
	const message = ERROR_MESSAGES[context] || ERROR_MESSAGES.default;
	toast.error(message);
}
