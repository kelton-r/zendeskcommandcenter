/** @type {import('next').NextConfig} */
const nextConfig = {
	transpilePackages: [
		'@zdcc/orchestrator',
		'@zdcc/adapter-zendesk',
		'@zdcc/adapter-mixpanel-mcp',
		'@zdcc/adapter-openai',
		'@zdcc/adapter-zd-requester-fixer',
		'@zdcc/shared-utils',
		'@zdcc/shared-types'
	]
};

export default nextConfig;
