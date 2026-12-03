# Deployment

The finished project has to run as **one container** on **Darkube** (Hamravesh).

## The image

The repository contains a `Dockerfile` in its root. Build and run it locally with:

```bash
docker build -t prowem-landing .
docker run --rm -p 3000:3000 prowem-landing
```

Then open http://localhost:3000.

Facts about the container:

- the server listens on port **3000** (override with the `PORT` environment variable);
- the SQLite database is created at `/app/data/prowem.db` inside the container on the first
  request and filled with the seed data;
- anything written to that file lives only as long as the container's filesystem does, unless
  a persistent volume is mounted at `/app/data`;
- `NEXT_PUBLIC_API_URL` is optional (see `docs/architecture.md`).

## Darkube (Hamravesh)

1. Push the project to a git repository that your Hamravesh account can access.
2. In the Hamravesh console create a new Darkube app from that repository and choose the
   Dockerfile build.
3. Set the service port to `3000`.
4. Deploy, wait for the build to finish and open the address Darkube assigns to the app.
5. Use the build logs and the runtime logs in the console to check that the app started.

The exact screens change over time — follow the Darkube section of the Hamravesh documentation
for the details.

## What to hand in

- the public URL of the running app on Darkube;
- `/en`, `/de`, `/ar` and `/dashboard` must all work at that URL.
