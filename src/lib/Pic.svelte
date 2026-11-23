<script lang="ts">
	import type { Picture } from 'vite-imagetools';

	let {
		pic,
		alt,
		sizes,
		loading = 'lazy',
		fetchpriority = 'auto'
	}: {
		pic?: Picture;
		alt: string;
		sizes: string;
		loading?: 'lazy' | 'eager';
		fetchpriority?: 'high' | 'low' | 'auto';
	} = $props();
</script>

{#if pic}
	<enhanced:img src={pic} {alt} {sizes} {loading} {fetchpriority} draggable="false" decoding="async" />
{/if}
