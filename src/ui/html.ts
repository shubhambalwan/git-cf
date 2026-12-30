const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "`": "&#96;",
};

export function esc(s: string): string {
  return s.replace(/[&<>"'`]/g, (c) => ESCAPES[c]);
}

/** Repo name as a URL path — namespaced slashes stay separators. */
export function repoUrl(repo: string): string {
  return repo.split("/").map(encodeURIComponent).join("/");
}

/** Repo name as a filename stem. */
export function repoBase(repo: string): string {
  return repo.slice(repo.lastIndexOf("/") + 1);
}

/** cgit-style relative age. */
export function age(unixSecs: number): string {
  if (!unixSecs) return "";

  const secs = Math.max(
    0,
    Math.floor(Date.now() / 1000) - unixSecs
  );

  const fmt = (n: number, unit: string, cls: string) =>
    `<span class='age-${cls}'>${n} ${unit}${n === 1 ? "" : unit.endsWith(".") ? "" : "s"}</span>`;

  if (secs < 3600)
    return fmt(Math.max(1, Math.floor(secs / 60)), "min.", "mins");

  if (secs < 24 * 3600)
    return fmt(Math.floor(secs / 3600), "hour", "hours");

  if (secs < 7 * 24 * 3600)
    return fmt(Math.floor(secs / (24 * 3600)), "day", "days");

  if (secs < 31 * 24 * 3600)
    return fmt(Math.floor(secs / (7 * 24 * 3600)), "week", "weeks");

  if (secs < 365 * 24 * 3600)
    return fmt(Math.floor(secs / (30 * 24 * 3600)), "month", "months");

  return fmt(Math.floor(secs / (365 * 24 * 3600)), "year", "years");
}

export function fmtDate(unixSecs: number, tz: string): string {
  const d = new Date(unixSecs * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ` +
    `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} ${tz}`
  );
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** RFC 2822 date in the person's own timezone. */
export function fmtDate2822(unixSecs: number, tz: string): string {
  const offMin =
    (parseInt(tz.slice(0, 3), 10) || 0) * 60 +
    (parseInt(tz.slice(0, 1) + tz.slice(3), 10) || 0);

  const d = new Date((unixSecs + offMin * 60) * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()} ` +
    `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} ${tz}`
  );
}

export interface SearchOpts {
  action: string;
  query?: string;
  searchType?: string;
  ref?: string;
  options?: { value: string; label: string }[];
}

export interface LayoutOpts {
  site: string;
  siteDesc: string;
  title: string;
  repo?: string;
  sub: string;
  tab?: string;
  ref?: string;
  pathBar?: string;
  hasAbout?: boolean;
  branches?: string[];
  formAction?: string;
  tabSearch?: SearchOpts;
  body: string;
}

/**
 * Shared cgit-style HTML layout.
 * Text-only header: no logo, favicon, or image assets.
 */
export function layout(o: LayoutOpts): string {
  const r = o.repo ? `/${repoUrl(o.repo)}` : "";
  const q = o.ref ? `?h=${encodeURIComponent(o.ref)}` : "";

  const tabs: [string, string][] = o.repo
    ? [
        ...(o.hasAbout
          ? [["about", `${r}/about/${q}`] as [string, string]]
          : []),
        ["summary", `${r}/${q}`],
        ["refs", `${r}/refs/${q}`],
        ["log", `${r}/log/${q}`],
        ["tree", `${r}/tree/${q}`],
        ["commit", `${r}/commit/${q}`],
        ["diff", `${r}/diff/${q}`],
        ["stats", `${r}/stats/${q}`],
      ]
    : [["index", "/"]];

  const tabHtml = tabs
    .map(([id, href]) => {
      const active = id === o.tab ? " class='active'" : "";
      return `<a${active} href='${href}'>${id}</a>`;
    })
    .join("");

  const tabSearchHtml = o.tabSearch
    ? `<form method='get' action='${esc(o.tabSearch.action)}'>
        ${o.tabSearch.ref ? `<input type='hidden' name='h' value='${esc(o.tabSearch.ref)}'/>` : ""}
        ${
          o.tabSearch.options && o.tabSearch.options.length
            ? `<select name='qt'>
                ${o.tabSearch.options
                  .map(
                    (opt) =>
                      `<option value='${esc(opt.value)}'${
                        opt.value === o.tabSearch?.searchType ? " selected='selected'" : ""
                      }>${esc(opt.label)}</option>`
                  )
                  .join("")}
              </select>`
            : ""
        }
        <input type='search' name='q' value='${esc(o.tabSearch.query ?? "")}'/>
        <input type='submit' value='search'/>
      </form>`
    : "";

  const crumb = o.repo
    ? ` : <a title='${esc(o.repo)}' href='${r}/'>${esc(o.repo)}</a>`
    : "";

  const switcher =
    o.repo && o.branches && o.branches.length
      ? `<td class='form'>
          <form method='get' action='${esc(o.formAction ?? `${r}/`)}'>
            <select name='h'>
              ${o.branches
                .map(
                  (b) =>
                    `<option value='${esc(b)}'${b === o.ref ? " selected='selected'" : ""}>${esc(b)}</option>`
                )
                .join("")}
            </select>
            <input type='submit' value='switch'/>
          </form>
        </td>`
      : "";

  const atom = o.repo
    ? `<link rel='alternate' title='Atom feed' href='${r}/atom/${q}' type='application/atom+xml'/>`
    : "";

  const headerDescription = o.sub || o.siteDesc;

  return `<!DOCTYPE html>
<html lang='en'>
<head>
<title>${esc(o.title)}</title>
<meta name='generator' content='durable-git'/>
<meta name='viewport' content='width=device-width, initial-scale=1'/>
<link rel='stylesheet' type='text/css' href='/cgit.css'/>
${atom}
</head>
<body>

<div id='cgit'>

<table id='header'>
<tr>
<td class='main'>
<a href='/'>${esc(o.site)}</a>${crumb}
</td>
${switcher || "<td></td>"}
</tr>
<tr>
  <td class='sub'>${esc(headerDescription)}</td>
  <td class='sub right'>
    <a class='tangled-link'
       href='https://tangled.org/shubhambalwan.tngl.sh'
       target='_blank'
       rel='noopener noreferrer'
       aria-label='Tangled profile'>
      <svg class='tangled-icon' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
        <path d='M7.2 7.2c2.1-2.1 5.5-2.1 7.6 0l2 2c2.1 2.1 2.1 5.5 0 7.6s-5.5 2.1-7.6 0l-2-2c-2.1-2.1-2.1-5.5 0-7.6Z' stroke='currentColor' stroke-width='2' stroke-linecap='round'/>
        <path d='m8.1 15.9 7.8-7.8M6.2 12h3.1m5.4 0h3.1' stroke='currentColor' stroke-width='2' stroke-linecap='round'/>
      </svg>
      Tangled
    </a>

    <a class='github-link'
       href='https://github.com/shubhambalwan'
       target='_blank'
       rel='noopener noreferrer'
       aria-label='GitHub profile'>
      <svg viewBox='0 0 24 24' aria-hidden='true'>
        <path fill='currentColor' d='M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.06 3.05 1.47.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z'/>
      </svg>
      GitHub
    </a>
  </td> 
</tr>
</table>

<table class='tabs'>
<tr>
<td>${tabHtml}</td>
<td class='form' id='tab-search-cell'>${tabSearchHtml}</td>
</tr>
</table>

${o.pathBar ? `<div class='path'>${o.pathBar}</div>` : ""}

<div class='content'>
${o.body}
</div>

<div class='footer'>
generated by <a href='https://github.com/shubhambalwan/git-cf'>git-cf</a>
</div>

</div>
<script>
(() => {
  const cell = document.getElementById('tab-search-cell');
  if (!cell || cell.children.length > 0) return;
  const form = document.querySelector('.content form input[name="q"]')?.closest('form');
  if (form) cell.appendChild(form);
})();
</script>
</body>
</html>
`;
}

const CSP =
  "default-src 'none'; img-src 'self' https: data:; style-src 'self' 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'";

export function htmlResponse(
  html: string,
  status = 200
): Response {
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-security-policy": CSP,
      "x-content-type-options": "nosniff",
      "referrer-policy": "no-referrer",
      "x-frame-options": "DENY",
    },
  });
}

export function errorPage(
  o: Omit<LayoutOpts, "body">,
  msg: string,
  status = 404
): Response {
  return htmlResponse(
    layout({
      ...o,
      body: `<div class='error'>${esc(msg)}</div>`,
    }),
    status
  );
}


