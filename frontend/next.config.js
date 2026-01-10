/** @type {import('next').NextConfig} */
const nextConfig = {
	async rewrites() {
		const backendUrl = process.env.BACKEND_URL || "http://localhost:8080";
		return [
			{
				source: "/v1/:path*",
				destination: `${backendUrl}/v1/:path*`,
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
