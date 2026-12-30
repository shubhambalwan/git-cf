import { THEME_CSS } from "./themes/selected";

/** Original cgit theme — wrapped for src/ui/style.ts */
export const CSS = `
:root {
  --cl-black:       hsl(140, 1%, 6%);
  --cl-gray-0:      hsl(140, 2%, 8%);
  --cl-gray-1:      hsl(140, 2%, 12%);
  --cl-gray-2:      hsl(140, 4%, 16%);
  --cl-gray-3:      hsl(140, 4%, 24%);
  --cl-gray-4:      hsl(140, 4%, 36%);
  --cl-gray-5:      hsl(140, 4%, 44%);
  --cl-gray-6:      hsl(80, 8%, 52%);
  --cl-gray-7:      hsl(70, 8%, 58%);
  --cl-gray-8:      hsl(60, 16%, 66%);
  --cl-gray-9:      hsl(40, 32%, 78%);
  --cl-gray-10:     hsl(30, 32%, 84%);
  --cl-white:       hsl(26, 64%, 88%);
  --cl-red-6:       hsl(4, 83%, 67%);
  --cl-red-7:       hsl(4, 75%, 75%);
  --cl-orange-6:    hsl(26, 84%, 62%);
  --cl-orange-7:    hsl(26, 84%, 74%);
  --cl-yellow:      hsl(37, 80%, 69%);
  --cl-green-6:     hsl(120, 41%, 64%);
  --cl-green-7:     hsl(120, 42%, 75%);
  --cl-cyan-6:      hsl(160, 41%, 64%);
  --cl-cyan-7:      hsl(160, 32%, 75%);
  --cl-blue-6:      hsl(200, 55%, 64%);
  --cl-blue-8:      hsl(201, 55%, 80%);
  --cl-magenta-7:   hsl(320, 59%, 72%);
  --cl-magenta-8:   hsl(320, 61%, 80%);
}${THEME_CSS}

* {
    font-family: "Iosevka Nerd Font", monospace !important;
}

body {
	color: var(--cl-white);
	background: var(--cl-gray-0);
}

.markdown-body code, .highlight {
	color: var(--cl-white) !important;
	background-color: var(--cl-black) !important;
	border: 1px solid var(--cl-gray-3) !important;
	border-radius: 0px;
}

div#cgit {
	padding: 0em;
	margin: 0em;
	font-family: "Roboto Mono", monospace;
	font-size: 10pt;
	padding: 4px;
}

div#cgit a {
	color: var(--cl-orange-6);
	text-decoration: none;
}

div#cgit a:hover {
	text-decoration: underline;
}

div#cgit table {
	border-collapse: collapse;
}

div#cgit table#header {
	width: 100%;
	margin-bottom: 1em;
}

div#cgit table#header td.logo {
	width: 96px;
	vertical-align: top;
}

div#cgit table#header td.main {
	font-size: 250%;
	padding-left: 10px;
	white-space: nowrap;
}

div#cgit table#header td.main a {
	color: var(--cl-white);
}

div#cgit table#header td.form {
	text-align: right;
	vertical-align: bottom;
	padding-right: 1em;
	padding-bottom: 2px;
	white-space: nowrap;
}

div#cgit table#header td.form form,
div#cgit table#header td.form input,
div#cgit table#header td.form select {
	font-size: 90%;
}

div#cgit table#header td.sub {
	color: var(--cl-gray-7);
	border-top: solid 2px var(--cl-gray-3);
	padding-left: 10px;
}

div#cgit table.tabs {
	border-bottom: solid 0px var(--cl-gray-3);
	background-color: var(--cl-gray-1);
	border-collapse: collapse;
	margin-top: 2em;
	margin-bottom: 0px;
	width: 100%;
}

div#cgit table.tabs td {
	padding: 0.5em;
	vertical-align: middle;
}

div#cgit table.tabs td a {
	padding: 6px 0.75em;
	margin: 0.25em;
	color: var(--cl-gray-5);
	font-size: 110%;
}

div#cgit table.tabs td a.active {
	color: var(--cl-black);
	background-color: var(--cl-orange-6);
}

div#cgit table.tabs a[href^="http://"]:after, div#cgit table.tabs a[href^="https://"]:after {
	content: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAQAAAAnOwc2AAAAAmJLR0QA/4ePzL8AAAAJcEhZcwAACxMAAAsTAQCanBgAAAAHdElNRQfgAhcJDQY+gm2TAAAAHWlUWHRDb21tZW50AAAAAABDcmVhdGVkIHdpdGggR0lNUGQuZQcAAABbSURBVAhbY2BABs4MU4CwhYHBh2Erww4wrGFQZHjI8B8IgUIscJWyDHcggltQhI4zGDCcRwhChPggHIggP1QoAVmQkSETrGoHsiAEsACtBYN0oDAMbgU6EBcAAL2eHUt4XUU4AAAAAElFTkSuQmCC);
	opacity: 0.5;
	margin: 0 0 0 5px;
}

div#cgit table.tabs td.form {
	text-align: right;
}

div#cgit table.tabs td.form form {
	padding: 4px;
	font-size: 90%;
	white-space: nowrap;
}

div#cgit table.tabs td.form input,
div#cgit table.tabs td.form select {
	font-size: 90%;
	background-color: var(--cl-gray-2);
	color: var(--cl-white);
	border: 1px solid var(--cl-gray-3);
	padding: 4px 6px;
	border-radius: 0;
}

div#cgit table.tabs td.form input[type="submit"],
div#cgit table.tabs td.form button {
	background-color: var(--cl-gray-3);
	color: var(--cl-white);
	cursor: pointer;
}

div#cgit div.path {
	margin: 0px;
	padding: 5px 2em 2px 2em;
	color: var(--cl-white);
	background-color: var(--cl-gray-1);
}

div#cgit div.content {
	margin: 0px;
	padding: 2em;
	border-bottom: solid 3px var(--cl-gray-3);
}

div#cgit table.list {
	width: 100%;
	border: none;
	border-collapse: collapse;
}

div#cgit table.list tr {
	background: var(--cl-gray-0);
}

div#cgit table.list tr.logheader {
	background: var(--cl-gray-1);
}

div#cgit table.list tr:nth-child(even) {
	background: var(--cl-gray-2);
}

div#cgit table.list tr:nth-child(odd) {
	background: var(--cl-gray-1);
}

div#cgit table.list tr:hover {
	background: var(--cl-gray-1);
}

div#cgit table.list tr.nohover {
	background: var(--cl-gray-0);
}

div#cgit table.list tr.nohover:hover {
	background: var(--cl-gray-0);
}

div#cgit table.list tr.nohover-highlight:hover:nth-child(even) {
	background: var(--cl-gray-1);
}

div#cgit table.list tr.nohover-highlight:hover:nth-child(odd) {
	background: var(--cl-gray-0);
}

div#cgit table.list th {
	font-weight: bold;
	padding: 0.1em 0.5em 0.05em 0.5em;
	vertical-align: baseline;
}

div#cgit table.list td {
	border: none;
	padding: 1.1em 0.5em 1.1em 2em;
}

div#cgit table.list td.commitgraph {
	font-family: "Roboto Mono", monospace;
	white-space: pre;
}

div#cgit table.list td.commitgraph .column1 {
	color: var(--cl-red-6);
}

div#cgit table.list td.commitgraph .column2 {
	color: var(--cl-green-6);
}

div#cgit table.list td.commitgraph .column3 {
	color: var(--cl-orange-6);
}

div#cgit table.list td.commitgraph .column4 {
	color: var(--cl-blue-6);
}

div#cgit table.list td.commitgraph .column5 {
	color: var(--cl-magenta-7);
}

div#cgit table.list td.commitgraph .column6 {
	color: var(--cl-cyan-6);
}

div#cgit table.list td.logsubject {
	font-family: "Roboto Mono", monospace;
	font-weight: bold;
}

div#cgit table.list td.logmsg {
	font-family: "Roboto Mono", monospace;
	white-space: pre;
	padding: 0 0.5em;
}

div#cgit table.list td a {
	color: var(--cl-white);
}

div#cgit table.list td a.ls-dir {
	font-weight: bold;
	color: var(--cl-blue-6);
}

div#cgit table.list td a:hover {
	color: var(--cl-blue-6);
}

div#cgit img {
	border: none;
}

div#cgit input#switch-btn {
	margin: 2px 0px 0px 0px;
}

div#cgit td#sidebar input.txt {
	width: 100%;
	margin: 2px 0px 0px 0px;
}

div#cgit table#grid {
	margin: 0px;
}

div#cgit td#content {
	vertical-align: top;
	padding: 1em 2em 1em 1em;
	border: none;
}

div#cgit div#summary {
	vertical-align: top;
	margin-bottom: 1em;
}

div#cgit table#downloads {
	float: right;
	border-collapse: collapse;
	border: solid 2px var(--cl-gray-5);
	margin-left: 0.5em;
	margin-bottom: 0.5em;
}

div#cgit table#downloads th {
	background-color: var(--cl-gray-9);
}

div#cgit div#blob {
	border: solid 2px var(--cl-white);
}

div#cgit div.error {
	color: var(--cl-red-6);
	font-weight: bold;
	margin: 1em 2em;
}

div#cgit a.ls-blob, div#cgit a.ls-dir, div#cgit .ls-mod {
	font-family: "Roboto Mono", monospace;
}

div#cgit td.ls-size {
	text-align: right;
	font-family: "Roboto Mono", monospace;
	width: 10em;
}

div#cgit td.ls-mode {
	font-family: "Roboto Mono", monospace;
	width: 10em;
}

div#cgit table.blob {
	margin-top: 0.5em;
	border-top: solid 2px var(--cl-white);
}

div#cgit table.blob td.hashes,
div#cgit table.blob td.lines {
	margin: 0; padding: 0 0 0 0.5em;
	vertical-align: top;
	color: var(--cl-white);
}

div#cgit table.blob td.linenumbers {
	margin: 0; padding: 0 0.5em 0 0.5em;
	vertical-align: top;
	text-align: right;
	border-right: 2px solid var(--cl-gray-4);
}

div#cgit table.blob pre {
	padding: 0; margin: 0;
}

div#cgit table.blob td.linenumbers a,
div#cgit table.ssdiff td.lineno a {
	color: var(--cl-gray-5);
	text-align: right;
	text-decoration: none;
}

div#cgit table.blob td.linenumbers a:hover,
div#cgit table.ssdiff td.lineno a:hover {
	color: var(--cl-white);
}

div#cgit table.blame td.hashes,
div#cgit table.blame td.lines,
div#cgit table.blame td.linenumbers {
	padding: 0;
}

div#cgit table.blame td.hashes div.alt,
div#cgit table.blame td.lines div.alt {
	padding: 0 0.5em 0 0.5em;
}

div#cgit table.blame td.linenumbers div.alt {
	padding: 0 0.5em 0 0;
}

div#cgit table.blame div.alt:nth-child(even) {
	background: var(--cl-gray-1);
}

div#cgit table.blame div.alt:nth-child(odd) {
	background: var(--cl-gray-0);
}

div#cgit table.blame td.lines > div {
	position: relative;
}

div#cgit table.blame td.lines > div > pre {
	padding: 0 0 0 0.5em;
	position: absolute;
	top: 0;
}

div#cgit table.bin-blob {
	margin-top: 0.5em;
	border: solid 2px var(--cl-white);
}

div#cgit table.bin-blob th {
	font-family: "Roboto Mono", monospace;
	white-space: pre;
	border: solid 2px var(--cl-gray-5);
	padding: 0.5em 1em;
}

div#cgit table.bin-blob td {
	font-family: "Roboto Mono", monospace;
	white-space: pre;
	border-left: solid 2px var(--cl-gray-5);
	padding: 0em 1em;
}

div#cgit table.nowrap td {
	white-space: nowrap;
}

div#cgit table.commit-info {
	border-collapse: collapse;
	margin-top: 1.5em;
}

div#cgit div.cgit-panel {
	float: right;
	margin-top: 1.5em;
}

div#cgit div.cgit-panel table {
	border-collapse: collapse;
	border: solid 2px var(--cl-gray-7);
	background-color: var(--cl-gray-1);
}

div#cgit div.cgit-panel th {
	text-align: center;
}

div#cgit div.cgit-panel td {
	padding: 0.25em 0.5em;
}

div#cgit div.cgit-panel td.label {
	padding-right: 0.5em;
}

div#cgit div.cgit-panel td.ctrl {
	padding-left: 0.5em;
}

div#cgit table.commit-info th {
	text-align: left;
	font-weight: normal;
	padding: 0.1em 1em 0.1em 0.1em;
	vertical-align: top;
}

div#cgit table.commit-info td {
	font-weight: normal;
	padding: 0.1em 1em 0.1em 0.1em;
}

div#cgit div.commit-subject {
	font-weight: bold;
	font-size: 125%;
	margin: 1.5em 0em 0.5em 0em;
	padding: 0em;
}

div#cgit div.commit-msg {
	white-space: pre;
	font-family: "Roboto Mono", monospace;
}

div#cgit div.notes-header {
	font-weight: bold;
	padding-top: 1.5em;
}

div#cgit div.notes {
	white-space: pre;
	font-family: "Roboto Mono", monospace;
	border: solid 2px var(--cl-yellow);
	background-color: var(--cl-gray-2);
	color: var(--cl-white);
	padding: 0.3em 2em 0.3em 1em;
	float: left;
}

div#cgit div.notes-footer {
	clear: left;
}

div#cgit div.diffstat-header {
	font-weight: bold;
	padding-top: 1.5em;
}

div#cgit table.diffstat {
	border-collapse: collapse;
	border: solid 2px var(--cl-gray-7);
	background-color: var(--cl-gray-1);
}

div#cgit table.diffstat th {
	font-weight: normal;
	text-align: left;
	text-decoration: underline;
	padding: 0.1em 1em 0.1em 0.1em;
	font-size: 100%;
}

div#cgit table.diffstat td {
	padding: 0.2em 0.2em 0.1em 0.1em;
	font-size: 100%;
	border: none;
}

div#cgit table.diffstat td.mode {
	white-space: nowrap;
}

div#cgit table.diffstat td span.modechange {
	padding-left: 1em;
	color: var(--cl-red-6);
}

div#cgit table.diffstat td.add a {
	color: var(--cl-green-6);
}

div#cgit table.diffstat td.del a {
	color: var(--cl-red-6);
}

div#cgit table.diffstat td.upd a {
	color: var(--cl-orange-6);
}

div#cgit table.diffstat td.graph {
	width: 500px;
	vertical-align: middle;
}

div#cgit table.diffstat td.graph table {
	border: none;
}

div#cgit table.diffstat td.graph td {
	padding: 0px;
	border: 0px;
	height: 7pt;
}

div#cgit table.diffstat td.graph td.add {
	background-color: var(--cl-green-6);
}

div#cgit table.diffstat td.graph td.rem {
	background-color: var(--cl-red-6);
}

div#cgit div.diffstat-summary {
	color: var(--cl-gray-6);
	padding-top: 0.5em;
}

div#cgit table.diff {
	width: 100%;
}

div#cgit table.diff td {
	font-family: "Roboto Mono", monospace;
	white-space: pre;
}

div#cgit table.diff td div.head {
	font-weight: bold;
	margin-top: 1em;
	color: var(--cl-white);
}

div#cgit table.diff td div.hunk {
	color: var(--cl-blue-6);
}

div#cgit table.diff td div.add {
	color: var(--cl-green-6);
}

div#cgit table.diff td div.del {
	color: var(--cl-red-6);
}

div#cgit .sha1 {
	font-family: "Roboto Mono", monospace;
	font-size: 90%;
}

div#cgit .left {
	text-align: left;
}

div#cgit .right {
	text-align: right;
}

div#cgit table.list td.reposection {
	font-style: italic;
	color: var(--cl-gray-6);
}

div#cgit a.button {
	font-size: 80%;
	padding: 0em 0.5em;
}

div#cgit a.primary {
	font-size: 100%;
}

div#cgit a.secondary {
	font-size: 90%;
}

div#cgit td.toplevel-repo {
}

div#cgit table.list td.sublevel-repo {
	padding-left: 1.5em;
}

div#cgit ul.pager {
	list-style-type: none;
	text-align: center;
	margin: 1em 0em 0em 0em;
	padding: 0;
}

div#cgit ul.pager li {
	display: inline-block;
	margin: 0.25em 0.5em;
}

div#cgit ul.pager a {
	color: var(--cl-gray-5);
}

div#cgit ul.pager .current {
	font-weight: bold;
}

div#cgit span.age-mins {
	font-weight: bold;
	color: var(--cl-green-6);
}

div#cgit span.age-hours {
	color: var(--cl-green-6);
}

div#cgit span.age-days {
	color: var(--cl-green-6);
}

div#cgit span.age-weeks {
	color: var(--cl-gray-3);
}

div#cgit span.age-months {
	color: var(--cl-gray-6);
}

div#cgit span.age-years {
	color: var(--cl-gray-8);
}

div#cgit span.insertions {
	color: var(--cl-green-6);
}

div#cgit span.deletions {
	color: var(--cl-red-6);
}

div#cgit div.footer {
	margin-top: 0.5em;
	text-align: center;
	font-size: 80%;
	color: var(--cl-white);
}

div#cgit div.footer a {
	color: var(--cl-gray-9);
	text-decoration: none;
}

div#cgit div.footer a:hover {
	text-decoration: underline;
}

div#cgit a.branch-deco {
	color: var(--cl-white);
	margin: 0px 0.5em;
	padding: 0px 0.25em;
	background-color: var(--cl-black);
	border: solid 2px var(--cl-green-6);
}

div#cgit a.tag-deco {
	color: var(--cl-white);
	margin: 0px 0.5em;
	padding: 0px 0.25em;
	background-color: var(--cl-black);
	border: solid 2px var(--cl-yellow);
}

div#cgit a.tag-annotated-deco {
	color: var(--cl-white);
	margin: 0px 0.5em;
	padding: 0px 0.25em;
	background-color: var(--cl-black);
	border: solid 2px var(--cl-yellow);
}

div#cgit a.remote-deco {
	color: var(--cl-white);
	margin: 0px 0.5em;
	padding: 0px 0.25em;
	background-color: var(--cl-black);
	border: solid 2px var(--cl-blue-6);
}

div#cgit a.deco {
	color: var(--cl-white);
	margin: 0px 0.5em;
	padding: 0px 0.25em;
	background-color: var(--cl-black);
	border: solid 2px var(--cl-red-6);
}

div#cgit div.commit-subject a.branch-deco,
div#cgit div.commit-subject a.tag-deco,
div#cgit div.commit-subject a.tag-annotated-deco,
div#cgit div.commit-subject a.remote-deco,
div#cgit div.commit-subject a.deco {
	margin-left: 1em;
	font-size: 75%;
}

div#cgit table.stats {
	border: solid 2px var(--cl-black);
	border-collapse: collapse;
}

div#cgit table.stats th {
	text-align: left;
	padding: 2px 0.5em;
	background-color: var(--cl-gray-1);
	border: solid 2px var(--cl-black);
}

div#cgit table.stats td {
	text-align: right;
	padding: 2px 0.5em;
	border: solid 2px var(--cl-black);
}

div#cgit table.stats td.total {
	font-weight: bold;
	text-align: left;
}

div#cgit table.stats td.sum {
	color: var(--cl-red-6);
	font-weight: bold;
}

div#cgit table.stats td.left {
	text-align: left;
}

div#cgit table.vgraph {
	border-collapse: separate;
	border: solid 2px var(--cl-black);
	height: 200px;
}

div#cgit table.vgraph th {
	background-color: var(--cl-gray-1);
	font-weight: bold;
	border: solid 2px var(--cl-white);
	padding: 2px 0.5em;
}

div#cgit table.vgraph td {
	vertical-align: bottom;
	padding: 0px 10px;
}

div#cgit table.vgraph div.bar {
	background-color: var(--cl-gray-1);
}

div#cgit table.hgraph {
	border: solid 2px var(--cl-black);
	width: 800px;
}

div#cgit table.hgraph th {
	background-color: var(--cl-gray-1);
	font-weight: bold;
	border: solid 2px var(--cl-black);
	padding: 2px 0.5em;
}

div#cgit table.hgraph td {
	vertical-align: middle;
	padding: 2px 2px;
}

div#cgit table.hgraph div.bar {
	background-color: var(--cl-gray-1);
	height: 1em;
}

div#cgit table.ssdiff {
	width: 100%;
}

div#cgit table.ssdiff td {
	font-size: 75%;
	font-family: "Roboto Mono", monospace;
	white-space: pre;
	padding: 2px 4px 2px 4px;
	border-left: solid 2px var(--cl-gray-7);
	border-right: solid 2px var(--cl-gray-7);
}

div#cgit table.ssdiff td.add {
	color: var(--cl-green-6);
	background: var(--cl-black);
	min-width: 50%;
}

div#cgit table.ssdiff td.add_dark {
	color: var(--cl-green-6);
	background: var(--cl-black);
	min-width: 50%;
}

div#cgit table.ssdiff span.add {
	background: var(--cl-black);
	font-weight: bold;
}

div#cgit table.ssdiff td.del {
	color: var(--cl-red-6);
	background: var(--cl-black);
	min-width: 50%;
}

div#cgit table.ssdiff td.del_dark {
	color: var(--cl-red-6);
	background: var(--cl-black);
	min-width: 50%;
}

div#cgit table.ssdiff span.del {
	background: var(--cl-black);
	font-weight: bold;
}

div#cgit table.ssdiff td.changed {
	color: var(--cl-orange-6);
	background: var(--cl-black);
	min-width: 50%;
}

div#cgit table.ssdiff td.changed_dark {
	color: var(--cl-orange-6);
	background: var(--cl-black);
	min-width: 50%;
}

div#cgit table.ssdiff td.lineno {
	color: var(--cl-white);
	background: var(--cl-gray-1);
	text-align: right;
	width: 3em;
	min-width: 3em;
}

div#cgit table.ssdiff td.hunk {
	color: var(--cl-blue-6);
	background: var(--cl-black);
	border-top: solid 2px var(--cl-gray-7);
	border-bottom: solid 2px var(--cl-gray-7);
}

div#cgit table.ssdiff td.head {
	border-top: solid 2px var(--cl-gray-7);
	border-bottom: solid 2px var(--cl-gray-7);
}

div#cgit table.ssdiff td.head div.head {
	font-weight: bold;
	color: var(--cl-white);
}

div#cgit table.ssdiff td.foot {
	border-top: solid 2px var(--cl-gray-7);
	border-left: none;
	border-right: none;
	border-bottom: none;
}

div#cgit table.ssdiff td.space {
	border: none;
}

div#cgit table.ssdiff td.space div {
	min-height: 3em;
}

div#cgit table#header td.form form,
div#cgit table#header td.form input,
div#cgit table#header td.form select {
	font-size: 90%;
	background-color: var(--cl-gray-0);
	color: var(--cl-white);
	border: none;
}

a:link {
	color: var(--cl-orange-6);
}

a:visited, a:active {
	color: var(--cl-green-6);
}

/* Dark search controls */
div#cgit input[type="text"],
div#cgit input[type="search"],
div#cgit select {
	background: var(--cl-gray-2);
	color: var(--cl-white);
	border: 1px solid var(--cl-gray-3);
	border-radius: 0;
	padding: 4px 6px;
	font: inherit;
	box-shadow: none;
	outline: none;
}

div#cgit input[type="text"],
div#cgit input[type="search"] {
	width: 180px;
}

div#cgit input[type="submit"],
div#cgit button {
	background: var(--cl-gray-3);
	color: var(--cl-white);
	border: 1px solid var(--cl-gray-4);
	border-radius: 0;
	padding: 3px 9px;
	font: inherit;
	cursor: pointer;
}

div#cgit input:focus,
div#cgit select:focus {
	border-color: var(--cl-orange-6);
}

div#cgit a:hover {
	color: var(--cl-black) !important;
	background-color: var(--cl-magenta-7);
}

div#cgit table#header td.sub.right {
  text-align: right;
  padding-right: 10px;
  white-space: nowrap;
  vertical-align: middle;
}

div#cgit a.tangled-link,
div#cgit a.github-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 0;
  padding: 0;
  background: transparent !important;
  color: var(--cl-gray-7);
  font-size: inherit;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  vertical-align: middle;
}

div#cgit a.tangled-link {
  margin-right: 12px;
}

div#cgit a.tangled-link .tangled-icon {
  display: inline-block;
  flex: 0 0 16px;
  width: 16px;
  font-family: "Iosevka Nerd Font", monospace !important;
  font-size: 16px;
  line-height: 1;
  text-align: center;
  vertical-align: middle;
}

div#cgit a.tangled-link:hover,
div#cgit a.github-link:hover {
  color: var(--cl-orange-6) !important;
  background: transparent !important;
}

div#cgit a.github-link .github-icon {
  display: inline-block;
  font-family: "Iosevka Nerd Font", monospace !important;
  font-size: 16px;
  line-height: 1;
  vertical-align: middle;
}
`;
