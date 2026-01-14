import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { deleteRecipe } from '$lib/db';

export const DELETE: RequestHandler = async ({ params }) => {
	try {
		const success = await deleteRecipe(params.id as string);

		if (!success) {
			return json({ success: false, error: 'Recipe not found' }, { status: 404 });
		}

		return json({ success: true, message: 'Recipe deleted' });
	} catch (error) {
		console.error('Error deleting recipe:', error);
		return json({ success: false, error: 'Failed to delete recipe' }, { status: 500 });
	}
};
