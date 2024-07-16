const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
	async rewrites() {
		return [
			{
				source: "/v1/:path*",
				destination: "http://localhost:8080/v1/:path*", // Proxy to Backend
			},
		];
	},
	webpack: (config) => {
		config.resolve.alias["@"] = path.resolve(__dirname);
		return config;
	},
	output: "standalone",
};

module.exports = nextConfig;
