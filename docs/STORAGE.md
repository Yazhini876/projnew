# Storage

## Current Status

Cloudflare R2 is **not yet implemented** in this repository.

There is no code for:

- bucket configuration
- upload handlers
- presigned URLs
- S3-compatible client setup
- public asset URL generation
- PDF key mapping

## Current Asset Handling

### Images

- Most page imagery is loaded directly from external `googleusercontent.com` URLs using plain `<img>` tags.
- Default Next public assets from the starter template remain in [`public/`](/D:/Projects/extras/stotradhwani/public).

### PDFs

- PDF actions are visual placeholders only.
- Examples:
  - Narayaneeyam overview page includes `View PDF` and `Download` buttons
  - Dasakam detail page references `Dasakam_1_Lyrics.pdf`
  - Vishnu detail page shows `VIEW PDF LYRICS` and `DOWNLOAD PDF`

No real file URLs exist behind those actions.

### Video

- No files are self-hosted.
- Video areas are mock player UIs with static images and play buttons.
- Product direction indicates future YouTube embeds rather than self-hosted video.

## Bucket Structure

No bucket name is defined in code.

### Recommended future key structure

> ⚠️ Inferred — verify with final content operations workflow.

```text
pdfs/
├─ shlokas/
│  ├─ vishnu-sahasranamam/
│  │  └─ main.pdf
│  └─ narayaneeyam/
│     ├─ dasakam-001.pdf
│     ├─ dasakam-002.pdf
│     └─ ...
├─ classes/
└─ handouts/
```

## Upload Flow

Not implemented.

### Recommended likely upload flow

For a public content site managed by the developer:

1. upload PDF files manually to R2
2. store file keys in local content data
3. render public download URLs or signed URLs from those keys

If a future admin panel is added:

1. admin uploads file
2. server action or route handler validates file
3. file is uploaded to R2
4. returned key is stored with the associated shloka part or class record

## Access Pattern

Not implemented.

### Best-fit recommendation

For public study PDFs, a public base URL is likely simplest.

Use signed URLs only if:

- downloads should expire
- some resources become private
- access needs auditability

## CORS

No CORS configuration exists in the repository.

## Helper Functions

None exist yet under `src/lib` or elsewhere.

## Integration Checklist for Future Work

- add R2 env vars
- add a small storage helper module
- decide public vs signed URL strategy
- map each shloka part to an optional PDF key
- replace placeholder PDF buttons with real links
