<script lang="ts">
	import SiteNav from '#lib/components/SiteNav.svelte';
	import { openRcsContent } from '#lib/openrcs-content.js';
</script>

<svelte:head>
	<title>{openRcsContent.title}</title>
	<meta name="description" content={openRcsContent.summary} />
</svelte:head>

<h1>{openRcsContent.title}</h1>
<SiteNav />
<hr />

<p>{openRcsContent.intro}</p>
<!-- The content file supplies an external GitHub URL, not a local route. -->
<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
<p><a href={openRcsContent.primaryLink.href}>{openRcsContent.primaryLink.label}</a></p>

<h2>{openRcsContent.simulation.title}</h2>
{#each openRcsContent.simulation.intro as paragraph (paragraph)}
	<p>{paragraph}</p>
{/each}
{#each openRcsContent.simulation.details as detail (detail)}
	<p>{detail}</p>
{/each}

<h2>Features</h2>
{#each openRcsContent.features as feature (feature)}
	<p>{feature}</p>
{/each}

<hr />
<p><small>Updated 2026</small></p>
