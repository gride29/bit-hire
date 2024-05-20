export const logoUrls = [
	"https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
	"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
	"https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
	"https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png",
	"https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg",
];

export const companyPhotoUrls = [
	"https://media.istockphoto.com/id/1408255024/photo/developers-discussing-programming-code.jpg?s=612x612&w=0&k=20&c=W8HQvPEwDMzk5Vw9bA0EoJIhG-ETDiW0wed4GB8lReA=",
	"https://www.it.integro.pl/wp-content/uploads/2022/09/Microsoft-dynamics-365-Business-Central-nowosci-2022.jpg",
	"https://www.waterman.com.au/wp-content/uploads/2022/08/Waterman-Caribbean-Park-Private-Offices.webp",
	"https://static01.nyt.com/images/2019/01/16/business/16biophilia-01/merlin_149181549_5f34fe8d-8ef6-477b-aea2-fae9f5a769d5-superJumbo.jpg",
	"https://static01.nyt.com/images/2019/01/16/business/16biophilia-02/merlin_148399362_44159a55-8716-4e43-83bf-c99682850e4d-superJumbo.jpg?quality=75&auto=webp",
	"https://www.ojb.com/wp-content/uploads/2019/01/ojb-609-main-at-texas-05.jpg",
];

export const companies = Array.from({ length: 10 }, (_, index) => ({
	id: index + 1,
	name: `Firma ${index + 1}`,
	description: `To jest opis Firmy ${index + 1}.`,
	location: `Miasto ${index + 1}`,
	hardware: ["Laptop", "Monitor", "Klawiatura", "Mysz"],
	technologies: ["Java", "Spring Boot", "AWS", "React", "Node.js"],
	projects: [
		"Projekt A - Rozwój aplikacji internetowej dla e-commerce.",
		"Projekt B - Wdrożenie infrastruktury chmurowej.",
		"Projekt C - Tworzenie aplikacji mobilnej dla bankowości.",
	],
	benefits: [
		"Ubezpieczenie zdrowotne",
		"Elastyczne godziny pracy",
		"Praca zdalna",
		"Karnet na siłownię",
	],
	logo: logoUrls[index % logoUrls.length],
	photos: companyPhotoUrls,
}));
