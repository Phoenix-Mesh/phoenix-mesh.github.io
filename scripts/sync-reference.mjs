// Copies the documents that live in the code repositories into the site.
//
//   node scripts/sync-reference.mjs
//
// The protocol specifications and changelogs are maintained next to the code
// they describe. This script fetches them (a shallow clone of each repository
// into .sources/, refreshed on every run), adds Starlight front matter and a
// note naming the source, and rewrites relative links: to the page on this
// site when the target is synced too, otherwise to the file on GitHub.
//
// The generated pages are listed in .gitignore. Set PHOENIX_SOURCES_OFFLINE=1
// to reuse .sources/ without fetching.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cache = join(root, '.sources');
const docs = join(root, 'src/content/docs');
const org = 'Phoenix-Mesh';
const offline = process.env.PHOENIX_SOURCES_OFFLINE === '1';

const pages = [
	{
		repo: 'phoenix',
		path: 'docs/mqtt-agent-protocol.md',
		slug: 'reference/mqtt-protocol',
		title: 'MQTT/TLS node-agent protocol',
		description: 'Version 1 of the protocol between Phoenix Core and node agents over an MQTT broker.',
	},
	{
		repo: 'phoenix',
		path: 'docs/http-pull-protocol.md',
		slug: 'reference/http-pull-protocol',
		title: 'HTTP pull protocol',
		description: 'How agents behind NAT register, send heartbeats, poll Phoenix Core for work and report results over HTTP.',
	},
	{
		repo: 'phoenix',
		path: 'docs/linux-agent-protocol.md',
		slug: 'reference/http-push-protocol',
		title: 'HTTP push protocol',
		description: 'How Phoenix Core pushes tasks to directly reachable agents over HTTP.',
	},
	{
		repo: 'phoenix',
		path: 'docs/event-log.md',
		slug: 'reference/event-log',
		title: 'Event log format',
		description: 'Version 1 of the JSON Lines event log Phoenix Core writes for experiments and analysis.',
	},
	{
		repo: 'phoenix',
		path: 'CHANGELOG.md',
		slug: 'project/changelog/core',
		title: 'Core changelog',
		description: 'Release history of Phoenix Core.',
	},
	{
		repo: 'phoenix-android-agent',
		path: 'CHANGELOG.md',
		slug: 'project/changelog/android-agent',
		title: 'Android agent changelog',
		description: 'Release history of the Phoenix Android agent.',
	},
	{
		repo: 'phoenix-linux-agent',
		path: 'CHANGELOG.md',
		slug: 'project/changelog/linux-agent',
		title: 'Linux agent changelog',
		description: 'Release history of the Phoenix Linux agent.',
	},
];

function git(...args) {
	return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function fetchRepo(repo) {
	const dir = join(cache, repo);
	if (offline) {
		if (!existsSync(dir)) throw new Error(`${dir} is missing; run once without PHOENIX_SOURCES_OFFLINE`);
	} else if (existsSync(join(dir, '.git'))) {
		git('-C', dir, 'fetch', '--quiet', '--depth', '1', 'origin', 'main');
		git('-C', dir, 'reset', '--quiet', '--hard', 'FETCH_HEAD');
	} else {
		mkdirSync(cache, { recursive: true });
		git('clone', '--quiet', '--depth', '1', '--branch', 'main', `https://github.com/${org}/${repo}.git`, dir);
	}
	return { dir, commit: git('-C', dir, 'rev-parse', 'HEAD') };
}

const bySource = new Map(pages.map((page) => [`${page.repo}/${page.path}`, page]));

const site = 'https://phoenix-mesh.github.io';

function rewrite(target, page) {
	// Links to this site become site-relative, so the link checker covers them.
	if (target.startsWith(`${site}/`)) return target.slice(site.length);
	if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return target;
	const [file, hash = ''] = target.split('#');
	const resolved = posix.normalize(posix.join(posix.dirname(page.path), file));
	const synced = bySource.get(`${page.repo}/${resolved}`);
	if (synced) return `/${synced.slug}/${hash ? `#${hash}` : ''}`;
	if (resolved.startsWith('..')) return target;
	const kind = /\.[a-z0-9]+$/i.test(resolved) ? 'blob' : 'tree';
	return `https://github.com/${org}/${page.repo}/${kind}/main/${resolved}${hash ? `#${hash}` : ''}`;
}

function transform(markdown, page, commit) {
	const lines = markdown.replace(/\r\n/g, '\n').split('\n');
	// Starlight renders the title from the front matter.
	if (/^# /.test(lines[0] ?? '')) lines.shift();
	let fenced = false;
	const body = lines
		.map((line) => {
			if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
			if (fenced) return line;
			return line
				.replace(/(\]\()([^)\s]+)(\))/g, (_, open, target, close) => open + rewrite(target, page) + close)
				.replace(/^(\[[^\]]+\]:\s*)(\S+)/, (_, label, target) => label + rewrite(target, page));
		})
		.join('\n')
		.trimStart();
	const source = `https://github.com/${org}/${page.repo}/blob/main/${page.path}`;
	const yaml = (text) => JSON.stringify(text);
	return `---
title: ${yaml(page.title)}
description: ${yaml(page.description)}
editUrl: ${yaml(source.replace('/blob/', '/edit/'))}
lastUpdated: false
---

:::note[Synced from ${page.repo}]
This page is a copy of [\`${page.path}\`](${source}) at commit \`${commit.slice(0, 7)}\`, refreshed every time the site is built. Edit it in that repository.
:::

${body}
`;
}

const commits = new Map();
for (const page of pages) {
	if (!commits.has(page.repo)) commits.set(page.repo, fetchRepo(page.repo));
	const { dir, commit } = commits.get(page.repo);
	const markdown = readFileSync(join(dir, page.path), 'utf8');
	const out = join(docs, `${page.slug}.md`);
	mkdirSync(dirname(out), { recursive: true });
	writeFileSync(out, transform(markdown, page, commit));
	console.log(`sync: ${page.repo}/${page.path} @ ${commit.slice(0, 7)} -> ${page.slug}`);
}
