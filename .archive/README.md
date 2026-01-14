# myrecipes.xyz

A modern recipe management web application for home cooks, built with SvelteKit, TypeScript, PostgreSQL, and Tailwind CSS.

## Features

- Add recipes by simply pasting URLs
- AI-powered recipe extraction using DeepSeek API
- Search and discover recipes
- Step-by-step cooking mode with ingredient highlighting
- Automatic timer management for cooking steps
- Ingredient quantity calculator based on servings

## Tech Stack

- **Frontend**: SvelteKit with Svelte
- **Backend**: Node.js with TypeScript
- **Database**: PostgreSQL
- **Styling**: Tailwind CSS
- **AI Integration**: DeepSeek API
- **Hosting**: Railway

## Project Structure

```
myrecipes.xyz/
├── src/
│   ├── lib/
│   │   ├── db/
│   │   ├── index.ts       # Database connection and CRUD operations
│   │   └── schema.sql      # Database schema
│   └── assets/
├── src/routes/
│   ├── api/recipes/          # Recipe API endpoints
│   │   ├── +server.ts       # GET /api/recipes (list all)
│   │   ├── [id]/+server.ts # GET /api/recipes/:id (get one)
│   │   ├── create/+server.ts  # POST /api/recipes/create
│   │   ├── search/+server.ts  # GET /api/recipes/search?q=query
│   │   └── [id]/
│   │       ├── update/+server.ts # PUT /api/recipes/:id/update
│   │       └── delete/+server.ts # DELETE /api/recipes/:id/delete
│   ├── +layout.svelte
│   └── +page.svelte
├── prd/                        # PRD documentation
├── interviews/                  # Interview transcripts
└── .env.example               # Environment variables template
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (local or Railway account)
- npm or pnpm or yarn

### Installation

1. Clone the repository
```bash
cd myrecipes.xyz
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit `.env` and configure:
- `DATABASE_URL`: Your PostgreSQL connection string
- `DEEPSEEK_API_KEY`: Your DeepSeek API key

### Local Development

1. Set up PostgreSQL database
```bash
# Using psql
createdb myrecipes
psql myrecipes < src/lib/db/schema.sql
```

2. Start development server
```bash
npm run dev
```

3. Open your browser
Navigate to [http://localhost:5173](http://localhost:5173)

## Database Schema

### Recipes Table
- `id`: UUID (primary key)
- `title`: Recipe title
- `source_url`: Original recipe URL
- `description`: Recipe description
- `servings`: Number of servings (default: 4)
- `prep_time_minutes`: Preparation time
- `cook_time_minutes`: Cooking time
- `total_time_minutes`: Total time
- `difficulty`: Difficulty level
- `created_at`, `updated_at`: Timestamps

### Recipe Ingredients Table
- `id`: UUID (primary key)
- `recipe_id`: Foreign key to recipes
- `name`: Ingredient name
- `amount`: Quantity amount
- `unit`: Unit of measurement
- `notes`: Additional notes

### Recipe Steps Table
- `id`: UUID (primary key)
- `recipe_id`: Foreign key to recipes
- `step_number`: Step order
- `instruction`: Step instructions
- `cooking_time_seconds`: Duration for this step
- `temperature_celsius`: Cooking temperature

## Railway Deployment

### Setting Up PostgreSQL on Railway

1. Link your Railway project
```bash
railway init --name myrecipes-xyz
```

2. Add PostgreSQL service (via Railway Dashboard or CLI)
- Open Railway Dashboard: `railway open`
- Go to your project
- Click "New Service" → Select "PostgreSQL"
- Name it "myrecipes-db"

3. Get database connection string
```bash
railway variables
```

Look for `DATABASE_URL` variable and copy its value.

4. Deploy your application
```bash
railway up
```

5. Set environment variables in Railway
```bash
railway variables set DEEPSEEK_API_KEY=your_api_key_here
```

### Database Migration on Railway

To apply the schema on Railway:
```bash
# Connect to Railway database
railway connect myrecipes-db
```

Then run:
```sql
\i src/lib/db/schema.sql
```

Or use Railway's dashboard to run the SQL commands directly.

## API Endpoints

### List All Recipes
```
GET /api/recipes
```

### Get Single Recipe
```
GET /api/recipes/:id
```

### Search Recipes
```
GET /api/recipes/search?q=query
```

### Create Recipe
```
POST /api/recipes/create
Content-Type: application/json

{
  "title": "Recipe Title",
  "source_url": "https://example.com/recipe",
  "description": "Recipe description",
  "servings": 4,
  "prep_time_minutes": 15,
  "cook_time_minutes": 30,
  "ingredients": [...],
  "steps": [...]
}
```

### Update Recipe
```
PUT /api/recipes/:id/update
Content-Type: application/json

{
  "title": "Updated Title",
  "servings": 6
}
```

### Delete Recipe
```
DELETE /api/recipes/:id/delete
```

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## PRD Process

This project uses a structured PRD-driven development process. See `prd/` directory for:
- PRD database (`prd/prd.json`)
- PRD run folders (`prd/runs/`)
- PRD logs (`prd/logs/`)

Current PRDs:
1. PRD-001: Foundation & Database Setup ✅
2. PRD-002: Recipe Ingestion with DeepSeek AI
3. PRD-003: Recipe Discovery & Viewing
4. PRD-004: Cooking Mode - Core UI
5. PRD-005: Dynamic Ingredient Management
6. PRD-006: Smart Timer System

## License

MIT

## Contributing

This project follows PRD-driven development. See `prd/` directory for development workflow.
