# Hosting production on Google Cloud Run (Vercel kept for dev/preview, DB stays on Neon)

The repo is ready: `Dockerfile` builds a standalone Next.js server listening on port 8080.

## Runtime settings (Cloud Run > service > Variables & Secrets; use Secret Manager for secrets)
DATABASE_URL (Neon pooled string), AUTH_SECRET, ADMIN_EMAILS, CLERK_SECRET_KEY.
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY must also be passed as a Docker BUILD ARG (it is compiled into the site).

## One-time setup (gcloud)
1. gcloud projects create / select a project, enable billing, then:
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com
2. Create secrets: echo -n "value" | gcloud secrets create DATABASE_URL --data-file=-   (repeat for the others)
3. First deploy from source (Cloud Build uses the Dockerfile):
   gcloud run deploy domypooja --source . --region asia-south1 --allow-unauthenticated \
     --set-secrets DATABASE_URL=DATABASE_URL:latest,AUTH_SECRET=AUTH_SECRET:latest,CLERK_SECRET_KEY=CLERK_SECRET_KEY:latest \
     --set-env-vars ADMIN_EMAILS=you@example.com
   (Pass the publishable key at build time via a cloudbuild.yaml with --build-arg, or a Cloud Build trigger substitution.)
4. Auto-deploy: Cloud Build trigger on the GitHub repo, branch main = production. Vercel keeps building every push as preview.
5. Domain: Cloud Run > Manage custom domains (or a load balancer), then add the DNS records it shows at GoDaddy.
6. Clerk: switch to the production Clerk instance for the real domain and update the two keys.
7. Capacitor app: set server.url in capacitor.config.ts to the production domain.

## Notes
- Region: pick the one closest to your Neon database (Neon region is shown in its console) to keep queries fast.
- Cold starts: scale-to-zero is cheapest; set min instances = 1 to avoid the first-visit delay (small monthly cost).
- Use Neon's pooled connection string; the app uses Neon's HTTP driver, so connections are not an issue.
- Product photos live in the database, so no disk is needed on Cloud Run.
