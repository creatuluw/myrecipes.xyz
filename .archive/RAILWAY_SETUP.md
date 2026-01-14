# Railway Setup Guide for myrecipes.xyz

## Step 1: Install Railway CLI

If not already installed:
```bash
npm install -g @railway/cli
```

## Step 2: Login to Railway

```bash
railway login
```

## Step 3: Initialize Railway Project

```bash
railway init --name myrecipes-xyz
```

This creates a new project at: https://railway.com/project/<your-project-id>

## Step 4: Add PostgreSQL Service

Open the Railway dashboard:
```bash
railway open
```

Then in the dashboard:
1. Click "New Service" (+ button)
2. Select "PostgreSQL"
3. Service name: `myrecipes-db`
4. Click "Add PostgreSQL"

Railway will automatically:
- Create a PostgreSQL database
- Provide a DATABASE_URL environment variable
- Set up automatic backups

## Step 5: Get Database Connection String

View your database variables:
```bash
railway variables
```

Look for `DATABASE_URL` - this is your connection string.

Example format:
```
postgresql://postgres:<password>@containers.railway.app:<port>/railway
```

## Step 6: Apply Database Schema

Connect to your Railway database:
```bash
railway connect myrecipes-db
```

This opens a psql shell. Then run:
```sql
\i src/lib/db/schema.sql
```

Or exit psql and run:
```bash
psql $(railway variables get DATABASE_URL) < src/lib/db/schema.sql
```

## Step 7: Deploy Application

Deploy your SvelteKit app to Railway:

```bash
railway up
```

This will:
- Build your application
- Deploy to Railway
- Create a public URL

## Step 8: Set Environment Variables

Set additional environment variables:

```bash
# DeepSeek API key (required for PRD-002)
railway variables set DEEPSEEK_API_KEY=your_api_key_here

# DeepSeek API URL
railway variables set DEEPSEEK_API_URL=https://api.deepseek.com

# Environment
railway variables set NODE_ENV=production
```

## Step 9: Verify Deployment

1. Check deployment status:
```bash
railway status
```

2. View logs:
```bash
railway logs
```

3. Get your application URL:
```bash
railway domain
```

## Database Management

### View All Variables
```bash
railway variables
```

### Get Specific Variable
```bash
railway variables get DATABASE_URL
```

### Set Variable
```bash
railway variables set VARIABLE_NAME=value
```

### Delete Variable
```bash
railway variables remove VARIABLE_NAME
```

### Connect to Database Shell
```bash
railway connect myrecipes-db
```

### View Database Logs
```bash
railway logs --service myrecipes-db
```

## Local Development with Railway

To use Railway PostgreSQL locally:

1. Copy Railway DATABASE_URL to local .env:
```bash
railway variables get DATABASE_URL
```

2. Add to your local `.env` file:
```
DATABASE_URL=postgresql://user:pass@host:port/dbname
```

3. Run local dev server:
```bash
npm run dev
```

Your local app will connect to Railway PostgreSQL!

## Troubleshooting

### Connection Refused
- Check if Railway service is running
- Verify DATABASE_URL is correct
- Ensure SSL is enabled in connection string

### Build Failures
- Check logs: `railway logs`
- Verify all dependencies are in package.json
- Ensure TypeScript types are correct

### Database Connection Issues
- Railway PostgreSQL requires SSL
- Make sure your Pool config has `ssl: { rejectUnauthorized: false }`
- Check DATABASE_URL format

### Environment Variables Not Working
- Run: `railway variables` to list all
- Variables must be set before deployment
- Redeploy after changing variables: `railway up`

## Railway CLI Commands Quick Reference

```bash
railway init          # Initialize new project
railway up             # Deploy application
railway status          # Show project status
railway logs            # View logs
railway open            # Open dashboard
railway variables        # List variables
railway connect <db>    # Connect to database shell
railway domain           # Show domain URLs
railway deployment      # Manage deployments
```

## Next Steps

After completing this setup:

1. ✅ PostgreSQL is running on Railway
2. ✅ Database schema is applied
3. ✅ Application is deployed
4. ✅ Environment variables are set

You're ready for PRD-002: Recipe Ingestion with DeepSeek AI!
