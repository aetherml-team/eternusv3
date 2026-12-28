# Where the site's photos live

The photos are not in this repo. They are served from a DigitalOcean Space
through its CDN. This file records where every copy is and how to restore or
add photos.

## Live copy: DigitalOcean Space

| | |
|---|---|
| Space (bucket) | `eternus-landing-photos` |
| Region | `sfo3` |
| DigitalOcean project | Eternus (team "My Team") |
| CDN address (used by the pages) | `https://eternus-landing-photos.sfo3.cdn.digitaloceanspaces.com` |
| Origin address | `https://eternus-landing-photos.sfo3.digitaloceanspaces.com` |
| Layout | Same paths the repo used, under `img/`: `img/assets/hero/hero-1.webp`, ... |
| Contents on 2026-12-28 | 1,014 files, 677,400,863 bytes |
| Access | Files are public-read, cached for one year (`public, max-age=31536000, immutable`) |

The pages reference the CDN address directly, for example:

```html
<img data-src="https://eternus-landing-photos.sfo3.cdn.digitaloceanspaces.com/img/assets/hero/hero-1.webp">
```

Because files are cached for a year under their name, **never overwrite a file
in place**. Upload the new version under a new name and update the page.

## Backups

1. **Git history of this repo.** Every photo is still in the history. The last
   commit on `main` that contains the full `public/img/assets` folder is
   `2a6cd99` (merge of PR #19, 2026-12-28). To get a file or the whole folder
   back:

   ```bash
   git checkout 2a6cd99 -- public/img/assets                 # everything
   git checkout 2a6cd99 -- public/img/assets/hero/hero-1.jpg  # one file
   ```

2. **Local folder `~/Desktop/eternus-landing-photos`** on Carlos's MacBook.
   A full copy of `public/img` as it was at `2a6cd99` (1,014 files), made on
   2026-12-28 before the upload and checked file by file against the repo and
   the Space. This copy exists on one laptop only; if it is moved or copied
   somewhere else, update this file.

The three copies (Space, git history, Desktop folder) were verified identical
by checksum on 2026-12-28.

## What is still in the repo

- `public/img/favicon`, `logo`, `map`, `modal`, `ui`: small site assets that
  should stay on the site's own domain. The logo is also used by the customer
  email.

Nothing under `public/img/assets` is left in the repo.

## CORS rule on the Space

The Space has one CORS rule: origin `*`, method GET. It was added on
2026-12-28 in the Space's Settings → CORS Configurations.

It is needed by the Dubai slide in `project-all.html`. Its background video
and image carry the `crossorigin` attribute, and the image is also loaded as a
WebGL texture (`data-texture-src`), so the browser only accepts them from
another host if that host sends CORS headers. Without the rule the slide shows
a black background. If the rule is ever removed or changed, purge the CDN
cache afterwards (Settings → CDN → Purge Cache) and check that slide.

## Adding or replacing photos

Uploads use the AWS CLI pointed at DigitalOcean. Nothing goes to Amazon.

- **Access key:** `eternus-landing-photos-upload` (Limited Access,
  Read/Write/Delete on this bucket only). The secret is not stored in this
  repo. On Carlos's MacBook it is the AWS CLI profile `do-spaces`.
- **Creating a new key:** Spaces Object Storage → Access Keys → Create Access
  Key. The "Modifier" team role cannot create Spaces keys; it needs Member or
  higher.
- **Profile setup on a new machine:**

  ```bash
  aws configure --profile do-spaces          # key ID, secret, region us-east-1
  aws configure set s3.addressing_style virtual --profile do-spaces
  ```

- **Upload a folder** (run from the folder that contains the files):

  ```bash
  aws --profile do-spaces --endpoint-url https://sfo3.digitaloceanspaces.com \
    s3 sync . s3://eternus-landing-photos/img/assets/<folder> \
    --acl public-read \
    --cache-control "public, max-age=31536000, immutable" \
    --exclude "*.DS_Store"
  ```

Then reference the new file in the page with the CDN address above.
