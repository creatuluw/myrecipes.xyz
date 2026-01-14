import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { searchRecipes } from '$lib/db';

export const GET: RequestHandler = async ({ url }) => {
	try {
		const query = url.searchParams.get('q');
		if (!query) {
			return json({ success: false, error: 'Query parameter "q" is required' }, { status: 400 });
		}

		const recipes = await searchRecipes(query);
		return json({ success: true, data: recipes });
	} catch (error) {
		console.error('Error searching recipes:', error);
		return json({ success: false, error: 'Failed to search recipes' }, { status: 500 });
	}
};
