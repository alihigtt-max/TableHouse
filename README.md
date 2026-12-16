# TableHouse

Restaurant reservations course project.

## Frontend

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

React, Vite, React Router and Bootstrap. Home, Login and Register share NavBar and Footer. Home displays local dish data with MenuCard.

Login and Register use Axios with cookie sessions. Once the TableHouse backend is running, set VITE_API_URL in frontend/.env to its API base URL (for example http://localhost:3000/api) and restart Vite. Until then, the forms validate inputs without sending credentials.

## Backend dependencies

```powershell
cd backend
npm.cmd install
```

Express, cors, dotenv, pg, bcrypt and jsonwebtoken.
