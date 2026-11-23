import { site, commissions, gallery } from './data.ts';

type Grad = { on: boolean; c2: string; angle: number; radial?: boolean };
type Align = 'auto' | 'left' | 'center' | 'right';

export const look = {
	paper: '#ffffff',
	page: '#f6a9b1',
	ink: '#ffffff',
	mute: '#6b001b',
	line: '#ffffff',
	name: '#ffffff',
	btn: '#ffffff',
	btntext: '#6b001b',
	btnborder: '#ffffff',
	icon: '#ffffff',
	fx: '#b98cff',
	pcolor: '#cdadff',
	cardAlpha: 22,
	cardBlur: 12,
	btnBorder: 4,
	font: 'playfair',
	bodyFont: 'cormorant',
	titleScale: 1.55,
	textScale: 1.5,
	radius: 24,
	align: 'auto' as Align,
	cardPos: 'center' as 'left' | 'center' | 'right',
	alignParts: {} as Partial<Record<'title' | 'info' | 'buttons' | 'terms' | 'lists' | 'socials', Align>>,
	avatarSide: 'left' as 'left' | 'right',
	avatarShape: 'round' as 'square' | 'round' | 'arch',
	showTags: true,
	showStatus: true,
	galLayout: 'grid' as 'grid' | 'asis' | 'big',
	galCols: 2 as 2 | 3 | 4,
	galGap: 'normal' as 'tight' | 'normal' | 'wide',
	galHero: true,
	galTitles: false,
	commShape: 'portrait' as 'portrait' | 'square' | 'original',
	commCols: 2 as 1 | 2 | 3,
	commJump: true,
	bw: false,
	nameFx: 'none' as 'none' | 'glow' | 'shimmer' | 'type' | 'outline' | 'sparkle',
	reveal: false,
	lift: false,
	pageFade: true,
	particles: 'petals' as 'none' | 'dust' | 'stars' | 'petals',
	grads: {
		paper: { on: false, c2: '#d9d2c5', angle: 135 },
		page: { on: true, c2: '#f6bcd2', angle: 180 },
		ink: { on: false, c2: '#6a3df0', angle: 90 },
		mute: { on: false, c2: '#b98cff', angle: 90 },
		line: { on: false, c2: '#b98cff', angle: 90 },
		name: { on: false, c2: '#b98cff', angle: 90 },
		btn: { on: false, c2: '#e9d9f5', angle: 90 },
		btntext: { on: false, c2: '#6a3df0', angle: 90 },
		btnborder: { on: false, c2: '#b98cff', angle: 90 },
		fx: { on: false, c2: '#ff9ad5', angle: 90 },
		pcolor: { on: true, c2: '#ff9ad5', angle: 90 }
	} as Record<string, Grad>
};

export type Look = typeof look;

export const colorKeys = ['paper', 'page', 'ink', 'mute', 'line', 'name', 'btn', 'btntext', 'btnborder', 'icon', 'fx', 'pcolor'] as const;

type Tier = (typeof commissions.tiers)[number] & { i: number; price: string };

const tiers: Tier[] = commissions.tiers.map((t, i) => ({ ...t, i, price: String(t.price) }));

const sections: { title: string; tiers: Tier[] }[] = [];
for (const t of tiers) {
	let sec = sections.find((s) => s.title === t.section);
	if (!sec) sections.push((sec = { title: t.section, tiers: [] }));
	sec.tiers.push(t);
}

export const view = {
	o: look,
	name: site.name,
	tags: site.tags,
	note: commissions.note,
	payment: commissions.payment,
	terms: commissions.terms,
	will: commissions.will,
	wont: commissions.wont,
	tiers,
	sections
};

export const workItems = () => gallery;
