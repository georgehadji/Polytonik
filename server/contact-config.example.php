<?php
// Config for public/api/contact.php. Not part of the site build and never uploaded with it.
// On the host, save a copy as polytonik-form/config.php in the home folder, beside public_html (never inside it):
//   /home/<cpanel user>/polytonik-form/config.php
// The handler also keeps its token key and rate counters in that folder.
return [
    // Cloudflare dashboard > Turnstile > the polytonik.co widget > secret key. Keep it out of git.
    'turnstile_secret' => '',
];
