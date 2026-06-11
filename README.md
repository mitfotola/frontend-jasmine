# petshop-frontend

## Before Push to Repo

This is the local setup I used while building the project before pushing it to GitHub.

### Frontend
1. Copy the environment file: `cp .env.local.example .env.local`
2. Install dependencies: `npm install`
3. Start the app: `npm run dev`
4. Open `http://localhost:3000`

### Backend
1. Copy the environment file: `cp .env.example .env`
2. Start MongoDB with Docker: `docker-compose up -d`
3. Install dependencies: `npm install`
4. Seed sample data: `npm run seed`
5. Start the API: `npm run start:dev`

## After Clone From Repo

If someone clones the repo from GitHub, these are the steps to run it from scratch.

### Backend
1. Go to the backend folder: `petshop-backend`
2. Copy `.env.example` to `.env`
3. Run MongoDB: `docker-compose up -d`
4. Install packages: `npm install`
5. Seed the database: `npm run seed`
6. Start the server: `npm run start:dev`

### Frontend
1. Go to the frontend folder: `petshop-frontend`
2. Copy `.env.local.example` to `.env.local`
3. Install packages: `npm install`
4. Start the app: `npm run dev`
5. Open `http://localhost:3000`

## Design Decisions
- URL-based filters make the catalogue shareable, bookmarkable, and easy to restore with the browser back button.
- Skeleton loading keeps the page structure stable while data is being fetched.
- The shop page uses a server component for data fetching and client components for interactive controls so the route stays fast without sacrificing UX.

## If I had more time
- Add favorites and a comparison view.
- Add CRUD for admin page
- Create login system , authentication 
- Cart system
- Payment page 
- User info page (Firstname , Lastname , Phonenum , Address , ThaiID , Salary ) 

## AI Usage Log
- Project scaffolding and route structure were AI-assisted.
- The API client, URL-state controls, and UI components were AI-assisted.
# Copilot - Clude