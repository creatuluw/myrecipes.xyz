import { json, error as svelteError } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getRecipeById } from '$lib/db';

export const GET: RequestHandler = async ({ params }) => {
	try {
		const recipe = await getRecipeById(params.id as string);
		if (!recipe) {
			return svelteError(404, 'Recipe not found');
		}
		return json({ success: true, data: recipe });
	} catch (error) {
		console.error('Error fetching recipe:', error);
		return json({ success: false, error: 'Failed to fetch recipe' }, { status: 500 });
	}
};
