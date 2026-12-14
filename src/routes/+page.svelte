<script lang="ts">
	import { resolve } from '$app/paths';
	import SiteNav from '#lib/components/SiteNav.svelte';
	import { openRcsContent } from '#lib/openrcs-content.js';
</script>

<svelte:head>
	<title>Chris Mangan</title>
	<meta name="description" content="Chris Mangan - Personal Site" />
</svelte:head>

<h1>Chris Mangan</h1>
<p class="muted">Pilot, CS/Math Student, Undergraduate Researcher.</p>
<SiteNav />

<hr />

<h2>About</h2>
<p>
	I am a Computer Science and Mathematics student at Monmouth University. For CS, I am mostly interested in solutions engineering, DevOps, operating systems, and cybersecurity. On the
	math side of things, I am interested in calculus, statistics, and mathematical modeling. I enjoy
	my general coursework, creating technical projects, and conducting research in both the world of
	computer science and mathematics.
</p>
<p>
	I also hold a private pilot license with an instrument rating for single-engine aircraft. I have
	been interested in aviation since I was nine years old.
</p>

<hr />

<h2>Education</h2>
<p>
	<strong>Monmouth University</strong> — B.S. Computer Science and B.S. Mathematics. Expected
	graduation: <time datetime="2027-12"> December 2027 </time>.
</p>
<p>
	<strong>Brookdale Community College</strong> — A.S. Computer Science. Graduated
	<time datetime="2025-05"> May 2025 </time>.
</p>

<hr />

<h2>Research</h2>
<p>
	<strong>Modeling Misinformation By Simulating Opinion Dynamics in Social Deduction Games</strong>
	- Received grant funding to present at ICUNJ <time datetime="2027">2027</time> Research Symposium.
</p>
<p>
	<strong>Modeling Social Deduction Games Through Opinion Dynamics</strong> — A mathematical study
	of trust, misinformation, and opinion formation in social deduction games.
	<time datetime="2026">2026</time>.
</p>
<p>
	Presented at the Monmouth University Summer <time datetime="2026">2026</time>
	Research Symposium and received grant funding to present at ICUNJ
	<time datetime="2027">2027</time> Research Symposium (see
	<i>"Modeling Misinformation By Simulating Opinion Dynamics in Social Deduction Games"</i>).
</p>
<p>
	<strong>
		Battle of the Anti-Cheats: Examining Digital Forensics Patterns in Kernel-Level Video Game
		Anti-Cheats
	</strong>
	— Co-authored a research paper on Riot Vanguard, FACEIT, and BattlEye, examining memory acquisition and
	forensic visibility with WinPmem, Velociraptor, and Volatility 3. Submitted to IEEE ISDFS 2027. The paper is currently in the peer-review process.
	<time datetime="2026">2026</time>.
</p>

<hr />

<h2>Projects</h2>
<p id="openrcs-project">
	<strong><a href={resolve('openrcs')}>{openRcsContent.title}</a></strong> —
	{openRcsContent.summary}. <time datetime="2026">2026</time>
</p>
<p>
	<strong>PGx Result Wallet and Medication Checker</strong> — Co-developed a React and TypeScript
	pharmacogenomics prototype with 26 evidence-linked rules covering six genes and seven medications,
	using fictional patient data.
	<time datetime="2026">2026</time>.
</p>
<p>
	<strong><a href="https://github.com/chrisjm66/ezlog">ezlog</a></strong> — Built a flight logbook
	with React, Express, TypeScript, MySQL, and Docker.
	<time datetime="2025">2025</time>.
</p>

<hr />

<h2>Experience</h2>
<p>
	<strong>ClassKills — Software Engineering Intern</strong>.
	<time datetime="2025-11">November 2025</time>–present.
</p>
<p>
	<strong>Monmouth University — Math Tutor</strong>.
	<time datetime="2025-10">October 2025</time>–present.
</p>

<hr />

<h2>Certifications</h2>
<p>
	<strong>Certified in Cybersecurity (CC)</strong> — ISC2. <time datetime="2026">2026</time>.
</p>
<p>
	<strong>Private Pilot, ASEL/IR</strong> — Federal Aviation Administration.
	<time datetime="2023">2023, 2025 (IR)</time>.
</p>

<hr />

<p><small>Updated 2026</small></p>
