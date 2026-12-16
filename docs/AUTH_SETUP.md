# Supabase Auth (apps/web)

Copy to `apps/web/.env.local` (or symlink from repo root `.env`):

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

The web app treats Supabase as **configured** only when both public vars are set and the URL is not the placeholder `your-project`.

## 1. Create a Supabase project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) → New project.
2. Note **Project URL** and **anon public** key (Settings → API).
3. Run migrations in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_auth_submissions.sql`

Use the SQL editor or Supabase CLI (`supabase db push`).

## 2. Enable OAuth providers

Authentication → Providers in the Supabase dashboard.

### GitHub (required for publish / repo verification)

1. Create a GitHub OAuth App: Settings → Developer settings → OAuth Apps.
2. **Homepage URL:** `http://localhost:3000` (prod: `https://nebhron.dev`)
3. **Callback URL:** `https://YOUR_PROJECT.supabase.co/auth/v1/callback`
4. Copy Client ID + Secret into Supabase GitHub provider settings.
5. Enable **“Store provider tokens”** (or equivalent) so Nebhron can call the GitHub API with the user’s token for repo verification.

Recommended GitHub scopes (configured in app code): `read:user`, `repo`.

### Google

1. Google Cloud Console → APIs & Services → Credentials → OAuth client.
2. Authorized redirect URI: `https://YOUR_PROJECT.supabase.co/auth/v1/callback`
3. Paste Client ID + Secret into Supabase Google provider.

### Apple

1. Apple Developer → Sign in with Apple → Services ID + key.
2. Configure redirect URL in Supabase Apple provider docs.
3. Paste credentials into Supabase.

## 3. Redirect URLs (Supabase Auth settings)

Add to **Redirect URLs**:

- `http://localhost:3000/auth/callback`
- `https://nebhron.dev/auth/callback` (production)

Site URL can be `http://localhost:3000` for local dev.

## 4. Local development

```bash
cd /path/to/harnez
cp .env.example apps/web/.env.local
# edit apps/web/.env.local with real Supabase values
npm run dev --workspace=@nebhron/web
```

Visit `/login` → **Continue with GitHub** → redirected to `/auth/callback` → session cookie set.

## 5. Without Supabase (graceful degradation)

If env vars are missing:

- Catalog, onboarding, and publish **forms** still load.
- `/login` shows a “Configure Supabase” notice.
- Submissions write to **file queues** under `data/submissions/` and `data/article-submissions/` using a local dev user id (`local-dev`).
- GitHub repo verification requires a real GitHub OAuth session (Supabase + GitHub provider).

## 6. Security notes

- Never commit `.env.local` or service role keys.
- `SUPABASE_SERVICE_ROLE_KEY` is for future admin scripts only — not used by the Next.js client.
- GitHub verification uses the user’s provider token server-side; tokens are not logged or stored in submission JSON.
