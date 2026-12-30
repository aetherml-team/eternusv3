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
| Contents on 2026-12-29 | 1,022 files, 702,694,014 bytes (8 original cover photos added, see below) |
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

## Original cover photos added on 2026-12-29

Eight full-quality JPG frames for the home page covers were added to the Space
and to the Desktop folder, each in an `originals/` folder next to the photos
it belongs with. They are **not** in git history, because they were never in the
repo: the Space and the Desktop folder are their only copies (they came from a
download named `myairbridge-9XclFd6rDdn`). Both copies were checked by size and
checksum after the upload.

The home page covers use them as they are, with no resizing or compression.

| Path under `img/assets/wedingDetails/` | Size | Used as |
|---|---|---|
| `Fer-Ricky/originals/fer&Ricky.jpg` | 3840x2160, 3.9 MB | Fer & Ricky cover |
| `Fer-Ricky/originals/WelcomeParty_01_00_10_00.jpg` | 3840x2160, 3.9 MB | not used yet |
| `JulyTyV2/originals/12.jpg` | 3840x2160, 3.0 MB | Julie & Ty cover |
| `JulyTyV2/originals/4.jpg` | 3840x2160, 3.0 MB | not used yet |
| `Gaby&Tono/originals/Highlightsedit2_01_00_53_00.jpg` | 3840x2160, 4.3 MB | Gaby & Toño cover |
| `Domi&Tavo/originals/TeaserDomi&Tavo_01_00_44_16.jpg` | 1920x1080, 1.0 MB | Domi & Tavo cover |
| `Domi&Tavo/originals/TeaserDomi&Tavo_01_00_10_01.jpg` | 1920x1080, 1.1 MB | not used yet |

One more is under `img/assets/places/`: `places/originals/SelectsBodaDimi_03_37_11_10.jpg`
(3840x2160, 5.0 MB), the Valle de Guadalupe card in "Around the world". It replaced
`places/VDG.webp`, which is still in the Space. A smaller 2400x1350 copy of the same
frame already existed as `Fer-Ricky/SelectsBodaDimi_03_37_11_10.jpg`.

## Gaby & Toño gallery originals added on 2026-12-30

The Gaby & Toño gallery uses 47 full-quality JPG frames (3840x2160, 180,817,758
bytes in all), with no resizing or compression. They are in the Space under
`img/assets/wedingDetails/Gaby&Tono/gallery/` and in the Desktop folder under
`assets/wedingDetails/Gaby&Tono/gallery/`, checked file by file by size and
checksum. Like the cover originals, they have **no copy in git history**; they
came from a download named `gabyandtono-photo-download-1of1`.

With them the Space held 1,069 files, 883,511,772 bytes.

### Old compressed Gaby & Toño photos deleted from the Space on 2026-12-30

Once the new gallery was live, 69 old compressed files were deleted from the
Space under `img/assets/wedingDetails/Gaby&Tono/`: `1.webp` to `26.webp`
except 8 and 12 (24 files), and `1.jpg` to `45.jpg` (45 files, used by no
page). The Space now holds 1,000 files, 875,976,940 bytes.

They are **not** lost: all 69 are still in the Desktop folder and in git
history at `2a6cd99`. From this point the Desktop folder and git history hold
files the Space does not, so the three copies are no longer identical.

Kept in the Space for that wedding: `8.webp` and `12.webp` (poster images of
the two films further down the page), `Hero.webp` and `Hero.jpg`, both
`gaby-tonio-portada` files, `Testimonial.jpg`, the two PNGs, `gallery/` and
`originals/`.

## Fer & Ricky gallery originals added on 2026-12-30

The Fer & Ricky gallery uses 83 full-quality JPG frames (3840x2160, 306,261,877
bytes in all), with no resizing or compression: 60 from the wedding and
welcome party and 23 from the cowboy-themed party (`VideoVaqueros_*`). They are
in the Space under `img/assets/wedingDetails/Fer-Ricky/gallery/` and in the
Desktop folder under `assets/wedingDetails/Fer-Ricky/gallery/`, checked file by
file by size and checksum. They have **no copy in git history**; they came
from a download named `ferandricky-photo-download-1of1` (folders `Frames` and
`Frames_Torna`). One name has an accent, `Viñedos.jpg`, stored in NFC form.

With them the Space holds 1,083 files, 1,182,238,817 bytes.

The page still uses three old compressed files outside the gallery:
`TeaserEdit_01_00_27_12.webp` (opening image) and `TeaserEdit_01_00_06_00.webp`
and `TeaserEdit_01_00_22_20.webp` (film posters).

## Domi & Tavo gallery originals added on 2026-12-30

The Domi & Tavo gallery uses 64 original JPG frames (1920x1080, 69,117,050
bytes in all), with no resizing or compression: 39 from the civil ceremony and
25 from the wedding. They are in the Space under
`img/assets/wedingDetails/Domi&Tavo/gallery/` and in the Desktop folder under
`assets/wedingDetails/Domi&Tavo/gallery/`, checked file by file by size and
checksum. They have **no copy in git history**; they came from a download
named `domiandtavo-photo-download-1of1` (folders `Civil_Frames` and
`Wedding_Frames`).

With them the Space holds 1,147 files, 1,251,355,867 bytes.

The page still uses two old compressed files outside the gallery: `Hero.webp`
(opening image) and `8.webp` (film poster). The home page still uses
`Testimonial.webp`.

The previous covers (`Fer-Ricky/Fer-Ricky.webp`, `JulyTyV2/1.webp`,
`Gaby&Tono/gaby-tonio-portada.webp`, `Domi&Tavo/Domi&Tavo.webp`) are still in
the Space.

## Old Fer & Ricky and Domi & Tavo photos removed on 2026-12-30

Once both galleries were live on the originals, the old files directly under
each wedding's folder in the Space were deleted: 71 under
`img/assets/wedingDetails/Fer-Ricky/` and 67 under
`img/assets/wedingDetails/Domi&Tavo/` (138 files, 108,275,309 bytes).

Before deleting, each of the 138 was confirmed to be in the Desktop folder
with the same size and checksum, and in git history at commit `2a6cd99` under
`public/img/assets/wedingDetails/`. So they can be recovered from either
place.

Kept in the Space because pages still use them:

- `Fer-Ricky/`: `TeaserEdit_01_00_27_12.webp`, `TeaserEdit_01_00_06_00.webp`,
  `TeaserEdit_01_00_22_20.webp`, plus `gallery/` (83) and `originals/` (2).
- `Domi&Tavo/`: `Hero.webp`, `8.webp`, `Testimonial.webp`, plus `gallery/`
  (64) and `originals/` (2).

The Space now holds 1,009 files, 1,143,080,558 bytes.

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
