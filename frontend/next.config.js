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
	webpack: (config, { isServer }) => {
		config.resolve.alias["@"] = path.join(__dirname, "src");
		return config;
	},
	output: "standalone",
};

module.exports = nextConfig;
