<script lang="ts">
	import SectionContainer from './style/SectionContainer.svelte';
	import SectionTitle from './style/SectionTitle.svelte';

	const steps = [
		{
			number: '01',
			label: 'Diagnóstico',
			title: 'Conversación de 30 minutos',
			description:
				'Revisamos tu reto comercial y tus fuentes actuales para definir si conviene un estudio puntual, ingeniería de datos o una solución de BI e IA.'
		},
		{
			number: '02',
			label: 'Diseño y ejecución',
			title: 'Alcance acotado y construcción',
			description:
				'Definimos entregables concretos, cronograma y acuerdos de confidencialidad antes de empezar el análisis o la integración técnica.'
		},
		{
			number: '03',
			label: 'Adopción',
			title: 'Entrega lista para tu equipo',
			description:
				'Dejamos los hallazgos ejecutivos o la plataforma operando con tu equipo comercial, documentada y sin dependencias innecesarias.'
		}
	];
</script>

<SectionContainer id="methodology" tone="alt">
	<SectionTitle eyebrow="Cómo trabajamos" title="Cómo arrancamos un proyecto" />

	<ol class="grid gap-10 md:grid-cols-3 md:gap-8">
		{#each steps as step (step.number)}
			<li class="flex flex-col gap-3 border-t border-ink/20 pt-6">
				<div class="flex items-baseline gap-2.5">
					<span class="font-display text-base font-medium text-seance-700 tabular-nums">
						{step.number}
					</span>
					<span class="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
						{step.label}
					</span>
				</div>
				<h3 class="text-lg font-semibold text-ink">{step.title}</h3>
				<p class="text-sm leading-relaxed text-ink-muted sm:text-base">{step.description}</p>
			</li>
		{/each}
	</ol>
</SectionContainer>
