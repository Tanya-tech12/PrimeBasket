# TODO - Fix Login/Register Issue

## Step 1: Repo diagnosis
- [x] Inspect backend auth routes/controllers and middleware.
- [x] Inspect frontend auth calls and token storage.

## Step 2: Fix backend env loading
- [x] Patch `Backend/server.js` to load `.env` using `dotenv.config({ path: path.resolve(__dirname, '.env') })` so `MONGODB_URI/JWT_SECRET` are available regardless of working directory.

## Step 3: Validate backend can start
- [x] Confirm MongoDB connects successfully.
- [ ] Resolve `EADDRINUSE` (port 5000 already in use) during manual run.

## Step 4: Validate auth endpoints
- [ ] Call `POST /api/auth/register` and `POST /api/auth/login` and confirm correct JSON response.
- [ ] If backend works but frontend fails, inspect token/Authorization header usage and `/auth/me` protected behavior.

## Step 5: Final regression
- [ ] Re-test register/login from UI.
- [ ] Ensure protected routes work after login.

