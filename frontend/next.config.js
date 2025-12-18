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
	eslint: {
		ignoreDuringBuilds: true,
	},
	typescript: {
		ignoreBuildErrors: true,
	},
	output: "standalone",
};

module.exports = nextConfig;
