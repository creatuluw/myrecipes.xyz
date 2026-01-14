import { Pool } from 'pg';

// Get database URL from environment or use Railway-provided URL
const databaseUrl = import.meta.env.VITE_DATABASE_URL || import.meta.env.DATABASE_URL;

export const pool = new Pool({
	connectionString: databaseUrl,
	ssl: {
		rejectUnauthorized: false // Needed for Railway
	}
});

export interface Recipe {
	id: string;
	title: string;
	source_url: string;
	description: string | null;
	servings: number;
	prep_time_minutes: number | null;
	cook_time_minutes: number | null;
	total_time_minutes: number | null;
	difficulty: string | null;
	created_at: Date;
	updated_at: Date;
}

export interface RecipeIngredient {
	id: string;
	recipe_id: string;
	name: string;
	amount: number | null;
	unit: string | null;
	notes: string | null;
}

export interface RecipeStep {
	id: string;
	recipe_id: string;
	step_number: number;
	instruction: string;
	cooking_time_seconds: number | null;
	temperature_celsius: number | null;
}

export interface RecipeWithDetails extends Recipe {
	ingredients: RecipeIngredient[];
	steps: RecipeStep[];
}

export async function initDb(): Promise<void> {
	const client = await pool.connect();
	try {
		await client.query('SELECT NOW()');
		console.log('Database connected successfully');
	} finally {
		client.release();
	}
}

export async function getRecipes(): Promise<Recipe[]> {
	const result = await pool.query('SELECT * FROM recipes ORDER BY created_at DESC');
	return result.rows;
}

export async function getRecipeById(id: string): Promise<RecipeWithDetails | null> {
	const recipeResult = await pool.query('SELECT * FROM recipes WHERE id = $1', [id]);
	if (recipeResult.rows.length === 0) return null;

	const recipe = recipeResult.rows[0];

	const ingredientsResult = await pool.query(
		'SELECT * FROM recipe_ingredients WHERE recipe_id = $1 ORDER BY id',
		[id]
	);
	const ingredients = ingredientsResult.rows;

	const stepsResult = await pool.query(
		'SELECT * FROM recipe_steps WHERE recipe_id = $1 ORDER BY step_number',
		[id]
	);
	const steps = stepsResult.rows;

	return {
		...recipe,
		ingredients,
		steps
	};
}

export async function searchRecipes(query: string): Promise<Recipe[]> {
	const result = await pool.query(
		'SELECT * FROM recipes WHERE title ILIKE $1 ORDER BY created_at DESC',
		[`%${query}%`]
	);
	return result.rows;
}

export async function createRecipe(data: {
	title: string;
	source_url: string;
	description?: string;
	servings?: number;
	prep_time_minutes?: number;
	cook_time_minutes?: number;
	total_time_minutes?: number;
	difficulty?: string;
	ingredients?: RecipeIngredient[];
	steps?: RecipeStep[];
}): Promise<Recipe> {
	const client = await pool.connect();
	try {
		await client.query('BEGIN');

		const recipeResult = await client.query(
			`INSERT INTO recipes (title, source_url, description, servings, prep_time_minutes, cook_time_minutes, total_time_minutes, difficulty)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
			 RETURNING *`,
			[
				data.title,
				data.source_url,
				data.description || null,
				data.servings || 4,
				data.prep_time_minutes || null,
				data.cook_time_minutes || null,
				data.total_time_minutes || null,
				data.difficulty || null
			]
		);

		const recipe = recipeResult.rows[0];

		// Insert ingredients
		if (data.ingredients && data.ingredients.length > 0) {
			for (const ingredient of data.ingredients) {
				await client.query(
					`INSERT INTO recipe_ingredients (recipe_id, name, amount, unit, notes)
					 VALUES ($1, $2, $3, $4, $5)`,
					[recipe.id, ingredient.name, ingredient.amount, ingredient.unit, ingredient.notes]
				);
			}
		}

		// Insert steps
		if (data.steps && data.steps.length > 0) {
			for (const step of data.steps) {
				await client.query(
					`INSERT INTO recipe_steps (recipe_id, step_number, instruction, cooking_time_seconds, temperature_celsius)
					 VALUES ($1, $2, $3, $4, $5)`,
					[
						recipe.id,
						step.step_number,
						step.instruction,
						step.cooking_time_seconds,
						step.temperature_celsius
					]
				);
			}
		}

		await client.query('COMMIT');
		return recipe;
	} catch (error) {
		await client.query('ROLLBACK');
		throw error;
	} finally {
		client.release();
	}
}

export async function updateRecipe(
	id: string,
	data: Partial<Recipe>
): Promise<Recipe | null> {
	const result = await pool.query(
		`UPDATE recipes
		 SET title = COALESCE($2, title),
		     description = COALESCE($3, description),
		     servings = COALESCE($4, servings),
		     prep_time_minutes = COALESCE($5, prep_time_minutes),
		     cook_time_minutes = COALESCE($6, cook_time_minutes),
		     total_time_minutes = COALESCE($7, total_time_minutes),
		     difficulty = COALESCE($8, difficulty)
		 WHERE id = $1
		 RETURNING *`,
		[
			id,
			data.title,
			data.description,
			data.servings,
			data.prep_time_minutes,
			data.cook_time_minutes,
			data.total_time_minutes,
			data.difficulty
		]
	);
	return result.rows[0] || null;
}

export async function deleteRecipe(id: string): Promise<boolean> {
	const result = await pool.query('DELETE FROM recipes WHERE id = $1 RETURNING id', [id]);
	return result.rows.length > 0;
}
