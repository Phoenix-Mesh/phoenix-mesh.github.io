// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
	site: 'https://phoenix-mesh.github.io',
	integrations: [
		starlight({
			title: 'Phoenix',
			description:
				'Documentation for Phoenix, a lightweight IoC-based orchestrator that turns heterogeneous and legacy devices into one edge cluster.',
			logo: { light: './src/assets/brand/mark-for-light.svg', dark: './src/assets/brand/mark-for-dark.svg', alt: 'Phoenix' },
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Phoenix-Mesh' }],
			editLink: { baseUrl: 'https://github.com/Phoenix-Mesh/phoenix-mesh.github.io/edit/main/' },
			lastUpdated: true,
			customCss: [
				'@fontsource-variable/inter',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/phoenix.css',
			],
			head: [
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://phoenix-mesh.github.io/brand/avatar-dark.png' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#12161c' } },
			],
			plugins: [starlightLinksValidator({ errorOnLocalLinks: true })],
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'What is Phoenix?', slug: 'start/overview' },
						{ label: 'See it running', slug: 'start/see-it-running' },
						{ label: 'Quickstart (one machine)', slug: 'start/quickstart' },
						{ label: 'Full MQTT/TLS lab', slug: 'start/lab-setup' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Run Phoenix Core', slug: 'guides/run-core' },
						{ label: 'Set up the Mosquitto broker', slug: 'guides/broker' },
						{ label: 'Connect an Android device', slug: 'guides/android-agent' },
						{ label: 'Connect a Linux machine', slug: 'guides/linux-agent' },
						{ label: 'My IP address changed', slug: 'guides/ip-change', badge: { text: 'common', variant: 'tip' } },
						{ label: 'Rotate tokens and passwords', slug: 'guides/credentials' },
						{ label: 'Daily start-up checklist', slug: 'guides/daily-checklist' },
					],
				},
				{
					label: 'Troubleshooting',
					items: [
						{ label: 'Debug in layers', slug: 'troubleshooting/layers' },
						{ label: 'Error messages', slug: 'troubleshooting/error-messages' },
						{ label: 'Common problems', slug: 'troubleshooting/common-problems' },
					],
				},
				{
					label: 'Concepts',
					items: [
						{ label: 'Architecture', slug: 'concepts/architecture' },
						{ label: 'Placement', slug: 'concepts/placement' },
						{ label: 'Task lifecycle', slug: 'concepts/task-lifecycle' },
						{ label: 'Node health', slug: 'concepts/node-health' },
						{ label: 'Security model', slug: 'concepts/security' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'Core configuration', slug: 'reference/core-configuration' },
						{ label: 'Linux agent options', slug: 'reference/linux-agent' },
						{ label: 'Android app', slug: 'reference/android-app' },
						{ label: 'Files and paths', slug: 'reference/files-and-paths' },
						{ label: 'HTTP pull protocol', slug: 'reference/http-pull-protocol' },
						{ label: 'HTTP push protocol', slug: 'reference/http-push-protocol' },
						{ label: 'MQTT/TLS protocol', slug: 'reference/mqtt-protocol' },
						{ label: 'Event log format', slug: 'reference/event-log' },
					],
				},
				{
					label: 'Project',
					items: [
						{ label: 'Repositories', slug: 'project/repositories' },
						{ label: 'Roadmap', slug: 'project/roadmap' },
						{ label: 'Contributing', slug: 'project/contributing' },
						{
							label: 'Changelogs',
							items: [
								{ label: 'Core', slug: 'project/changelog/core' },
								{ label: 'Android agent', slug: 'project/changelog/android-agent' },
								{ label: 'Linux agent', slug: 'project/changelog/linux-agent' },
							],
						},
					],
				},
			],
		}),
	],
});
