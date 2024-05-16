export const logoUrls = [
	"https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
	"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
	"https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
	"https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png",
	"https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg",
];

export const jobs = Array.from({ length: 100 }, (_, index) => ({
	id: index + 1,
	title: `Java Developer ${index + 1}`,
	company: `Firma ${index + 1}`,
	location: index % 2 === 0 ? "Warszawa, PL" : "Zdalnie",
	technologies: "Java, Spring Boot, AWS",
	salary: "100 000 PLN - 120 000 PLN",
	logo: logoUrls[Math.floor(Math.random() * logoUrls.length)],
	remote: index % 2 !== 0,
}));
