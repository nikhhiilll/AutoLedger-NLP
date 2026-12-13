# AutoLedger NLP — Phase 2: PHP Backend

## What this phase adds
- PDO database connection
- MySQL-compatible schema for users and transactions
- Registration with `password_hash()`
- Login with `password_verify()` and regenerated sessions
- Logout and current-session endpoints
- CSRF token protection for state-changing requests
- Transaction create/list APIs scoped to the signed-in user

## Setup in XAMPP
1. Keep this folder at `C:\xampp\htdocs\AutoLedger-NLP`.
2. Start Apache and the database service in XAMPP.
3. Open phpMyAdmin at `http://localhost/phpmyadmin`.
4. Import `database/schema.sql` using the Import tab.
5. Open `config/config.php` and set DB_HOST, DB_PORT, DB_NAME, DB_USER and DB_PASS to match your database.
6. Visit `http://localhost/AutoLedger-NLP/api/csrf.php`. You should see a JSON response with `success: true`.
7. Open `register.html`, create a test account, then sign in at `login.html`.

## Database port note
If port 3306 is already used on your PC, do not randomly stop another service. Find which process owns the port and confirm the XAMPP database port first. Then set `DB_PORT` in `config/config.php` to the actual port.

## API endpoints
- `GET api/csrf.php` — obtain a CSRF token
- `POST api/auth/register.php` — create an account
- `POST api/auth/login.php` — sign in
- `POST api/auth/logout.php` — sign out
- `GET api/auth/me.php` — current session
- `GET api/transactions/list.php` — list the current user's transactions
- `POST api/transactions/create.php` — create a transaction for the current user

## Security notes
- Passwords are stored as password hashes, never plaintext.
- SQL uses PDO prepared statements.
- Transaction queries always use the authenticated user's ID.
- Session cookies are HttpOnly and SameSite=Lax.
- This is a local development foundation, not a production security audit. Add rate limiting, password reset, email verification, stronger deployment configuration and HTTPS before public deployment.

## Current boundary
The dashboard still contains illustrative sample totals/charts. Transaction page data is now intended to load from the database after login. Do not use real financial data until the app has been reviewed and deployed securely.
