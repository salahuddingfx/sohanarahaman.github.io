/** @type {import('next').NextConfig} */
const nextConfig = {
	output: "export",
	basePath: process.env.NODE_ENV === "production" ? "/sohanarahaman.github.io" : "",
	images: { unoptimized: true },
	trailingSlash: true,
};
export default nextConfig;