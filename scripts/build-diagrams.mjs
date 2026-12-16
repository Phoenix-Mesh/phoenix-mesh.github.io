// Renders every diagram in diagrams/ to public/figures/<name>-light.svg and -dark.svg.
//
//   npm run diagrams              all diagrams
//   npm run diagrams -- workflow  one diagram
//
// Needs a TeX installation with TikZ and pgfplots (pdflatex) and Poppler (pdftocairo).
// The SVGs are committed, so building the site doesn't need either.
//
// Each diagram is drawn once with the light palette's colour names. The dark version
// uses the same names with other values, and swaps black and white for the theme's
// foreground and background.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'diagrams');
const out = join(root, 'public/figures');

const palettes = {
	light: {
		boxgrey: 'EEEEEE', boxblue: 'E1ECFA', boxorange: 'FDECD6', boxgreen: 'E2F3E4',
		linegrey: '575858', barblue: '3B6FA0', barorange: 'C2410C', bargrey: '9C9C9C',
		fg: '12161C', bg: 'FFFFFF',
	},
	dark: {
		boxgrey: '2A2D33', boxblue: '1C2B40', boxorange: '40220F', boxgreen: '18301F',
		linegrey: '8E959E', barblue: '7FB0E0', barorange: 'F08A5D', bargrey: '7A7F87',
		fg: 'EDEAE4', bg: '12161C',
	},
};

const swap = (tex) =>
	tex.replace(/(?<![A-Za-z])black(?![A-Za-z])/g, 'fg').replace(/(?<![A-Za-z])white(?![A-Za-z])/g, 'bg');

function document(theme, styles, body) {
	const colours = Object.entries(palettes[theme])
		.map(([name, hex]) => `\\definecolor{${name}}{HTML}{${hex}}`)
		.join('\n');
	const tex = `\\documentclass[border=4pt,varwidth=170mm]{standalone}
\\usepackage[T1]{fontenc}
\\usepackage[scaled=0.95]{helvet}
\\renewcommand{\\familydefault}{\\sfdefault}
\\usepackage{amsmath,amssymb,xcolor,tikz,pgfplots}
\\usetikzlibrary{arrows.meta,positioning,shapes.geometric,shapes.multipart,fit,backgrounds,calc,decorations.pathreplacing,shadows}
\\pgfplotsset{compat=1.18}
${colours}
\\newcommand{\\ghissue}[1]{\\##1}
${styles}
\\tikzset{every picture/.append style={color=fg}}
\\pgfplotsset{every axis/.append style={color=fg}}
\\begin{document}\\color{fg}\\centering
${body}
\\end{document}
`;
	return theme === 'dark' ? swap(tex) : tex;
}

const only = process.argv.slice(2);
const styles = readFileSync(join(src, '_styles.tex'), 'utf8');
const names = readdirSync(src)
	.filter((f) => f.endsWith('.tex') && !f.startsWith('_'))
	.map((f) => f.slice(0, -4))
	.filter((n) => only.length === 0 || only.includes(n));
if (names.length === 0) throw new Error(`no diagram named ${only.join(', ')}`);

const work = mkdtempSync(join(tmpdir(), 'phoenix-diagrams-'));
try {
	for (const name of names) {
		const body = readFileSync(join(src, `${name}.tex`), 'utf8');
		for (const theme of Object.keys(palettes)) {
			const job = `${name}-${theme}`;
			writeFileSync(join(work, `${job}.tex`), document(theme, styles, body));
			try {
				execFileSync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', `${job}.tex`], { cwd: work, stdio: 'pipe' });
			} catch (error) {
				const log = readFileSync(join(work, `${job}.log`), 'utf8');
				const message = log.split('\n').filter((l) => l.startsWith('!')).slice(0, 3).join('\n');
				throw new Error(`${job}: pdflatex failed\n${message}`);
			}
			execFileSync('pdftocairo', ['-svg', join(work, `${job}.pdf`), join(out, `${job}.svg`)]);
			console.log(`diagram: ${job}.svg`);
		}
	}
} finally {
	rmSync(work, { recursive: true, force: true });
}
