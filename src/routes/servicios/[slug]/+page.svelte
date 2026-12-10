<script lang="ts">
	import { resolve } from '$app/paths';
	import Head from '#lib/components/Head.svelte';
	import Button from '#lib/components/style/Button.svelte';
	import SectionContainer from '#lib/components/style/SectionContainer.svelte';
	import SectionTitle from '#lib/components/style/SectionTitle.svelte';
	import { site } from '#lib/data/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const canonical = $derived(`${site.url}/servicios/${data.service.slug}`);

	const structuredData = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Service',
				'@id': `${canonical}#service`,
				name: data.service.title,
				description: data.service.seoDescription,
				url: canonical,
				serviceType: data.service.shortTitle,
				areaServed: [
					{ '@type': 'Country', name: 'Colombia' },
					{ '@type': 'Place', name: 'América Latina' }
				],
				provider: {
					'@type': 'ProfessionalService',
					'@id': `${site.url}/#organization`,
					name: site.company,
					url: `${site.url}/`
				}
			},
			{
				'@type': 'BreadcrumbList',
				'@id': `${canonical}#breadcrumb`,
				itemListElement: [
					{
						'@type': 'ListItem',
						position: 1,
						name: 'Inicio',
						item: `${site.url}/`
					},
					{
						'@type': 'ListItem',
						position: 2,
						name: 'Servicios',
						item: `${site.url}/#services`
					},
					{
						'@type': 'ListItem',
						position: 3,
						name: data.service.shortTitle,
						item: canonical
					}
				]
			},
			{
				'@type': 'FAQPage',
				'@id': `${canonical}#faq`,
				mainEntity: data.service.faqs.map((item) => ({
					'@type': 'Question',
					name: item.question,
					acceptedAnswer: {
						'@type': 'Answer',
						text: item.answer
					}
				}))
			}
		]
	});
</script>

<Head
	title={data.service.seoTitle}
	description={data.service.seoDescription}
	{canonical}
	customStructuredData={structuredData}
/>

<section class="border-b border-line bg-surface-alt py-14 sm:py-20">
	<div class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-8">
		<nav
			aria-label="Ruta de navegación"
			class="flex flex-wrap items-center gap-2 text-xs text-ink-muted"
		>
			<a href={resolve('/')} class="transition-colors hover:text-ink">Inicio</a>
			<span aria-hidden="true">/</span>
			<a href="{resolve('/')}#services" class="transition-colors hover:text-ink">Servicios</a>
			<span aria-hidden="true">/</span>
			<span class="font-medium text-ink">{data.service.shortTitle}</span>
		</nav>

		<div class="flex max-w-3xl flex-col gap-5">
			<p class="text-xs font-semibold tracking-[0.12em] text-wasabi-700 uppercase">
				{data.service.eyebrow}
			</p>
			<h1
				class="font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl"
			>
				{data.service.headline}
			</h1>
			<p class="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
				{data.service.intro}
			</p>
			<div class="flex flex-wrap items-center gap-4 pt-2">
				<Button href={site.social.scheduling} external variant="primary" size="lg">
					Agendar diagnóstico gratuito
				</Button>
				<Button href={site.social.whatsapp} external variant="outline" size="lg">
					Escribir por WhatsApp
				</Button>
			</div>
		</div>
	</div>
</section>

