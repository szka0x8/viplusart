<script lang="ts">
	import '@fontsource-variable/playfair-display';
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/700.css';
	import favicon from '#lib/assets/favicon.svg';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { site } from '#lib/data.ts';
	import Particles from '#lib/Particles.svelte';
	import { look, colorKeys } from '#lib/look.ts';
	import { fontById, bodyFontById } from '#lib/fonts.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onNavigate((nav) => {
		if (!look.pageFade || !document.startViewTransition) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((done) => {
			document.startViewTransition(async () => {
				done();
				await nav.complete;
			});
		});
	});

	const flex = { left: 'flex-start', center: 'center', right: 'flex-end' } as const;
	const mi = { left: ['0', 'auto'], center: ['auto', 'auto'], right: ['auto', '0'] } as const;

	function vars() {
		const v: Record<string, string> = {};
		for (const k of colorKeys) v[k] = look[k];
		for (const [k, g] of Object.entries(look.grads)) {
			if (!g.on) continue;
			const c = (x: string) => (k === 'paper' ? `color-mix(in srgb, ${x} var(--card-alpha), transparent)` : x);
			const stops = `${c(look[k as keyof typeof look] as string)}, ${c(g.c2)}`;
			v[`${k}2`] = g.c2;
			v[`${k}-img`] = g.radial ? `radial-gradient(circle, ${stops})` : `linear-gradient(${g.angle}deg, ${stops})`;
		}
		const f = fontById(look.font);
		v['display'] = f.family;
		v['display-weight'] = String(f.weight);
		v['display-stretch'] = f.stretch;
		v['display-spacing'] = f.spacing;
		if (f.adjust) v['display-adjust'] = String(f.adjust);
		const b = bodyFontById(look.bodyFont);
		v['body'] = b.family;
		if (b.adjust) v['body-adjust'] = String(b.adjust);
		v['title-scale'] = String(look.titleScale);
		v['text-scale'] = String(look.textScale);
		v['radius'] = `${look.radius}px`;
		v['card-alpha'] = `${look.cardAlpha}%`;
		v['card-blur'] = `${look.cardBlur}px`;
		v['btn-bw'] = `${look.btnBorder}px`;
		v['card-pos'] = flex[look.cardPos];
		for (const part of ['title', 'info', 'buttons', 'terms', 'lists', 'socials'] as const) {
			const own = look.alignParts[part] ?? 'auto';
			const a = own !== 'auto' ? own : look.align;
			if (a === 'auto') continue;
			v[`a-${part}`] = a;
			v[`af-${part}`] = flex[a];
			v[`ml-${part}`] = mi[a][0];
			v[`mr-${part}`] = mi[a][1];
		}
		return Object.entries(v)
			.map(([k, x]) => `--${k}: ${x};`)
			.join(' ');
	}

	const classes = [
		...(['ink', 'mute', 'line', 'btntext'] as const).filter((k) => look.grads[k].on).map((k) => `g-${k}`),
		look.bw && 'bw',
		look.reveal && 'fx-reveal',
		look.lift && 'fx-lift'
	].filter(Boolean);

	const pages: Record<string, string> = { '/gallery': 'gallery', '/commissions': 'commissions' };
	let title = $derived(pages[page.route.id ?? ''] ? `${pages[page.route.id ?? '']} · ${site.name}` : site.name);
	let url = $derived(site.url + (page.route.id === '/' ? '/' : (page.route.id ?? '')));

	const tag = (name: string, body: string) => `<${name}>${body}</${name}>`;
	const headCss = tag('style', `html:root { ${vars()} }`);
	const headJs = classes.length
		? tag('script', `document.documentElement.classList.add(${classes.map((c) => `'${c}'`).join(', ')})`)
		: '';
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="description" content={site.description} />
	<meta name="theme-color" content={look.page} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={site.description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content="{site.url}/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="{site.name}: {site.description}" />
	<meta name="twitter:card" content="summary_large_image" />
	{@html headCss}
	{@html headJs}
</svelte:head>

{@render children()}

{#if look.particles !== 'none'}
	<Particles
		kind={look.particles}
		color={look.pcolor}
		color2={look.grads.pcolor.on ? look.grads.pcolor.c2 : look.pcolor}
	/>
{/if}

<style>
	:global(:root) {
		--paper2: var(--paper);
		--page2: var(--page);
		--ink2: var(--ink);
		--mute2: var(--mute);
		--line2: var(--line);
		--name2: var(--name);
		--btn2: var(--btn);
		--btntext2: var(--btntext);
		--btnborder2: var(--btnborder);
		--fx2: var(--fx);
		--paper-img: linear-gradient(
			color-mix(in srgb, var(--paper) var(--card-alpha), transparent),
			color-mix(in srgb, var(--paper) var(--card-alpha), transparent)
		);
		--page-img: linear-gradient(var(--page), var(--page));
		--ink-img: linear-gradient(var(--ink), var(--ink));
		--mute-img: linear-gradient(var(--mute), var(--mute));
		--line-img: linear-gradient(var(--line), var(--line));
		--name-img: linear-gradient(var(--name), var(--name));
		--btn-img: linear-gradient(var(--btn), var(--btn));
		--btntext-img: linear-gradient(var(--btntext), var(--btntext));
		--btnborder-img: linear-gradient(var(--btnborder), var(--btnborder));
		--pad: clamp(16px, 4vw, 48px);
	}

	:global(*) {
		box-sizing: border-box;
		margin: 0;
	}

	:global(body) {
		background: var(--page-img);
		color: var(--ink);
		font-family: var(--body, 'Nunito Variable'), system-ui, sans-serif;
		font-size-adjust: var(--body-adjust, none);
		font-size: calc(15px * var(--text-scale, 1));
		line-height: 1.45;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}

	:global(a) {
		color: inherit;
	}

	:global(img) {
		max-width: 100%;
		height: auto;
		display: block;
	}

	:global(h1) {
		font-family: var(--display, 'Nunito Variable'), system-ui, sans-serif;
		font-size-adjust: var(--display-adjust, none);
		font-weight: var(--display-weight, 800);
		font-stretch: var(--display-stretch, normal);
		letter-spacing: var(--display-spacing, -0.01em);
	}

	:global(html.js img) {
		opacity: 0;
		transition: opacity 0.5s ease;
	}

	:global(html.js img.in) {
		opacity: 1;
	}

	:global(html.js img.now) {
		transition: none;
	}

	:global(::selection) {
		background: var(--ink);
		color: var(--paper);
	}

	:global(html.g-ink main :where(p, li, h2, h3, dt, dd, a:not(.btn, .pill, .back))) {
		background: var(--ink-img);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent !important;
	}

	:global(html:is(.g-ink, .g-mute) main :is(.status, .mail span, figcaption, .payment)) {
		background: var(--mute-img);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent !important;
	}

	:global(html.g-line hr.sep) {
		border-image: var(--line-img) 1;
	}

	:global(:is(.btn, .pill, .back)) {
		border: var(--btn-bw, 1px) solid transparent;
		background:
			var(--btn-img) padding-box,
			var(--btnborder-img) border-box;
		color: var(--btntext);
		box-shadow: 0 4px 14px rgb(0 0 0 / 0.07);
		transition: filter 0.2s;
	}

	:global(:is(.btn, .pill, .back):hover) {
		filter: brightness(0.94);
	}

	:global(html.g-btntext :is(.btn, .pill, .back) > span) {
		background: var(--btntext-img);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	:global(.nm) {
		color: var(--name);
	}

	:global(.nm.grad) {
		background: var(--name-img);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	:global(.nm.fx-glow) {
		filter: drop-shadow(0 0 0.1em color-mix(in srgb, var(--fx) 80%, transparent)) drop-shadow(0 0 0.24em color-mix(in srgb, var(--fx2) 55%, transparent));
	}

	:global(.nm.fx-shimmer) {
		background: linear-gradient(100deg, var(--name) 38%, var(--fx) 47%, var(--fx2) 53%, var(--name) 62%) 0 0 / 250% 100%;
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		animation: fx-shimmer 4s linear infinite;
	}

	:global(.nm.fx-shimmer.grad) {
		background:
			linear-gradient(100deg, transparent 38%, var(--fx) 47%, var(--fx2) 53%, transparent 62%) 0 0 / 250% 100%,
			var(--name-img);
		-webkit-background-clip: text;
		background-clip: text;
		animation: fx-shimmer2 4s linear infinite;
	}

	@keyframes -global-fx-shimmer {
		from {
			background-position: 100% 0;
		}
		to {
			background-position: -150% 0;
		}
	}

	@keyframes -global-fx-shimmer2 {
		from {
			background-position:
				100% 0,
				0 0;
		}
		to {
			background-position:
				-150% 0,
				0 0;
		}
	}

	:global(.nm.fx-type) {
		animation: fx-type 1.6s steps(18) both;
	}

	@keyframes -global-fx-type {
		from {
			clip-path: inset(0 100% 0 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}

	:global(.nm.fx-outline) {
		color: transparent;
		-webkit-text-stroke: max(1px, 0.022em) var(--name);
	}

	:global(.nm.fx-outline.grad) {
		-webkit-text-stroke: max(1px, 0.022em) var(--name);
		background: none;
	}

	:global(html.fx-reveal main figure) {
		animation: fx-reveal linear both;
		animation-timeline: view();
		animation-range: entry 0% entry 45%;
	}

	@keyframes -global-fx-reveal {
		from {
			opacity: 0;
			transform: translateY(28px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	:global(html.fx-lift main figure img) {
		transition: transform 0.25s ease;
	}

	:global(html.fx-lift main figure:hover img) {
		transform: translateY(-4px) scale(1.02);
	}

	@media (prefers-reduced-motion: reduce) {
		:global(.nm[class*='fx-']),
		:global(.nm[class*='fx-']::before),
		:global(.nm[class*='fx-']::after),
		:global(html.fx-reveal main figure) {
			animation: none !important;
		}
	}

	:global(main img) {
		border-radius: calc(var(--radius) * 0.6);
	}

	:global(html.bw main img) {
		filter: grayscale(1) !important;
	}
</style>
