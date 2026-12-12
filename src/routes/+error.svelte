<script lang="ts">
	import { resolve } from '$app/paths';
	import SiteNav from '#lib/components/SiteNav.svelte';
</script>

<svelte:head>
	<title>Page not found · Chris Mangan</title>
</svelte:head>

<h1>This page isn’t here.</h1>
<SiteNav />
<hr />
<p>404 · Wrong track</p>
<p>The route you requested doesn’t lead anywhere. Let’s get you back on track.</p>
<p><a href={resolve('/')}>Return home</a></p>
