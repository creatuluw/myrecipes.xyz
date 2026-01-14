import { json, error as svelteError } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { createRecipe } from '$lib/db';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const data = await request.json();

		// Validate required fields
		if (!data.title || !data.source_url) {
			return json(
				{ success: false, error: 'Title and source_url are required' },
				{ status: 400 }
			);
		}

		const recipe = await createRecipe(data);
		return json({ success: true, data: recipe }, { status: 201 });
	} catch (error) {
		console.error('Error creating recipe:', error);
		return json({ success: false, error: 'Failed to create recipe' }, { status: 500 });
	}
};
