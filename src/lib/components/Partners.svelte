<script lang="ts">
	import type { Partner } from '#lib/types/collections.ts';

	const partnerFiles = import.meta.glob<Partner>('../data/partners/*.json', { eager: true });
	const partners = Object.entries(partnerFiles);
</script>

<section
	id="partners"
	class="relative scroll-mt-20 border-b border-line bg-surface-alt py-12 sm:py-14"
>
	<div class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 sm:px-8">
		<div class="grid gap-8 lg:grid-cols-12 lg:items-center">
			<div class="flex flex-col gap-2 lg:col-span-6">
				<p class="text-xs font-semibold tracking-[0.12em] text-wasabi-700 uppercase">Experiencia</p>
				<h2
					class="font-display text-2xl leading-snug font-medium tracking-tight text-ink sm:text-[1.75rem]"
				>
					Experiencia en farma y salud veterinaria, aplicable a cualquier operación B2B
				</h2>
			</div>

			<div
				class="flex flex-wrap items-center justify-start gap-x-10 gap-y-6 lg:col-span-6 lg:justify-end"
			>
				{#each partners as [path, partner] (path)}
					<img
						src={partner.logo}
						alt="Logo de {partner.name}"
						loading="lazy"
						decoding="async"
						class="h-auto max-h-12 w-auto max-w-[190px] object-contain opacity-90 transition-opacity duration-300 hover:opacity-100 sm:max-h-14 sm:max-w-[210px]"
					/>
				{/each}
			</div>
		</div>
	</div>
</section>
