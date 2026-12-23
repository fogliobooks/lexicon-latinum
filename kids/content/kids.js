/* Content registry: each language file calls KIDS.lang(code, data). */
window.KIDS = { langs: {}, lang(code, data) { data.code = code; this.langs[code] = data; } };
