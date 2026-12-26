import { THEME_CSS } from "./themes/selected";

export const CSS = `
${THEME_CSS}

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

/* Continue with the rest of your original CSS unchanged */
`;
