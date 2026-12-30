// Aici adaugi proiecte. Copiezi un rând, schimbi textele, pui poza în img/.
// mod: modelul din spate (0 mătase, 1 cafea, 2 oțel, 3 glazură, 4 auroră)
// tip: 'demo' | 'concept' | 'real'   ·   culori: 3 culori pentru pinii din spate
export const SITEURI = [
  { nume:'CaffeTera', mod:1, tip:'demo', poza:'img/demo-cafenea.webp', link:'https://deniscalea.github.io/demo/cafenea/',
    ro:'Cafenea. Intri în ceașcă, iar meniul e un bon.', en:'Coffee shop. You dive into the cup and the menu is a receipt.', culori:['#c9783a','#4a1c0c','#ffe6bf'] },
  { nume:'KROM', mod:2, tip:'demo', poza:'img/demo-frizerie.webp', link:'https://deniscalea.github.io/demo/frizerie/',
    ro:'Frizerie. O foarfecă 3D se deschide când derulezi.', en:'Barber shop. 3D scissors open as you scroll.', culori:['#38d6b0','#0c4a5e','#e9d28a'] },
  { nume:'Căsuța de Zahăr', mod:3, tip:'demo', poza:'img/demo-cofetarie.webp', link:'https://deniscalea.github.io/demo/cofetarie/',
    ro:'Cofetărie. Intri pe ușa căsuței și alegi un tort.', en:'Pastry shop. You walk in through the door and pick a cake. In Romanian.', culori:['#ff7fb0','#7a1f58','#b7f07a'] },
  { nume:'Aurora', mod:4, tip:'concept', poza:'img/sablon-cofetarie.webp', link:'https://deniscalea.github.io/sablon-cofetarie/',
    ro:'Cofetărie cu nume inventat. Îți alegi tortul și mesajul pleacă pe WhatsApp.', en:'Pastry shop, invented name. You build your cake and send it on WhatsApp. In Romanian.', culori:['#ff5c6e','#4a1420','#ffc49a'] },
];
const B=['#9d8bff','#2b2f8f','#ff9ec4'];
// Aplicație nouă = un bloc nou. gen: 'telefon' (3 capturi în evantai) sau 'placa'. „ecrane” apar la „Vezi ecranele”.
export const APLICATII = [
  { id:'bonix', nume:'BONX', tip:'lucru', gen:'telefon', mod:0, culori:B, poze:['img/bonix-acasa.webp','img/bonix-permit.webp','img/bonix-bon.webp'],
    ro:'Cheltuieli pe fiecare produs, citite din bon.', en:'Spending by product, read from the receipt.',
    lung:{ ro:'Faci poză la bon și afli cât ai dat pe banane, nu doar pe „mâncare”.', en:'Photograph a receipt and see what you spent on bananas, not just on “food”.' },
    fapte:{ ro:['Citește bonul cu Gemini, produs cu produs','Îți spune dacă îți permiți ceva până la sfârșitul lunii','Îți arată ce s-a scumpit de la un bon la altul','Îl corectezi o dată și ține minte','Făcută în Flutter și SQLite, cu peste 60 de teste'],
            en:['Reads the receipt with Gemini, product by product','Tells you if you can afford something before the month ends','Shows what went up in price between receipts','Correct it once and it remembers','Built with Flutter and SQLite, with over 60 tests'] },
    nota:{ ro:'Versiunea 2.2. Ecranele au date demo.', en:'Version 2.2. The screens use demo data.' },
    ecrane:[
      { nume:'Acasă', nen:'Home', poza:'img/bonix-acasa.webp', ro:'Cât mai poți cheltui luna asta și cât ai dat azi.', en:'What you can still spend this month and what you spent today.' },
      { nume:'Butonul +', nen:'The + button', poza:'img/bonix-hub.webp', ro:'Scanezi bonul, scrii suma sau o spui cu vocea.', en:'Scan the receipt, type the amount or say it out loud.' },
      { nume:'Bonul', nen:'The receipt', poza:'img/bonix-bon.webp', ro:'Fiecare produs, cu prețul lui. Verifici și salvezi.', en:'Every product with its price. Check it and save.', culori:['#6fb4ff','#26307f','#c9a2ff'] },
      { nume:'Cheltuieli', nen:'Expenses', poza:'img/bonix-categorii.webp', ro:'Pe ce s-au dus banii, pe zile sau pe categorii.', en:'Where the money went, by day or by category.', culori:['#ff9ec4','#5a2a8f','#8fc7ff'] },
      { nume:'Îmi permit?', nen:'Can I afford it?', poza:'img/bonix-permit.webp', ro:'Scrii prețul și vezi ce îți rămâne pe zi.', en:'Type the price and see what is left per day.' },
      { nume:'Luna ta', nen:'Your month', poza:'img/bonix-luna.webp', ro:'Povestea lunii, pagină cu pagină.', en:'The story of your month, page by page.', culori:['#ff9ec4','#5a2a8f','#8fc7ff'] },
      { nume:'Pușculița', nen:'Piggy bank', poza:'img/bonix-pusculita.webp', ro:'Pui bani deoparte și vezi când ajungi.', en:'Set money aside and see when you get there.', culori:['#6fb4ff','#26307f','#c9a2ff'] },
    ] },
  { id:'joc', nume:'Joc de reflexe', pini:'Reflex', tip:'hard', gen:'placa', mod:0, culori:['#4fd69a','#0a4a44','#ff9a5a'], cod:'https://github.com/deniscalea/FPGA-Multi-Player-Reaction-Time-Game',
    ro:'Cât de repede apeși când se aprinde? Pe o placă Nexys A7.', en:'How fast do you press when it lights up? On a Nexys A7 board.',
    lung:{ ro:'Un joc construit direct din circuite, pe o placă Nexys A7. Fără procesor, fără program.', en:'A game built straight from circuits on a Nexys A7 board. No processor, no software.' },
    fapte:{ ro:['Până la 4 jucători, în 5 runde','Te prinde dacă apeși prea devreme','Arată timpii și câștigătorul pe afișaj','Scris în VHDL'],
            en:['Up to 4 players, 5 rounds','Catches you if you press too early','Shows times and the winner on the display','Written in VHDL'] },
    nota:{ ro:'Aici joci varianta de browser.', en:'You play the browser version here.' } },
];
// Jocurile de pe Roblox. tip: 'roblox' (public, are link) sau 'lucru'.
export const JOCURI = [
  { joc:1, nume:'Hospital Anomaly', mod:0, tip:'roblox', poza:'img/joc-horror.webp', link:'https://www.roblox.com/games/120646006047569/HOSPITAL-ANOMALY',
    ro:'Horror pentru 1-4 jucători, 16+. La fiecare etaj, unul dintre pacienți nu e om.', en:'Horror for 1-4 players, 16+. On every floor, one of the patients is not human.', culori:['#2a8f84','#0a2a3a','#c8121f'] },
  { joc:1, nume:'Snipe For Moggers', mod:4, tip:'lucru', poza:'img/joc-moggers.webp',
    ro:'Îi prinzi cu luneta cât nu se uită la tine. 41 de personaje, 10 zone.', en:'Catch them in your scope while they look away. 41 characters, 10 zones.', culori:['#38a0ff','#1d5a2a','#ffd84a'] },
  { joc:1, nume:'Music Monsters', mod:3, tip:'lucru', poza:'img/joc-music.webp',
    ro:'Furi ouă cât cântă DJ-ul și încremenești când se oprește. 5 lumi, 70 de monștri.', en:'Steal eggs while the DJ plays and freeze when the music stops. 5 worlds, 70 monsters.', culori:['#ff7fb0','#5a1f8f','#6fe0ff'] },
];
export const T = {
 ro:{ back:'Înapoi', sites:'Site-uri', apps:'Aplicații', jocuri:'Jocuri', roblox:'Pe Roblox', oroblox:'Joacă pe Roblox', p_in:'Încearcă aici', p_n:'Care nu e om?', p_q:'Care nu e om?', p_i:'Unul dintre pacienți are ceva în neregulă. Găsește-l până nu se termină timpul. 8 etaje.', p_st:'Începe', p_et:'Etajul # din #', p_c:'Apasă pe cel care nu e om.', p_al:'Pacientul', p_gr:'Ăla era om.', p_cel:'Pacientul 0413', p_tz:'S-a terminat timpul.', p_aj:'Ai ajuns la etajul #.', p_ia:'Încă o dată', p_win:'Ai scăpat.', p_wq:'Ai scăpat', p_wt:'Toate cele 8 etaje. În jocul întreg sunt 50 de anomalii și te vânează.', hw:'Joc de reflexe', about:'Despre mine', contact:'Scrie-mi', cvs:'CV',
  home:'Student în anul 2 la Calculatoare, UTCN', homep:'Fac aplicații, jocuri, hardware și site-uri. Caut un internship, în Cluj sau remote.', see:'Vezi site-urile',
  all:'Toate', demo:'Demo', concept:'Concept', real:'Real', lucru:'În lucru', hard:'Hardware', screens:'Vezi proiectul', story:'Cum e făcut', jos:'Vezi cum merge', play:'Joacă', open:'Deschide site-ul', prev:'Precedentul', next:'Următorul',
  about1:'Sunt student în anul 2 la Calculatoare, la UTCN, în Cluj-Napoca. Construiesc de la porți logice până la ecranul telefonului.',
  about2:'Acum lucrez la BONX, o aplicație care îți arată pe ce se duc banii, produs cu produs.',
  k_use:'Folosesc', v_use:'C/C++, VHDL, Flutter, SQLite, Luau (Roblox), Git, Vivado', k_learn:'Învăț', v_learn:'Java, SQL', k_lang:'Limbi', v_lang:'Română nativ, engleză B2', cv:'Deschide CV-ul',
  c_h:'Hai să construim ceva.', c_p:'Ai un internship sau un proiect la care pot ajuta? Scrie-mi.', copy:'Copiază adresa', copied:'Adresă copiată',
  g_n:'Joc de reacție', g_p:'Merg și butoanele de pe placă.', g_vhdl:'Scris în VHDL pentru Nexys A7, refăcut aici în browser.', g_1:'1 jucător', g_j:'jucători', g_best:'record', g_now:'ACUM', g_none:'fără timp', w_early:'fault',
  g_IDLE:'Când se aprinde SEMNAL, apasă REACT cât poți de repede.', g_WAIT_RANDOM:'Așteaptă ledul verde.', g_PLAY:'Acum! Apasă REACT.', g_FAULT:'Prea devreme. Runda e pierdută.', g_EVAL:'Runda următoare pornește singură.', g_WINNER:'Gata. Câștigă cel mai mic timp.', g_VIEW_RECORDS:'Recordurile. BTNL trece la jucătorul următor.', g_RESTART_ROUND:'',
  g_bSTART:'Start', g_bREACT:'React', g_bSKIP:'Skip', g_bNOU:'Joc nou', code:'Codul pe GitHub' },
 en:{ back:'Back', sites:'Websites', apps:'Apps', jocuri:'Games', roblox:'On Roblox', oroblox:'Play on Roblox', p_in:'Try it here', p_n:'Which one is not human?', p_q:'Who is not human?', p_i:'Something is wrong with one of the patients. Find him before time runs out. 8 floors.', p_st:'Start', p_et:'Floor # of #', p_c:'Click the one who is not human.', p_al:'Patient', p_gr:'That one was human.', p_cel:'Patient 0413', p_tz:'Time ran out.', p_aj:'You reached floor #.', p_ia:'Try again', p_win:'You made it out.', p_wq:'You made it out', p_wt:'All 8 floors. The full game has 50 anomalies, and they hunt you.', hw:'Reflex game', about:'About me', contact:'Write to me', cvs:'CV',
  home:'Second-year Computer Science student, UTCN', homep:'I build apps, games, hardware and websites. Looking for an internship, in Cluj or remote.', see:'See the websites',
  all:'All', demo:'Demo', concept:'Concept', real:'Real', lucru:'In progress', hard:'Hardware', screens:'See the project', story:'How it is made', jos:'See how it works', play:'Play', open:'Open the site', prev:'Previous', next:'Next',
  about1:'I am a second-year Computer Science student at UTCN, Cluj-Napoca. I build things from logic gates up to the phone screen.',
  about2:'Right now I am working on BONX, an app that shows where your money goes, product by product.',
  k_use:'I use', v_use:'C/C++, VHDL, Flutter, SQLite, Luau (Roblox), Git, Vivado', k_learn:'Learning', v_learn:'Java, SQL', k_lang:'Languages', v_lang:'Romanian native, English B2', cv:'Open my CV',
  c_h:'Let’s build something.', c_p:'Got an internship or a project I can help with? Write to me.', copy:'Copy address', copied:'Address copied',
  g_n:'Reaction game', g_p:'The buttons on the board work too.', g_vhdl:'Written in VHDL for the Nexys A7, rebuilt here for the browser.', g_1:'1 player', g_j:'players', g_best:'best', g_now:'NOW', g_none:'no time', w_early:'fault',
  g_IDLE:'When the green SEMNAL light turns on, press REACT as fast as you can.', g_WAIT_RANDOM:'Wait for the green light.', g_PLAY:'Now! Press REACT.', g_FAULT:'Too early. The round is lost.', g_EVAL:'The next round starts by itself.', g_WINNER:'Done. The lowest time wins.', g_VIEW_RECORDS:'The records. BTNL moves to the next player.', g_RESTART_ROUND:'',
  g_bSTART:'Start', g_bREACT:'React', g_bSKIP:'Skip', g_bNOU:'New game', code:'Code on GitHub' }
};
