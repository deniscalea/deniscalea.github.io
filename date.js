// Aici adaugi proiecte. Copiezi un rând, schimbi textele, pui poza în img/.
// mod: modelul din spate (0 mătase, 1 cafea, 2 oțel, 3 glazură, 4 auroră)
// tip: 'demo' | 'concept' | 'real'   ·   culori: 3 culori pentru pinii din spate
export const SITEURI = [
  { nume:'CaffeTera', mod:1, tip:'demo', poza:'img/demo-cafenea.webp', link:'https://deniscalea.github.io/demo/cafenea/',
    ro:'Cafenea. Intri în ceașcă, iar meniul e un bon.', en:'Coffee shop. You dive into the cup and the menu is a receipt.', culori:['#c9783a','#4a1c0c','#ffe6bf'] },
  { nume:'KROM', mod:2, tip:'demo', poza:'img/demo-frizerie.webp', link:'https://deniscalea.github.io/demo/frizerie/',
    ro:'Frizerie. O foarfecă 3D se deschide când derulezi.', en:'Barber shop. 3D scissors open as you scroll.', culori:['#38d6b0','#0c4a5e','#e9d28a'] },
  { nume:'Căsuța de Zahăr', mod:3, tip:'demo', poza:'img/demo-cofetarie.webp', link:'https://deniscalea.github.io/demo/cofetarie/',
    ro:'Cofetărie. Intri pe ușa căsuței și alegi un tort.', en:'Pastry shop. You walk in through the door and pick a cake.', culori:['#ff7fb0','#7a1f58','#b7f07a'] },
  { nume:'Aurora', mod:4, tip:'concept', poza:'img/sablon-cofetarie.webp', link:'https://deniscalea.github.io/sablon-cofetarie/',
    ro:'Cofetărie cu nume inventat. Îți alegi tortul și mesajul pleacă pe WhatsApp.', en:'Pastry shop, invented name. You build your cake and send it on WhatsApp.', culori:['#ff5c6e','#4a1420','#ffc49a'] },
];
const B=['#9d8bff','#2b2f8f','#ff9ec4'];
// Aplicație nouă = un bloc nou. gen: 'telefon' (3 capturi în evantai) sau 'placa'. „ecrane” apar la „Vezi ecranele”.
export const APLICATII = [
  { id:'bonix', nume:'Bonix', tip:'lucru', gen:'telefon', mod:0, culori:B, poze:['img/bonix-acasa.webp','img/bonix-scan.webp','img/bonix-analize.webp'],
    ro:'Cheltuieli pe fiecare produs, citite din bon.', en:'Spending by product, read from the receipt.',
    lung:{ ro:'Faci poză la bon și afli cât ai dat pe banane, nu doar pe „mâncare”.', en:'Photograph a receipt and see what you spent on bananas, not just on “food”.' },
    fapte:{ ro:['Citește bonul pe telefon, fără internet','Știe că bananele de la Lidl și de la Kaufland sunt același produs','Îl corectezi o dată și ține minte','Datele rămân pe telefon, fără cont','Făcută în Flutter și SQLite, cu 27 de teste'],
            en:['Reads the receipt on the phone, offline','Knows Lidl bananas and Kaufland bananas are the same product','Correct it once and it remembers','Data stays on the phone, no account','Built with Flutter and SQLite, with 27 tests'] },
    nota:{ ro:'Versiunea 1.3. Urmează alerte de buget și export. Capturile au date demo.', en:'Version 1.3. Budget alerts and export come next. Screenshots use demo data; the English ones are translated from the Romanian captures.' },
    ecrane:[
      { nume:'Acasă', nen:'Home', poza:'img/bonix-acasa.webp', ro:'Vezi cât mai ai de cheltuit luna asta.', en:'See what you have left to spend this month.' },
      { nume:'Analize', nen:'Insights', poza:'img/bonix-analize.webp', ro:'Categoria pe care ai dat cel mai mult și ultimele 14 zile.', en:'Your top category and the last 14 days.', culori:['#ff9ec4','#5a2a8f','#8fc7ff'] },
      { nume:'Butonul +', nen:'The + button', poza:'img/bonix-hub.webp', ro:'Un singur buton: scanezi un bon sau scrii o sumă.', en:'One button: scan a receipt or type an amount.' },
      { nume:'Scanezi', nen:'Scan', poza:'img/bonix-scan.webp', ro:'Faci poză la bon și îl citește fără internet.', en:'Photograph a receipt. It is read offline.', culori:['#6fb4ff','#26307f','#c9a2ff'] },
      { nume:'Adaugi', nen:'Add', poza:'img/bonix-confirma.webp', ro:'Scrii suma și alegi categoria.', en:'Type the amount and pick a category.' },
      { nume:'Cheltuieli', nen:'Expenses', poza:'img/bonix-produse.webp', ro:'Totalul lunii și ultimele plăți.', en:'This month’s total and latest payments.', culori:['#ff9ec4','#5a2a8f','#8fc7ff'] },
      { nume:'Setări', nen:'Settings', poza:'img/bonix-profil.webp', ro:'Limita lunară, limba și plățile care se repetă.', en:'Monthly limit, language and recurring payments.' },
    ] },
  { id:'joc', nume:'Joc de reflexe', pini:'Reflex', tip:'hard', gen:'placa', mod:0, culori:['#4fd69a','#0a4a44','#ff9a5a'], cod:'https://github.com/deniscalea/FPGA-Multi-Player-Reaction-Time-Game',
    ro:'Cât de repede apeși când se aprinde? Pe o placă Nexys A7.', en:'How fast do you press when it lights up? On a Nexys A7 board.',
    lung:{ ro:'Un joc construit direct din circuite, pe o placă Nexys A7. Fără procesor, fără program.', en:'A game built straight from circuits on a Nexys A7 board. No processor, no software.' },
    fapte:{ ro:['Până la 4 jucători, în 5 runde','Te prinde dacă apeși prea devreme','Arată timpii și câștigătorul pe afișaj','Scris în VHDL'],
            en:['Up to 4 players, 5 rounds','Catches you if you press too early','Shows times and the winner on the display','Written in VHDL'] },
    nota:{ ro:'Aici joci varianta de browser.', en:'You play the browser version here.' } },
];
export const T = {
 ro:{ back:'Înapoi', sites:'Site-uri', apps:'Aplicații', hw:'Joc de reflexe', about:'Despre mine', contact:'Scrie-mi', cvs:'CV',
  home:'Student în anul 2 la Calculatoare, UTCN', homep:'Fac aplicații, hardware și site-uri. Caut un internship, în Cluj sau remote.', see:'Vezi site-urile',
  all:'Toate', demo:'Demo', concept:'Concept', real:'Real', lucru:'În lucru', hard:'Hardware', screens:'Vezi proiectul', story:'Cum e făcut', jos:'Vezi cum merge', play:'Joacă', open:'Deschide site-ul', prev:'Precedentul', next:'Următorul',
  about1:'Sunt student în anul 2 la Calculatoare, la UTCN, în Cluj-Napoca. Construiesc de la porți logice până la ecranul telefonului.',
  about2:'Acum lucrez la Bonix, o aplicație care citește bonuri fără internet.',
  k_use:'Folosesc', v_use:'C/C++, VHDL, Flutter, SQLite, Git, Vivado', k_learn:'Învăț', v_learn:'Java, SQL', k_lang:'Limbi', v_lang:'Română nativ, engleză B2', cv:'Deschide CV-ul',
  c_h:'Hai să construim ceva.', c_p:'Ai un internship sau un proiect la care pot ajuta? Scrie-mi.', copy:'Copiază adresa', copied:'Adresă copiată',
  g_n:'Joc de reacție', g_p:'Merg și butoanele de pe placă.', g_vhdl:'Scris în VHDL pentru Nexys A7, refăcut aici în browser.', g_1:'1 jucător', g_j:'jucători', g_best:'record', g_now:'ACUM', g_none:'fără timp', w_early:'fault',
  g_IDLE:'Când se aprinde SEMNAL, apasă REACT cât poți de repede.', g_WAIT_RANDOM:'Așteaptă ledul verde.', g_PLAY:'Acum! Apasă REACT.', g_FAULT:'Prea devreme. Runda e pierdută.', g_EVAL:'Runda următoare pornește singură.', g_WINNER:'Gata. Câștigă cel mai mic timp.', g_VIEW_RECORDS:'Recordurile. BTNL trece la jucătorul următor.', g_RESTART_ROUND:'',
  g_bSTART:'Start', g_bREACT:'React', g_bSKIP:'Skip', g_bNOU:'Joc nou', code:'Codul pe GitHub' },
 en:{ back:'Back', sites:'Websites', apps:'Apps', hw:'Reflex game', about:'About me', contact:'Write to me', cvs:'CV',
  home:'Second-year Computer Science student, UTCN', homep:'I build apps, hardware and websites. Looking for an internship, in Cluj or remote.', see:'See the websites',
  all:'All', demo:'Demo', concept:'Concept', real:'Real', lucru:'In progress', hard:'Hardware', screens:'See the project', story:'How it is made', jos:'See how it works', play:'Play', open:'Open the site', prev:'Previous', next:'Next',
  about1:'I am a second-year Computer Science student at UTCN, Cluj-Napoca. I build things from logic gates up to the phone screen.',
  about2:'Right now I am working on Bonix, an app that reads receipts offline.',
  k_use:'I use', v_use:'C/C++, VHDL, Flutter, SQLite, Git, Vivado', k_learn:'Learning', v_learn:'Java, SQL', k_lang:'Languages', v_lang:'Romanian native, English B2', cv:'Open my CV',
  c_h:'Let’s build something.', c_p:'Got an internship or a project I can help with? Write to me.', copy:'Copy address', copied:'Address copied',
  g_n:'Reaction game', g_p:'The buttons on the board work too.', g_vhdl:'Written in VHDL for the Nexys A7, rebuilt here for the browser.', g_1:'1 player', g_j:'players', g_best:'best', g_now:'NOW', g_none:'no time', w_early:'fault',
  g_IDLE:'When SEMNAL lights up, press REACT as fast as you can.', g_WAIT_RANDOM:'Wait for the green light.', g_PLAY:'Now! Press REACT.', g_FAULT:'Too early. The round is lost.', g_EVAL:'The next round starts by itself.', g_WINNER:'Done. The lowest time wins.', g_VIEW_RECORDS:'The records. BTNL moves to the next player.', g_RESTART_ROUND:'',
  g_bSTART:'Start', g_bREACT:'React', g_bSKIP:'Skip', g_bNOU:'New game', code:'Code on GitHub' }
};
