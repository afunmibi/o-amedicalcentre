# Deployment Guide — O & A Medical Centre

This is the end-to-end guide for putting the site online on cPanel, including
the database, media, storage link, HTTPS and the cron jobs.

The examples assume:

| Item | Value |
| --- | --- |
| Domain | `oandamedicalcentre.com` |
| cPanel user | `ozonduco` |
| App folder | `/home/ozonduco/oandamedicalcentre_app` |
| Web root | `/home/ozonduco/public_html` (or the app's `public/` folder) |

If your cPanel username or paths differ, replace `ozonduco` and
`oandamedicalcentre_app` everywhere below.

---

## 1. What is in the package

Build the packages on your computer first:

```powershell
.\package.ps1
```

This creates two files in `deploy\`:

| File | Contents | Upload to |
| --- | --- | --- |
| `oa-medical-centre-app.zip` | Laravel app, `vendor/`, built React site, images, `.env.production.example` | The app folder (`oandamedicalcentre_app`) |
| `media-videos.zip` | The four large community-service videos (already compressed) | `.../public/images/community-services/videos/` |

The app zip deliberately **does not** contain:

- `.env` or `.env.bak` (secrets)
- `storage/logs`, framework caches or sessions
- `public/storage` (recreated on the server)
- the large videos in `public/images/community-services/videos/`

The small `testimony.mp4` (about 9.5 MB) is inside the app zip under
`public/images/community-services/testimony/`.

---

## 2. Server requirements

- **PHP 8.3 or newer** (8.3 / 8.4)
- **MySQL 8** or **MariaDB 10.6+**
- PHP extensions: `openssl`, `pdo`, `pdo_mysql`, `mbstring`, `tokenizer`,
  `xml`, `ctype`, `json`, `bcmath`, `fileinfo`, `curl`, `gd`, `zip`
- About **1 GB** of free disk space
- cPanel access with **MySQL Databases**, **Cron Jobs**, **File Manager** and,
  ideally, **Terminal**
- **Composer is not required** — `vendor/` is included in the app zip
- `ffmpeg` is optional. It is only used to compress videos uploaded through the
  dashboard. Without it, uploads are stored unchanged.

---

## 3. Before you start

1. **Back up the current site** (cPanel → Backup Wizard, or download
   `public_html` and the database).
2. **Back up the current database** (phpMyAdmin → Export).
3. If the site is already live and has dashboard content, do **not** import a
   whole local database over it. See
   [Section 10](#10-carousel-community-media-and-the-database).

---

## 4. Choose the folder layout

### Option A — point the domain at the app's `public/` folder (recommended)

```text
/home/ozonduco/
└── oandamedicalcentre_app/
    ├── app/
    ├── bootstrap/
    ├── config/
    ├── database/
    ├── public/          <-- document root points here
    ├── resources/
    ├── routes/
    ├── storage/
    ├── vendor/
    ├── artisan
    └── .env
```

In cPanel → **Domains**, set the document root for
`oandamedicalcentre.com` to:

```text
/home/ozonduco/oandamedicalcentre_app/public
```

This is the cleanest layout: `.env`, `app/`, `vendor/` and `storage/` are all
outside the web root, and `php artisan storage:link` works normally.

> On some hosts the **primary** domain cannot have its document root changed.
> If the field is locked, use Option B.

### Option B — keep `public_html` as the web root

```text
/home/ozonduco/
├── oandamedicalcentre_app/     (full app; .env lives here)
└── public_html/                (contents of oandamedicalcentre_app/public)
```

You copy `oandamedicalcentre_app/public/*` into `public_html/` and edit
`public_html/index.php` so it points at the app folder. The exact edit is in
[Section 6](#6-point-the-web-root-at-the-app-option-b-only).

---

## 5. Create the database

1. cPanel → **MySQL Databases**.
2. Create a database, for example `ozonduco_oandamedicalcentre`.
3. Create a database user with a strong password.
4. Add the user to the database with **ALL PRIVILEGES**.
5. Write down the **full** names, including the cPanel prefix:

```text
DB_DATABASE=ozonduco_oandamedicalcentre
DB_USERNAME=ozonduco_oa
DB_PASSWORD=your-strong-password
```

If you are migrating an existing site, import the old database now with
phpMyAdmin (**Import** → choose the `.sql` file). Otherwise leave it empty;
the migrations will create the tables.

---

## 6. Upload and extract the app

1. cPanel → **File Manager** → `/home/ozonduco/`.
2. Create a folder named `oandamedicalcentre_app`.
3. **Open** that folder, then upload `oa-medical-centre-app.zip` **inside it**.
4. Right-click the zip and **Extract** into the current folder
   (`oandamedicalcentre_app`). Do not extract it in `/home/ozonduco/`, or the
   whole app will be unpacked into your home directory.
5. Delete the zip afterwards.

The zip's top level is the Laravel project (`app/`, `public/`, `vendor/`,
`artisan`, ...), so after extraction you should have:

```text
/home/ozonduco/oandamedicalcentre_app/artisan
/home/ozonduco/oandamedicalcentre_app/public/index.php
/home/ozonduco/oandamedicalcentre_app/vendor/autoload.php
```

If you have Terminal, the equivalent is:

```bash
cd ~
unzip oandamedicalcentre_app/oa-medical-centre-app.zip -d oandamedicalcentre_app
```

> **Show hidden files.** In File Manager → **Settings**, tick **Show Hidden
> Files** and save. Otherwise `.env.production.example`, `public/.htaccess` and
> the other dotfiles are invisible, and the site will fail in confusing ways.
>
> If File Manager refuses a 52 MB upload, upload the zip over FTP into
> `oandamedicalcentre_app` and extract it there.

---

## 7. Upload the videos

The large videos are in `media-videos.zip`. Its top-level folder is
`compressed/`, so create the `videos/` folder and extract the zip **inside**
it:

```bash
mkdir -p ~/oandamedicalcentre_app/public/images/community-services/videos
cd ~/oandamedicalcentre_app/public/images/community-services/videos
unzip ~/media-videos.zip
```

In File Manager, create the `videos` folder inside `community-services/`
first, then upload `media-videos.zip` into it and click **Extract**.

Result:

```text
.../videos/compressed/IMG_7327.mp4
.../videos/compressed/IMG_7328.mp4
.../videos/compressed/IMG_7353.mp4
.../videos/compressed/IMG_7434.mp4
```

If File Manager is easier, upload `media-videos.zip` into that `videos/`
folder and click **Extract**. The videos can also be uploaded by FTP; this is
usually faster and avoids cPanel's upload limits.

`testimony.mp4` is already in the app zip under `community-services/testimony/`.

---

## 8. Create the `.env` file

```bash
cd ~/oandamedicalcentre_app
cp .env.production.example .env
```

Edit `.env` (File Manager → right-click → Edit, or `nano .env`) and set:

```dotenv
APP_NAME="O & A Medical Centre"
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://oandamedicalcentre.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ozonduco_oandamedicalcentre
DB_USERNAME=ozonduco_oa
DB_PASSWORD=your-strong-password

FILESYSTEM_DISK=public
QUEUE_CONNECTION=database

MAIL_MAILER=smtp
MAIL_SCHEME=smtps
MAIL_HOST=mail.oandamedicalcentre.com
MAIL_PORT=465
MAIL_USERNAME=info@oandamedicalcentre.com
MAIL_PASSWORD=your-email-password
MAIL_FROM_ADDRESS=info@oandamedicalcentre.com
MAIL_FROM_NAME="${APP_NAME}"

LOG_CHANNEL=stack
LOG_LEVEL=error
```

Then generate the application key:

```bash
php artisan key:generate
```

> Never upload your local `.env`. It contains local/development secrets and
> usually has `APP_DEBUG=true` and `MAIL_MAILER=log`.

> If the host uses a socket for MySQL, set `DB_SOCKET` instead of
> `DB_HOST`/`DB_PORT`. Your host's cPanel → MySQL page shows the correct
> values.

---

## 9. Point the web root at the app

### Option A — document root is the app's `public/`

Set the document root in cPanel → Domains to:

```text
/home/ozonduco/oandamedicalcentre_app/public
```

No file edits are needed. Continue to [Section 10](#10-storage-link-and-permissions).

### Option B — copy `public/` into `public_html/`

```bash
cd ~
cp -R oandamedicalcentre_app/public/. public_html/
```

Edit `~/public_html/index.php` and change the three paths near the top:

```php
if (file_exists($maintenance = __DIR__.'/../oandamedicalcentre_app/storage/framework/maintenance.php')) {
    require $maintenance;
}

require __DIR__.'/../oandamedicalcentre_app/vendor/autoload.php';

$app = require_once __DIR__.'/../oandamedicalcentre_app/bootstrap/app.php';
```

The rest of `index.php` stays the same.

> If the app folder is not a sibling of `public_html`, adjust the `../`
> prefix to the correct absolute path.

---

## 10. Storage link and permissions

The app stores uploaded images and videos on the `public` disk
(`storage/app/public`) and serves them through `/storage/...`. That requires a
symlink.

### Option A — document root is `app/public`

```bash
cd ~/oandamedicalcentre_app
php artisan storage:link
```

This creates `public/storage` → `storage/app/public`.

### Option B — `public_html`

`php artisan storage:link` would create the link inside the app's own
`public/`, not inside `public_html/`. Create it manually:

```bash
ln -s ~/oandamedicalcentre_app/storage/app/public ~/public_html/storage
```

If you do not have Terminal, create a temporary file
`public_html/link-storage.php`:

```php
<?php
$target = '/home/ozonduco/oandamedicalcentre_app/storage/app/public';
$link   = __DIR__.'/storage';

if (!file_exists($link)) {
    symlink($target, $link);
}

echo is_link($link) ? 'OK' : 'FAILED';
```

Visit `https://oandamedicalcentre.com/link-storage.php`, confirm it prints
`OK`, then **delete the file**.

### Permissions

```bash
cd ~/oandamedicalcentre_app
chmod -R 775 storage bootstrap/cache
```

On stricter hosts use `755` for folders and `644` for files. The important
parts are that PHP can write to:

```text
storage/
storage/app/
storage/app/public/
storage/framework/
storage/framework/cache/
storage/framework/sessions/
storage/framework/views/
storage/logs/
bootstrap/cache/
```

---

## 11. Run the database migrations

```bash
cd ~/oandamedicalcentre_app
php artisan migrate --force
```

This creates all tables on a fresh database, or applies the pending
gallery/video migrations on an existing one.

If you imported a full database dump, Laravel will skip the migrations that
are already recorded in the `migrations` table.

---

## 12. Seed the content (optional)

These two seeders are safe to run on a live site:

```bash
php artisan db:seed --class=HeroSlidesSeeder --force
php artisan db:seed --class=CommunityServiceSeeder --force
```

- `HeroSlidesSeeder` sets the 15 carousel images from
  `public/images/caroysel/`. It **only** changes the slides if they are empty
  or still use the old `hero-1.jpg` / `hero-2.jpg` placeholders. Customised
  slides are left alone.
- `CommunityServiceSeeder` adds the 12 community-service events (including the
  outreach with its 24 gallery images and 5 videos) if a service with the same
  title does not already exist. It never overwrites dashboard edits.

> Do **not** run `php artisan db:seed` without a class on a live site. The
> default `DatabaseSeeder` creates demo patients, doctors and an admin account
> with the password `password`. Use it only on a brand-new staging database,
> then change every password immediately.
>
> If you need an admin account on a fresh database, run the full seeder once,
> log in, change the password, and remove the demo users.

### Creating just an admin account (fresh database)

The two content seeders above do **not** create a login. On a brand-new
database, create one admin explicitly (the model hashes the password):

```bash
cd ~/oandamedicalcentre_app
php artisan tinker
```

```php
\App\Models\User::updateOrCreate(
    ['email' => 'admin@oandamedicalcentre.com'],
    ['name' => 'Administrator', 'password' => 'ChangeThisNow123!',
     'role' => 'admin', 'is_active' => true]
);
exit
```

Or as a single command:

```bash
php artisan tinker --execute="\App\Models\User::updateOrCreate(['email'=>'admin@oandamedicalcentre.com'],['name'=>'Administrator','password'=>'ChangeThisNow123!','role'=>'admin','is_active'=>true]);"
```

Log in at `/dashboard` and change that password immediately. Skip this if the
live database already has its own admin user.

---

## 13. Build the caches

Run this **after** `.env` is final:

```bash
cd ~/oandamedicalcentre_app
php artisan optimize:clear
php artisan optimize
```

`php artisan optimize` caches the config, routes, events and views. If you
later change `.env` or any config file, run:

```bash
php artisan optimize:clear
php artisan optimize
```

> Do not copy `bootstrap/cache/config.php` from your computer. It contains
> your local environment. The package already excludes it.

---

## 14. Cron jobs (required)

cPanel → **Cron Jobs** → **Add New Cron Job**.

### 14.1 Laravel scheduler — every minute

| Field | Value |
| --- | --- |
| Common Settings | `Once Per Minute (* * * * *)` |
| Command | see below |

The app lives in `~/public_html/oandamedicalcentre.com`. Using `$HOME` in the
command keeps the job working if the account is ever moved between `/home`
and `/home2` — one of the most common reasons a previously working cron
silently stops. If your host does not expand `$HOME` inside cron, replace it
with the absolute path printed by `echo $HOME`.

```bash
* * * * * /usr/local/bin/php "$HOME/public_html/oandamedicalcentre.com/artisan" schedule:run --whisper >> "$HOME/public_html/oandamedicalcentre.com/storage/logs/scheduler.log" 2>&1
```

`--whisper` suppresses the `No scheduled commands are ready to run.` line, so the
log does not grow by a few MB every day between weekly runs.

This runs the weekly RSS import:

- **`rss:import`** — every Friday at **20:00 Africa/Lagos**
  (defined in `backend/routes/console.php`)

Before the first run, open **Dashboard → RSS Sources** and make sure at least
one source is active. If there are none, the command reports
`No active RSS sources found.` and imports nothing.

`php artisan schedule:list` may display `0 19 * * 5` because the CLI shows
times in the app timezone (UTC). That is **20:00 Lagos**, not 19:00.

The importer de-duplicates by the original feed URL (or by title + source name
when a feed has no link), so the same article is not imported every week.

If `/usr/local/bin/php` is not the right binary, find the correct path with:

```bash
which php
# or check cPanel → Select PHP Version
```

Common alternatives:

```text
/opt/cpanel/ea-php83/root/usr/bin/php
/opt/alt/php83/usr/bin/php
```

Some hosts only allow 5-minute cron intervals. Use every minute if possible:
the Friday task is only due during the 20:00 minute, so a 5-minute schedule
can miss it. If the host forces 5-minute intervals, use a direct weekly cron
job instead (see section 24).

### 14.2 Queue worker — every minute (for video compression)

Dashboard video uploads dispatch a background job. The job needs a worker:

```bash
* * * * * /usr/local/bin/php "$HOME/public_html/oandamedicalcentre.com/artisan" queue:work --stop-when-empty --tries=1 --timeout=3600 >> "$HOME/public_html/oandamedicalcentre.com/storage/logs/queue.log" 2>&1
```

`--stop-when-empty` makes the worker exit after it finishes the pending jobs,
so it is safe to start it every minute from cron. `--timeout=3600` allows a
long video to finish. Shared hosts may still kill long processes; if that
happens, compress large videos on your computer before uploading.

If `ffmpeg` is not installed on the server, the job logs a warning and keeps
the original upload. Check with:

```bash
ffmpeg -version
```

### 14.3 Verify the cron jobs

```bash
cd ~/public_html/oandamedicalcentre.com
php -v                       # must be 8.3+
php artisan --version
php artisan schedule:list    # expect: 0 19 * * 5  rss:import
php artisan schedule:run -v
php artisan rss:import -v    # forces an import now (up to 4 new posts)
php artisan queue:work --stop-when-empty
```

Also check:

```text
storage/logs/laravel.log
storage/logs/queue.log
```

If the cron job produces no output, make sure the command uses the **absolute**
PHP path and the **absolute** `artisan` path, and that the file is executable.

#### Is cron itself running?

Add this temporary job, wait two minutes, then delete it:

```bash
* * * * * date >> $HOME/cron-heartbeat.log 2>&1
```

```bash
cat ~/cron-heartbeat.log   # new line every minute = cron works
```

- **No lines:** the cron entry is missing, disabled, uses the wrong account, or
  the interval is not every minute. Re-add both jobs from section 14.
- **Lines appear but no posts are imported:** cron works; the Laravel command
  is failing. Run the exact cron command in Terminal/SSH and read the error.

#### Cron error → cause

| Error / symptom | Cause | Fix |
| --- | --- | --- |
| `Could not open input file: .../artisan` | wrong path, or the home folder moved (`/home` ↔ `/home2`) | use the `$HOME` command from section 14.1 |
| `php: command not found`, or a syntax error / `requires PHP 8.3` | default CLI PHP changed or is too old | use the versioned binary, e.g. `/opt/cpanel/ea-php83/root/usr/bin/php` |
| `No such file or directory` for the `>>` log file | `storage/logs` is missing | `mkdir -p ~/public_html/oandamedicalcentre.com/storage/logs` |
| `SQLSTATE ... Access denied` | `.env` database credentials changed | fix `.env`, then `php artisan optimize:clear` |
| `Base table or view not found: ... cache_locks` | database restored without running migrations | `php artisan migrate --force` |
| Job runs, log shows `Failed to fetch: HTTP 403` | the feed blocks the server IP | test with `curl -I <feed_url>` from the server |
| Job removed after a host migration / plan change | cPanel cron entries do not always survive a move | re-add both jobs |

If the scheduler reports a lock, clear it with `php artisan schedule:clear-cache`.

> A weekly job only runs during its exact due minute (Friday 20:00 Lagos), so
> `schedule:run` prints `No scheduled commands are ready to run.` on every other
> day. That is normal — use `php artisan rss:import -v` to test immediately.

---

## 15. HTTPS

1. cPanel → **SSL/TLS Status** → **Run AutoSSL** (or install your
   certificate).
2. Enable **Force HTTPS Redirect** in cPanel → Domains.
3. If you prefer `.htaccess`, add this **before** the Laravel rewrite rules in
   `public/.htaccess` (or `public_html/.htaccess`):

```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

4. Set these in `.env` once HTTPS works:

```dotenv
SESSION_SECURE_COOKIE=true
```

Then re-run `php artisan optimize:clear` and `php artisan optimize`.

---

## 16. Verify the site

Open these and confirm:

- [ ] `https://oandamedicalcentre.com` — home page loads
- [ ] The carousel cycles through the 15 `caroysel` images
- [ ] `https://oandamedicalcentre.com/favicon.ico` — returns `200`
- [ ] `https://oandamedicalcentre.com/favicon-32.png` — returns `200`
- [ ] `https://oandamedicalcentre.com/apple-touch-icon.png` — returns `200`
- [ ] Logo appears in the header and footer (`/images/logo.jpg`)
- [ ] Open a community service detail page — gallery images and videos play
- [ ] Log in at `/dashboard` (or `/login`) with the admin account
- [ ] **Website Content → Hero Section** shows the 15 slides and saves
- [ ] **Community Services** shows the 12 events and their gallery/videos
- [ ] Upload a test image — it should be resized/compressed
- [ ] Upload a small video — after cron runs, check `storage/logs/queue.log`
- [ ] Submit the contact form — the email arrives (check spam)
- [ ] Refresh a deep link (for example `/about`) — no 404

---

## 17. Carousel, community media and the database

The dashboard settings are stored in **MySQL**, not in the code:

| Setting | Table | Notes |
| --- | --- | --- |
| Carousel slides | `site_contents` (`section = 'hero'`) | `content.slides[]` with `image`, `title`, `subtitle` |
| Community services | `community_services` | `gallery_images` and `gallery_videos` are JSON arrays |

The 15 carousel images are in `public/images/caroysel/`. `logo.jpg` is also in
that folder for convenience, but it is **not** one of the slides.

The community outreach event uses:

```text
public/images/community-services/               (24 gallery images)
public/images/community-services/videos/compressed/  (4 large videos)
public/images/community-services/testimony/     (1 testimony video)
```

### Moving dashboard content from local to live

If the live database already has content, export **only** the tables you want
to move and import them with phpMyAdmin. For example, on your computer:

```bash
mysqldump -u DB_USER -p DB_NAME site_contents community_services > content.sql
```

Then in cPanel → phpMyAdmin → **Import**, choose `content.sql`.

> Importing replaces the existing rows in those tables. Export the live tables
> first if you are not sure.

If the live database is empty, the two seeders in
[Section 12](#12-seed-the-content-optional) are the simplest way to populate it.

---

## 18. Media compression

### On dashboard upload

- **Images** are re-encoded with PHP GD: longest side capped at 1600 px,
  JPEG/WebP quality 82. This happens automatically in
  `app/Support/MediaCompressor.php`.
- **Videos** are stored immediately and queued for `ffmpeg` compression:
  720p (short side), H.264, CRF 28, AAC 96 kbps, `+faststart`.
  This happens in `app/Jobs/CompressVideo.php` and needs the queue worker from
  [Section 14.2](#142-queue-worker--every-minute-for-video-compression).
- The dashboard accepts videos up to 500 MB, but the real limit is the host's
  PHP settings.

The media shipped in this package has already been compressed:

| Video | Before | After |
| --- | --- | --- |
| `IMG_7327.mp4` | 395 MB | ~132 MB |
| `IMG_7328.mp4` | 66 MB | ~27 MB |
| `IMG_7353.mp4` | 5 MB | ~2.3 MB |
| `IMG_7434.mp4` | 8.5 MB | ~3.6 MB |
| `testimony.mp4` | 9.5 MB | unchanged (already small) |

The gallery images were also re-encoded (roughly 40–60% smaller).

### PHP upload limits

If dashboard uploads fail, raise these in cPanel → **MultiPHP INI Editor**
(or ask the host):

```ini
upload_max_filesize = 512M
post_max_size = 512M
max_execution_time = 300
max_input_time = 300
memory_limit = 512M
```

For very large videos, upload them by FTP into
`public/images/community-services/videos/` and add the URL to the service in
the dashboard instead of using the browser uploader.

---

## 19. Logo and favicon

| Asset | Location | Used by |
| --- | --- | --- |
| Logo | `public/images/logo.jpg` | Header, footer, emails |
| Carousel copy of logo | `public/images/caroysel/logo.jpg` | Kept with the carousel images, not used as a slide |
| Favicon (ICO) | `public/favicon.ico` | Browsers, `/favicon.ico` |
| Favicon 32×32 | `public/favicon-32.png` | `<link rel="icon">` |
| Favicon 192×192 | `public/favicon-192.png` | `<link rel="icon">`, PWA |
| Apple touch icon | `public/apple-touch-icon.png` | iOS home screen |

`index.html` links the PNG/ICO icons. The old purple `favicon.svg` is unused.

If you change the logo, regenerate the icons:

```bash
php scripts/make-favicons.php .
```

Then rebuild the frontend:

```powershell
.\deploy.ps1
```

or:

```bash
npm run build
```

and re-upload the built files.

---

## 20. Updating the site later

### On your computer

```powershell
.\package.ps1
```

This rebuilds the frontend, copies it into `backend/public`, and recreates the
two zips.

### On the server

1. Back up `.env` and `storage/app/public/`.
2. Upload the new `oa-medical-centre-app.zip` and extract it over
   `oandamedicalcentre_app/`. Do **not** overwrite `.env`.
3. If there are new videos, extract `media-videos.zip` into
   `.../public/images/community-services/videos/`.
4. Run:

```bash
cd ~/oandamedicalcentre_app
php artisan migrate --force
php artisan optimize:clear
php artisan optimize
```

5. If you use the `public_html` layout (Option B), copy the new `public/`
   contents into `public_html/` again and re-apply the `index.php` path edit.
6. Hard-refresh the browser (`Ctrl+F5`). The built asset filenames are hashed,
   so old cached files should not be an issue.

If a long-running queue worker is used (instead of the per-minute
`--stop-when-empty` cron), run `php artisan queue:restart` after deploying.

---

## 21. Security checklist

- [ ] `APP_ENV=production`
- [ ] `APP_DEBUG=false`
- [ ] `APP_KEY` generated
- [ ] `.env` is outside the web root (Option A) or protected (Option B)
- [ ] No `.env.bak`, `.env.backup` or local `.env` on the server
- [ ] `MAIL_MAILER=smtp` with a real mailbox (not `log`)
- [ ] Admin password changed from the default `password`
- [ ] Demo users removed from a production database
- [ ] HTTPS enabled and forced
- [ ] `storage/` and `bootstrap/cache/` writable, everything else not
- [ ] `public/storage` symlink exists
- [ ] Database and site backups scheduled
- [ ] Google Analytics ID replaced (the placeholder block in `index.html` is
      commented out)

---

## 22. Troubleshooting

### 500 error / white page

Check:

```bash
tail -n 100 ~/oandamedicalcentre_app/storage/logs/laravel.log
```

Common causes:

- `storage/` or `bootstrap/cache/` not writable
- missing `APP_KEY`
- wrong database credentials in `.env`
- a cached config from another environment
  (`php artisan optimize:clear`)

### The home page loads but CSS/JS is missing

- The document root must be the app's `public/` folder, or `public_html` must
  contain the built `assets/` folder.
- Check that `public/index.html` exists and references `/assets/...`.
- If you use Option B, make sure `public_html/index.php` points at the app
  folder, not at `public_html/../vendor`.

### Images or videos return 404

- Check the file exists under `public/images/...`.
- Check the `public/storage` symlink:
  ```bash
  ls -la public/storage
  ```
  For Option B:
  ```bash
  ls -la ~/public_html/storage
  ```
- Check `FILESYSTEM_DISK=public` in `.env`.
- Re-run `php artisan storage:link`.

### Deep links return 404 on refresh

- `public/.htaccess` must contain the Laravel rewrite rules.
- The SPA route in `routes/web.php` serves `public/index.html`; make sure that
  file exists.
- On Option B, `public_html/.htaccess` must be present.

### Migrations fail

- Confirm PHP is 8.3+ (`php -v`).
- Confirm the database user has ALL PRIVILEGES.
- Use `php artisan migrate --force` in production.
- If a previous failed migration left a table behind, inspect it in
  phpMyAdmin before retrying.

### Cron does not run

- Use the absolute PHP path (`which php`).
- Use the absolute `artisan` path.
- Check the cron email output (cPanel sends it to your account email).
- Test the same command manually in Terminal.
- `php artisan schedule:list` should show the `rss:import` task.

### Queue jobs stay in the table

- Run `php artisan queue:work --stop-when-empty` manually and read the output.
- Check `storage/logs/queue.log`.
- Check the `jobs` table in phpMyAdmin.
- Confirm `QUEUE_CONNECTION=database` and that the `jobs` table exists
  (`php artisan migrate --force`).
- If `ffmpeg` is missing, the job will still complete but leave the video
  unchanged. That is expected.

### Uploads fail

- Raise `upload_max_filesize`, `post_max_size`, `max_execution_time` and
  `memory_limit`.
- Check `storage/logs/laravel.log` for validation or filesystem errors.
- Use FTP for very large videos.

### Favicon does not change

- Check `https://oandamedicalcentre.com/favicon.ico` directly.
- Hard-refresh or clear the browser cache.
- Make sure the rebuild copied `favicon.ico`, `favicon-32.png`,
  `favicon-192.png` and `apple-touch-icon.png` into the web root.

---

## 23. Quick command reference

```bash
cd ~/oandamedicalcentre_app

# Clear and rebuild caches
php artisan optimize:clear
php artisan optimize

# Database
php artisan migrate --force
php artisan db:seed --class=HeroSlidesSeeder --force
php artisan db:seed --class=CommunityServiceSeeder --force

# Storage
php artisan storage:link

# Scheduler / queue
php artisan schedule:list
php artisan schedule:run
php artisan queue:work --stop-when-empty --tries=1 --timeout=3600

# Logs
tail -n 100 storage/logs/laravel.log
tail -n 100 storage/logs/queue.log
```

---

## 24. Cron summary

| Schedule | Command | Purpose |
| --- | --- | --- |
| Every minute | `php artisan schedule:run` | Runs the weekly `rss:import` (Friday 20:00 Africa/Lagos) |
| Every minute | `php artisan queue:work --stop-when-empty --tries=1 --timeout=3600` | Compresses videos uploaded from the dashboard |

Both commands should use the **absolute** PHP path and the **absolute**
`artisan` path, for example:

```cron
* * * * * /usr/local/bin/php "$HOME/public_html/oandamedicalcentre.com/artisan" schedule:run --whisper >> "$HOME/public_html/oandamedicalcentre.com/storage/logs/scheduler.log" 2>&1
* * * * * /usr/local/bin/php "$HOME/public_html/oandamedicalcentre.com/artisan" queue:work --stop-when-empty --tries=1 --timeout=3600 >> "$HOME/public_html/oandamedicalcentre.com/storage/logs/queue.log" 2>&1
```

### Direct weekly blog cron (only if every-minute cron is not available)

Do **not** add this while the `schedule:run` job above is active, or the import
will run twice. Check the server timezone with `date`. If the server is UTC,
this runs at 19:00 UTC = **20:00 Lagos**:

```cron
0 19 * * 5 /usr/local/bin/php "$HOME/public_html/oandamedicalcentre.com/artisan" rss:import >> "$HOME/public_html/oandamedicalcentre.com/storage/logs/rss-import.log" 2>&1
```
