// Old site URLs ended in .php. Netlify redirects can't match "*.php" (a splat only works at the end of a path),
// so any old .php URL not listed in _redirects lands on the 404 page and is sent to the homepage from here.
// On Apache/MilesWeb, .htaccess does this with a real 301 before the page loads.
if (/\.php$/i.test(location.pathname)) location.replace("/");
