// Ecranele BONX există în ambele limbi: bonix-acasa.webp (română) și bonix-acasa-en.webp (engleză), randate din codul aplicației, cu date demo.
export const engleza = url => new Promise((ok, nu) => { const i = new Image(); i.onload = () => ok(i); i.onerror = nu; i.src = url.replace('.webp', '-en.webp'); });