<SectionContainer id="alcance">
	<div class="grid gap-12 lg:grid-cols-12">
		<div class="flex flex-col gap-5 lg:col-span-6">
			<p class="text-xs font-semibold tracking-[0.12em] text-wasabi-700 uppercase">
				Qué problemas resolvemos
			</p>
			<ul class="flex flex-col divide-y divide-line border-y border-line">
				{#each data.service.problems as problem (problem)}
					<li class="py-5 text-sm leading-relaxed text-ink sm:text-base">{problem}</li>
				{/each}
			</ul>
		</div>

		<div class="flex flex-col gap-5 lg:col-span-6">
			<p class="text-xs font-semibold tracking-[0.12em] text-wasabi-700 uppercase">
				Qué entregamos
			</p>
			<ul class="flex flex-col divide-y divide-line border-y border-line">
				{#each data.service.deliverables as deliverable (deliverable)}
					<li class="py-5 text-sm leading-relaxed text-ink sm:text-base">{deliverable}</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="border-l-2 border-seance-700 pl-5">
		<p class="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">Ideal para</p>
		<p class="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink sm:text-base">
			{data.service.idealFor}
		</p>
	</div>

	<div class="border-t border-line pt-10">
		<p class="text-xs font-semibold tracking-[0.12em] text-wasabi-700 uppercase">
			Ejemplo típico de aplicación
		</p>
		<dl class="mt-6 grid gap-8 md:grid-cols-3">
			<div class="flex flex-col gap-2">
				<dt class="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
					Situación inicial
				</dt>
				<dd class="text-sm leading-relaxed text-ink sm:text-base">
					{data.service.example.context}
				</dd>
			</div>
			<div class="flex flex-col gap-2">
				<dt class="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
					Qué construimos
				</dt>
				<dd class="text-sm leading-relaxed text-ink sm:text-base">
					{data.service.example.solution}
				</dd>
			</div>
			<div class="flex flex-col gap-2">
				<dt class="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
					Resultado operativo
				</dt>
				<dd class="text-sm leading-relaxed text-ink sm:text-base">
					{data.service.example.outcome}
				</dd>
			</div>
		</dl>
	</div>
</SectionContainer>

<SectionContainer id="preguntas" tone="alt">
	<div class="grid gap-12 lg:grid-cols-12 lg:items-start">
		<div class="lg:col-span-4">
			<SectionTitle eyebrow="Preguntas frecuentes" title="Sobre este servicio" />
		</div>

		<div class="divide-y divide-line border-y border-line lg:col-span-8">
			{#each data.service.faqs as item (item.question)}
				<details class="group py-5">
					<summary
						class="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-seance-600 [&::-webkit-details-marker]:hidden"
					>
						<span>{item.question}</span>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							class="h-4 w-4 shrink-0 text-seance-700 transition-transform duration-300 ease-[var(--ease-out-expo)] group-open:rotate-45"
							aria-hidden="true"
						>
							<path d="M12 5v14M5 12h14" />
						</svg>
					</summary>
					<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
						{item.answer}
					</p>
				</details>
			{/each}
		</div>
	</div>
</SectionContainer>

<SectionContainer id="otros-servicios">
	<div class="flex flex-col gap-6">
		<p class="text-xs font-semibold tracking-[0.12em] text-wasabi-700 uppercase">Otros servicios</p>
		<div class="grid gap-8 md:grid-cols-3">
			{#each data.relatedServices as related (related.slug)}
				<a
					href={resolve('/servicios/[slug]', { slug: related.slug })}
					class="group flex flex-col justify-between gap-4 border-t border-line pt-5 transition-colors hover:border-seance-700"
				>
					<div class="flex flex-col gap-2">
						<span class="font-display text-sm font-medium text-seance-700 tabular-nums">
							0{related.order}
						</span>
						<h2
							class="text-lg font-semibold text-ink transition-colors group-hover:text-seance-700"
						>
							{related.title}
						</h2>
						<p class="text-sm leading-relaxed text-ink-muted">
							{related.cardSummary}
						</p>
					</div>
					<span class="text-xs font-semibold tracking-wide text-seance-700">Ver servicio →</span>
				</a>
			{/each}
		</div>
	</div>
</SectionContainer>

<section class="border-t border-white/10 bg-[#141f11] py-16 text-white sm:py-20">
	<div
		class="mx-auto flex w-full max-w-6xl flex-col justify-between gap-8 px-6 sm:px-8 lg:flex-row lg:items-center"
	>
		<div class="flex max-w-xl flex-col gap-2">
			<p class="text-xs font-semibold tracking-[0.12em] text-wasabi-200 uppercase">
				Diagnóstico inicial
			</p>
			<h2 class="font-display text-3xl leading-tight font-medium tracking-tight text-white">
				Revisemos tu caso en 30 minutos sin costo
			</h2>
		</div>
		<div class="flex flex-wrap items-center gap-4">
			<Button href={site.social.scheduling} external variant="light" size="lg">
				Agendar en calendario
			</Button>
			<a
				href="{resolve('/')}#contact"
				class="border-b border-white/50 pb-0.5 text-sm font-medium text-white transition-colors hover:border-white"
			>
				Ir al formulario
			</a>
		</div>
	</div>
</section>
