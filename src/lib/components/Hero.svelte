<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import Button from './style/Button.svelte';
</script>

<section
	id="top"
	class="relative isolate flex min-h-[84vh] items-end overflow-hidden bg-[#101a0d] sm:items-center sm:bg-[#1e2d18]"
>
	<img
		src="/img/main/hero-extended.webp"
		alt="Colibrí en vuelo frente a flores violetas"
		width="1376"
		height="768"
		fetchpriority="high"
		decoding="async"
		class="hero-bg absolute inset-x-0 top-0 -z-20 h-[56%] w-full object-cover sm:inset-0 sm:h-full"
	/>
	<div
		class="absolute inset-0 -z-10 bg-gradient-to-t from-[#101a0d] from-42% via-[#101a0d]/80 via-58% to-transparent sm:bg-gradient-to-r sm:from-[#101a0d]/82 sm:from-0% sm:via-[#101a0d]/45 sm:via-50% sm:to-transparent"
		aria-hidden="true"
	></div>

	<div class="mx-auto w-full max-w-6xl px-6 pt-64 pb-14 sm:px-8 sm:py-24 lg:py-28">
		<div class="flex max-w-md flex-col gap-5 text-white lg:max-w-[480px]">
			<p class="text-xs font-semibold tracking-[0.12em] text-wasabi-200 uppercase">
				Consultoría de mercados y datos · Colombia y LATAM
			</p>
			<h1
				class="font-display text-4xl leading-[1.06] font-medium tracking-tight sm:text-5xl lg:text-[3.3rem]"
			>
				Consultoría de mercados, datos e IA para equipos comerciales
			</h1>
			<p class="max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
				Pasamos de estudios de competencia y portafolio a pipelines, tableros de BI y automatización
				operando sobre tus propios datos.
			</p>
			<div class="flex flex-wrap items-center gap-6 pt-2">
				<Button href={site.social.scheduling} external variant="light" size="lg">
					Agendar diagnóstico gratuito
				</Button>
				<a
					href="#services"
					class="border-b border-white/50 pb-0.5 text-sm font-medium text-white transition-colors hover:border-white"
				>
					Ver servicios
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.hero-bg {
		object-position: 62% 20%;

		@media (width >= 40rem) {
			object-position: 62% center;
		}

		@media (width >= 64rem) {
			object-position: right center;
		}
	}
</style>
