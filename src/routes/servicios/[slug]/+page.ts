import { error } from '@sveltejs/kit';
import { getServicePage, servicePages } from '#lib/data/servicePages.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => servicePages.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const service = getServicePage(params.slug);

	if (!service) {
		error(404, 'Servicio no encontrado');
	}

	const relatedServices = servicePages.filter((item) => item.slug !== service.slug);

	return {
		service,
		relatedServices
	};
};
