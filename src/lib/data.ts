import type { Picture } from 'vite-imagetools';
import { siTelegram, siX, siInstagram, siTiktok, siPinterest } from 'simple-icons';

const files = import.meta.glob<Picture>('./art/*.{jpg,jpeg,png,webp}', {
	eager: true,
	query: { enhanced: true, w: '2400;1600;1000;600' },
	import: 'default'
});

const avatar = Object.values(
	import.meta.glob<Picture>('./assets/avatar.{jpg,jpeg,png,webp}', {
		eager: true,
		query: { enhanced: true, w: '800;400' },
		import: 'default'
	})
)[0];

export const art: Record<string, Picture> = Object.fromEntries(
	Object.entries(files).map(([path, pic]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), pic])
);

export type GalleryItem = { pic?: Picture; title: string };

const titles: Record<string, string> = {
	'1': '',
	'2': '',
	'3': '',
	'4': '',
	'5': '',
	'6': '',
	'7': '',
	'8': '',
	'9': '',
	'10': '',
	'11': '',
	'12': ''
};

const order = ['6', '3', '12', '4', '2', '10', '7', '8', '9', '5', '11', '1'];
const rank = (f: string) => (order.includes(f) ? order.indexOf(f) : order.length);

export const gallery: GalleryItem[] = Object.keys(art)
	.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, undefined, { numeric: true }))
	.map((file) => ({
		pic: art[file],
		title: titles[file] ?? ''
	}));

export const site = {
	name: 'Vi plus art',
	url: 'https://szka0x8.github.io/viplusart',
	description: 'illustrator · art gallery & commissions',
	tags: ['she/her', 'illustrator'],
	avatar,
	email: 'viplus017@gmail.com',
	socials: [
		{ name: 'Telegram', url: 'https://t.me/Viplus_Art', icon: siTelegram },
		{ name: 'X', url: 'https://x.com/viplusart', icon: siX },
		{ name: 'Instagram', url: 'https://instagram.com/', icon: siInstagram },
		{ name: 'TikTok', url: 'https://www.tiktok.com/@vi_plus', icon: siTiktok },
		{ name: 'Pinterest', url: 'https://pinterest.com/', icon: siPinterest }
	]
};

export const commissions = {
	open: true,
	currency: '$',
	tiers: [
		{ section: 'art', name: 'tier one', price: '??', img: '1' },
		{ section: 'art', name: 'tier two', price: '??', img: '2' },
		{ section: 'sketches', name: 'sketch one', price: '??', img: '3' },
		{ section: 'sketches', name: 'sketch two', price: '??', img: '4' }
	],
	payment: 'payment details in dms',
	terms: ['term one', 'term two', 'term three', 'term four'],
	will: ['thing one', 'thing two', 'thing three'],
	wont: ['thing one', 'thing two'],
	note: 'to order, message me with your idea and references'
};
