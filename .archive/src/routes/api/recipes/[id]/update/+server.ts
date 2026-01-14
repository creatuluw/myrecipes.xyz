import { json, error as svelteError } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { updateRecipe } from '$lib/db';

export const PUT: RequestHandler = async ({ params, request }) => {
	try {
		const data = await request.json();
		const recipe = await updateRecipe(params.id as string, data);

		if (!recipe) {
			return svelteError(404, 'Recipe not found');
		}

		return json({ success: true, data: recipe });
	} catch (error) {
		console.error('Error updating recipe:', error);
		return json({ success: false, error: 'Failed to update recipe' }, { status: 500 });
	}
};
