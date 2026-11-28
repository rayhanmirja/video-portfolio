# Video portfolio

A static site built on the taste skill (design-taste-frontend) kit, restyled in a black studio look: `index.html` is the page, `assets/` is the
skill's kit (CSS, motion, the scroll moments, icons), `media/` holds the videos and stills. No build step: it deploys
to Vercel as it is. `.vercelignore` keeps the check files (`.taste-skill`, `shots`) and the old versions (`_v1`, `_v2`) out.

## Add a new edit

1. Compress the export from Resolve (run from this folder):

   ```bash
   ffmpeg -i "My Edit.mp4" -vf "scale=1280:-2:flags=lanczos" -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart media/new-edit-16x9.mp4
   ```

   A vertical export: the same with `scale=720:-2` and a `-9x16` name.

2. Grab a poster frame (change `5` to the second you want):

   ```bash
   ffmpeg -ss 5 -i media/new-edit-16x9.mp4 -frames:v 1 -q:v 3 media/new-edit-16x9.jpg
   ```

3. In `index.html`, copy one `<figure class="frame frame--photo frame--film ...">` block in the `#work` section and
   point its `poster` and `<source>` at the new files.

## Check it with the skill

The black look breaks a few of the skill's house rules on purpose (dark page, centred headings, sections taller or
shorter than one screen), so its gate will flag those. The copy and speed checks still apply.

```bash
node ~/.claude/skills/design-taste-frontend/scripts/gate.mjs --start index.html --kind service --category "video editing" --primary "Email Rayhan"
node ~/.claude/skills/design-taste-frontend/scripts/gate.mjs index.html
```

## After you deploy

Change the `og:image` line in `index.html` to the full address of `share.jpg` (for example
`https://video.rayhanmirja.com/share.jpg`) so Messenger and Facebook show the preview image.
