import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getRecipes } from '$lib/db';

export const GET: RequestHandler = async () => {
	try {
		const recipes = await getRecipes();
		return json({ success: true, data: recipes });
	} catch (error) {
		console.error('Error fetching recipes:', error);
		return json({ success: false, error: 'Failed to fetch recipes' }, { status: 500 });
	}
};
