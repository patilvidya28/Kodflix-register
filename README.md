# KODFLIX - Netflix Clone

A full-stack Netflix-style streaming application with secure authentication and TMDB API integration.

## Features

- **Authentication**: JWT-based auth with HTTP-only cookies
- **Secure Backend**: Node.js + Express with MySQL database
- **Movie Data**: TMDB API integration (proxied through backend)
- **Netflix-Style UI**: Hero banner, horizontal scrolling movie rows
- **Responsive Design**: Mobile-first approach
- **My List**: Save movies to your personal list

## Tech Stack

### Frontend
- React + Vite
- React Router DOM
- CSS3 with Netflix-style theming

### Backend
- Node.js + Express
- MySQL (Aiven compatible)
- JWT Authentication
- bcrypt password hashing
- TMDB API proxy

## Project Structure

```
KODFLIX/
├── backend/              # Express server
│   ├── config/          # Database config
│   ├── middleware/      # Auth middleware
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── .env            # Environment variables
├── src/
│   ├── api/            # API service
│   ├── components/     # React components
│   ├── context/        # Auth context
│   ├── pages/          # Page components
│   └── styles/         # CSS files
└── .env               # Frontend env
```

## Setup Instructions

### 1. Database Setup (Aiven)

1. Create a MySQL database on Aiven
2. Get connection details (host, user, password, database name)
3. Update `backend/.env` with your credentials

### 2. Backend Setup

```bash
cd backend
npm install

# Update .env file with your credentials
cp .env.example .env
# Edit .env with your database and JWT secret

# Start development server
npm run dev
```

### 3. Frontend Setup

```bash
# In root directory
npm install

# Update .env file
cp .env.example .env
# Edit VITE_API_URL to point to your backend

# Start development server
npm run dev
```

### 4. Environment Variables

#### Backend (.env)
```
DB_HOST=your-aiven-host
DB_USER=your-aiven-user
DB_PASSWORD=your-aiven-password
DB_NAME=your-database-name
JWT_SECRET=your-super-secret-key
TMDB_KEY=0e3c3ab35b702f5254626f863b3ec713
PORT=5000
FRONTEND_URL=http://localhost:5173
```

#### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Deployment

### Backend (Vercel)

1. Push backend folder to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Frontend (Vercel)

1. Push frontend to GitHub
2. Connect to Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `VITE_API_URL` pointing to deployed backend
6. Deploy

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Movies (Protected)
- `GET /api/movies/trending` - Trending movies
- `GET /api/movies/popular` - Popular movies
- `GET /api/movies/top-rated` - Top rated movies
- `GET /api/movies/upcoming` - Upcoming movies
- `GET /api/movies/genre/:genreId` - Movies by genre
- `GET /api/movies/tv-trending` - Trending TV shows
- `GET /api/movies/search?query=` - Search movies
- `GET /api/movies/details/:movieId` - Movie details

### My List (Protected)
- `GET /api/movies/my-list` - Get user's list
- `POST /api/movies/my-list` - Add to list
- `DELETE /api/movies/my-list/:movieId` - Remove from list

## Security Features

- HTTP-only cookies for JWT storage
- bcrypt password hashing
- CORS configuration
- Protected routes middleware
- Environment variable protection

## License

MIT
