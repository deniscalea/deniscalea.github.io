// Ecranele BONX există în ambele limbi: bonix-acasa.webp (română) și bonix-acasa-en.webp (engleză), randate din codul aplicației, cu date demo.
export const engleza = url => new Promise((ok, nu) => { const i = new Image(); i.onload = () => ok(i); i.onerror = nu; i.src = url.replace('.webp', '-en.webp'); });

// pozele care au varianta -en.webp
export const areEn = url => /bonix-|demo-frizerie/.test(url);
// CaffeTera și KROM sunt pe același domeniu și își țin limba în localStorage: le-o dăm pe a site-ului când le deschizi
export const limbaDemo = (link, lang) => { const k = /demo\/cafenea/.test(link) ? 'boaba-lang' : /demo\/frizerie/.test(link) ? 'krom-lang' : ''; if (k) try { localStorage.setItem(k, lang); } catch { } };
