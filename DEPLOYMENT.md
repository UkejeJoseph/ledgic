# Deployment of this imported copy

Frontend: Vercel. Backend: Render using the root render.yaml. Upstream source and attribution: UPSTREAM.md.

Configure backend: https://dashboard.render.com/blueprint/new?repo=https://github.com/UkejeJoseph/ledgic

Sign in to Render with GitHub, select the repository and supply all sync:false fields in Render. This blueprint does not include credentials or provision a working database/vector index/AI account. Automatic deploys are off. Free web services sleep when idle; durable storage must be external. No paid services have been ordered. This file being present does not mean the backend is deployed.

The Docker web service includes the existing worker and scheduler in the same process. On the free plan, those stop while the web service sleeps; continuous processing requires an always-on plan or separate worker. LLM_MODE=fixture uses recorded outputs, not live inference. To enable real inference, supply your own OPENAI_API_KEY and set LLM_MODE=live.

Create a Supabase project, apply supabase/migrations and follow upstream seed instructions. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, CORE_URL and the matching CORE_HMAC_SECRET in Vercel. Optional demo personas require your own DEMO_VIEWER_EMAIL/PASSWORD and DEMO_ELENA_EMAIL/PASSWORD.
