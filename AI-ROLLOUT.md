# RIF study generation

The browser reads cached study material first. A cache miss goes to the same-origin POST /api/study route. It validates the session with Supabase Auth, reserves a generation in PostgreSQL, then saves validated content. The payment request has no AI credentials.

## Test before release

- Run `npm ci`, `node --test tests/study.test.js` and `npm run build` on Node 24. The Node tests replace network calls with local responses. Plain Vite serves the UI only. Use a Vercel preview or Vercel dev for the API.
- To run the SQL checks, use an empty, disposable PostgreSQL instance with permission to create roles. The fixture creates tables and roles. Keep it away from any existing database.

```sh
{ sed '/^-- MIGRATION/,$d' tests/reservation.sql
  cat supabase/migrations/20261222010000_rif_ai.sql
  sed '1,/^-- MIGRATION/d' tests/reservation.sql
} | psql -X -v ON_ERROR_STOP=1 "$DISPOSABLE_DATABASE_URL"
```

## Release checklist

1. Keep the exposed credential disabled and permanently revoke it in Claude Console. Review usage. Remove VITE_ANTHROPIC_KEY from preview and production before rollout. Earlier builds may still contain the disabled value.
2. Check the Supabase project used by src/supabase.js. Use matching credentials on the server. Isolate test accounts and data before preview writes. Do not give untrusted branches production secrets.
3. Review current grants and cache contents. Back up existing privileges. The migration removes ordinary client write privileges on the syllabus, generated caches and usage log. Use a trusted service for administrative imports. Check the service role has the necessary grants with the target schema. Apply the migration separately with approval. Without the function the API refuses generation.
4. Set SUPABASE_URL, SUPABASE_SECRET_KEY and a fresh ANTHROPIC_API_KEY in Vercel server environment variables only. Never add a VITE_ prefix or commit values. Keep generation paused by omitting ANTHROPIC_API_KEY until spending is approved. Redeploy after environment changes.
5. With a dummy student, confirm saved content works with generation paused. After budget approval test one new topic, reopen it with a second dummy student and verify one reservation and one cache entry. Check a signed-out request is rejected. Review academic accuracy before releasing generated material more broadly.
6. Promote only after verification. If a problem occurs, pause generation by removing the server AI key and redeploying. Keep old browser credentials revoked. Leave saved content in place.

## Limits

- Eight reservations per student per UTC day. The global threshold preserves the existing lifetime estimate of USD 4.50 at USD 0.03 per reservation including historical log entries. This is an estimate. Monitor provider billing separately.
- A reservation is charged against these limits even if the provider times out or output fails validation. Duplicate requests for the same uncached topic wait 90 seconds before retry. The database lock ends before the provider call.
- Students can request custom flashcard topics. The topic and output are shared. Output validation checks structure, counts and completion. Content quality, moderation and older cached records require separate review.
