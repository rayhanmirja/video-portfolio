# Video portfolio (Next.js)

Rayhan Mirja's video editing portfolio, built with Next.js as a static export and deployed on Vercel
(rayhanmirja-video.vercel.app). Every push to `main` redeploys it.

- `app/content.js`: every line of text and every video on the page. Edit this to change copy or add work.
- `app/page.js`: the layout. `app/globals.css`: the look.
- `public/media`: the compressed videos and posters.

## Run it locally

```bash
npm install
npm run dev
```

## Add a new edit

1. Compress the export from Resolve into `public/media`:

   ```bash
   ffmpeg -i "My Edit.mp4" -vf "scale=1280:-2:flags=lanczos" -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart public/media/new-edit-16x9.mp4
   ffmpeg -ss 5 -i public/media/new-edit-16x9.mp4 -frames:v 1 -q:v 3 public/media/new-edit-16x9.jpg
   ```

2. Add an entry to `projects` in `app/content.js` with its number, title, meta line, one or two sentences, and the two file paths.
