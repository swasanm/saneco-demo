{
// All text is taken from sanecobygg.se. Service and project texts live in innehall.js.
const U='https://www.sanecobygg.se/wp-content/uploads/';
const main=document.getElementById('main'),nav=document.getElementById('nav'),menu=document.getElementById('menu');
const arr='<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const ps=a=>a.map(t=>`<p>${esc(t)}</p>`).join('');

// Project images: [path, extension, widths, alt]
const IMG={
'takrenovering-lilla-essingen-brf-disponenten':['2026/09/takrenovering-lilla-essingen-yttertak-oversikt','webp',['768x432','1024x576'],1536,'Takrenovering på Lilla Essingen – färdigt yttertak på BRF Disponenten.'],
'malning-av-vindskivor-pa-stockholms-stadion':['2026/07/liftmalning-vindskivor-stockholms-stadion-lift','jpg',['768x512','1024x683','1536x1024'],0,'Målning av vindskivor från lift på Stockholms stadion.'],
'fasadmalning-ridhus-upplands-vasby':['2026/07/fasadmalning-ridhus-upplands-vasby-fardigt-resultat','jpeg',['768x359','1024x478','1536x717'],0,'Färdigt resultat efter fasadmålning av ridhus i Upplands Väsby'],
'innergardsrenovering-sodermalm-brf-kastanjen':['2026/10/innergardsrenovering-sodermalm-brf-kastanjen-1','webp',['768x576'],1000,'Svart pergola med bord och stolar på en stenlagd innergård hos BRF Kastanjen på Södermalm efter innergårdsrenovering.'],
'badrumsrenovering-valhallavagen-stockholm':['2026/08/fardig-badrumsrenovering-valhallavagen-stockholm','webp',['768x1024'],800,'Färdig badrumsrenovering på Valhallavägen i Stockholm med glasdusch, takdusch och WC.'],
'utbyggnad-jack-and-jones-quality-outlet':['2026/08/jack-jones-stockholm-quality-outlet-fardig-butik','webp',['768x576'],1024,'Färdig Jack & Jones-butik efter utbyggnad och renovering på Stockholm Quality Outlet.'],
'jourskada-takbrand-i-taby':['2026/09/brandskadat-tak-kontorsbyggnad-taby','webp',['768x512','1024x683'],1200,'Brandskadat tak på kontorsbyggnad i Täby efter takbrand.'],
'totalentreprenad-arsta-steningevagen':['2026/10/totalentreprenad-arsta-steningevagen-4-efter','webp',['768x1024'],1200,'Renoverad putsfasad med gröna balkonger och entré på Steningevägen 4 i Årsta efter totalentreprenad.'],
'nybyggnation-entre-stockholm-quality-outlet':['2026/08/ny-centrumentre-stockholm-quality-outlet','webp',['768x712'],1184,'Ny centrumentré på Stockholm Quality Outlet efter färdigställd nybyggnation.'],
'betongrenovering-skarsatra-lidingo':['2026/09/betongpelarrenovering-brf-skarsatra-lidingo','webp',['768x617'],864,'BRF Skärsätra på Lidingö efter betongpelarrenovering.'],
'brandskada-huddinge':['2026/11/brandskada-huddinge-radhus-fasad-garage-efter','webp',['768x576','1024x768'],1200,'Radhus i Huddinge i Stockholm efter återställning av brandskada, med vit putsfasad, garageport och entrétrappa.']};
const pic=(k,sizes='(max-width:760px) 100vw, 50vw',attr='loading="lazy"')=>{
  const [p,e,w,full,alt]=IMG[k],set=w.map(x=>`${U}${p}-${x}.${e} ${parseInt(x)}w`);
  if(full)set.push(`${U}${p}.${e} ${full}w`);
  return `<img src="${U}${p}-${w[0]}.${e}" srcset="${set.join(', ')}" sizes="${sizes}" alt="${esc(alt)}" ${attr}>`};

const NAMES={'byggservice':'Byggservice','byggskador-forsakring':'Byggskador & Försäkring','forvaltning-brf':'Förvaltning & BRF','delreparationer':'Delreparationer','kommun-fastighetsbolag':'Kommun & Fastighetsbolag','restaurang-butiksmiljo':'Restaurang & Butiksmiljö','lokalanpassning':'Lokalanpassning','for-privatkunder':'För Privatkunder','riv-sanering':'Riv & Sanering','badrumsrenovering':'Badrumsrenovering','koksrenovering':'Köksrenovering','stambyte':'Stambyte','vattenskada':'Vattenskada','brandskada':'Brandskada','maleri':'Måleri','betongrenovering':'Betongrenovering','fasadmalning':'Fasadmålning','takrenovering':'Takrenovering','innergardsrenovering':'Innergårdsrenovering','totalentreprenad':'Totalentreprenad','kontorsanpassning':'Kontorsanpassning','hyresgastanpassning':'Hyresgästanpassning'};
const DAMAGE=['vattenskada','brandskada','byggskador-forsakring'];

// The four paths from the start page
const WHO={
'privatpersoner':{h:'Privatpersoner',p:['Vi hjälper dig med köksrenovering, badrumsrenovering, måleri, fasadmålning och delreparationer i Stockholm. Vi utför också ombyggnad och återställning efter vattenskador eller brandskador i hus och lägenheter.','Inför renoveringen går vi igenom vad du vill förändra, vilka delar som ska behållas och vilka arbeten som behövs.'],
 img:['2024/04/privatkunder-bygg-1024x682.jpg','Privatpersoner'],s:['koksrenovering','badrumsrenovering','maleri','fasadmalning','takrenovering','delreparationer','vattenskada','brandskada'],r:['badrumsrenovering-valhallavagen-stockholm','brandskada-huddinge','fasadmalning-ridhus-upplands-vasby'],
 q:'Planerar du att renovera, bygga om eller reparera din bostad?',a:'Berätta vad du vill förändra, så går Saneco Bygg igenom bostadens förutsättningar och vilka arbeten som behöver planeras.'},
'brf-fastighetsagare':{h:'BRF och fastighetsägare',p:['Vi hjälper bostadsrättsföreningar, fastighetsägare och förvaltare med byggservice i Stockholm, renovering, underhåll och återställning efter skador.','Arbetet planeras med hänsyn till boende, hyresgäster och fastighetens drift.'],
 img:['2024/04/forvaltning-brf-1024x1024.webp','Förvaltning och BRF'],s:['byggservice','stambyte','takrenovering','fasadmalning','betongrenovering','innergardsrenovering','totalentreprenad','vattenskada'],r:['takrenovering-lilla-essingen-brf-disponenten','innergardsrenovering-sodermalm-brf-kastanjen','betongrenovering-skarsatra-lidingo'],
 q:'Behöver er BRF eller fastighetsförvaltning hjälp med underhåll, byggservice eller ett större byggprojekt?',a:'Saneco Bygg går igenom fastighetens behov och planerar arbetet med hänsyn till boende, gemensamma utrymmen och den löpande förvaltningen.'},
'foretag-offentliga':{h:'Företag och offentliga beställare',p:['Vi utför lokalanpassning i Stockholm och byggentreprenad för företag, kommuner och andra offentliga beställare. Arbetet kan omfatta ombyggnad, renovering och underhåll i kontor, butiker, skolor och verksamhetslokaler.','Om verksamheten är igång under byggtiden planerar vi tillträde, leveranser och arbetstider tillsammans med er.'],
 img:['2024/05/byggkranar-1024x683.webp','Kommun och Fastighetsbolag'],s:['lokalanpassning','kontorsanpassning','hyresgastanpassning','restaurang-butiksmiljo','kommun-fastighetsbolag','byggservice','totalentreprenad','riv-sanering'],r:['utbyggnad-jack-and-jones-quality-outlet','malning-av-vindskivor-pa-stockholms-stadion','nybyggnation-entre-stockholm-quality-outlet'],
 q:'Planerar ni underhåll, ombyggnad eller andra byggåtgärder i ert fastighetsbestånd?',a:'Saneco Bygg hjälper kommuner och fastighetsbolag att gå igenom omfattning, arbetsordning och de delar som behöver samordnas.'},
'forsakringsbolag':{h:'Försäkringsbolag och skadebeställare',p:['Vi samarbetar med försäkringsbolag och andra skadebeställare vid byggskador och försäkringsskador i Stockholm. Vi samordnar bedömning, rivning, sanering, reparation och återställning efter vatten-, fukt- och brandskador.','Vi kalkylerar skadeärenden i MEPS och dokumenterar arbetet enligt uppdraget.'],
 img:['2024/05/rivning-1024x683.jpg','Riv och Sanering'],s:['byggskador-forsakring','vattenskada','brandskada','riv-sanering','delreparationer','maleri'],r:['jourskada-takbrand-i-taby','brandskada-huddinge'],
 q:'Behöver ni hjälp efter en bygg- eller försäkringsskada?',a:'Kontakta Saneco Bygg för en första genomgång av skadan och vilka åtgärder som kan behövas. Vi återkommer så snart vi kan.',to:'skada'}};

const FAQ=[['Vilka typer av byggprojekt utför Saneco Bygg?','Saneco Bygg utför byggservice, renoveringar, ombyggnationer, delreparationer, entreprenader och återställning efter vatten-, fukt- och brandskador. Uppdragen kan omfatta enskilda arbeten eller projekt där flera yrkesgrupper behöver samordnas.'],
['I vilka områden utför ni byggarbeten?','Saneco Bygg har kontor på Lidingö och utför uppdrag i Stockholm och hela Storstockholm. Arbetsområdet omfattar bland annat Lidingö, Nacka, Solna, Sundbyberg, Danderyd, Täby och samtliga kommuner i Stockholms län.'],
['Kan Saneco samordna hela byggprojektet?','Ja. Med egen projektledning och kompetens inom flera yrkesområden kan vi samordna kalkylering, planering, rivning, sanering, byggnation, måleri, kvalitetskontroll och färdig återställning.'],
['Arbetar Saneco Bygg med försäkringsskador?','Ja. Vi arbetar med skadeärenden efter bland annat vatten-, fukt- och brandskador. Saneco kan ta fram underlag och kalkyler samt samordna rivning, sanering, reparation och återställning i kontakt med försäkringsbolag och andra skadebeställare.'],
['Hur skickar jag en förfrågan om ett byggprojekt?','Du kan skicka en förfrågan via kontaktformuläret, ringa 08-598 595 10 eller mejla info@sanecobygg.se. Beskriv gärna fastighetstyp, adress, arbetets omfattning och önskad tidplan. Bifoga bilder, ritningar eller skadeunderlag när det finns.']];
const STEPS=[['Första kontakt','Du beskriver behovet via formulär, telefon eller e-post. Vid behov bokas platsbesök eller vidare genomgång.'],['Bedömning och genomgång','Vi går igenom fastighetens förutsättningar, projektets omfattning, risker och vilka åtgärder som behövs.'],['Kalkyl och planering','Vi tar fram åtgärdsförslag, kalkyl, tidplan och resursplanering så att arbetet får en tydlig struktur från start.'],['Genomförande','Projektledning samordnar rivning, sanering, byggnation, måleri och övriga yrkesgrupper utifrån uppdragets behov.'],['Kontroll och överlämning','Arbetet följs upp med kvalitetskontroll, slutgenomgång och tydlig kommunikation fram till färdig återställning.']];
const TEAM=[['Primus Dahl','VD','2024/04/Primus-Dahl.webp','primus.dahl'],['Josefin Alerydh','Vice VD','2026/09/josefin-alerydh.webp','josefin.alerydh'],['Jonathan Bohlin','IT- och Ekonomichef','2024/04/Jonathan-Bohlin.webp','jonathan.bohlin'],['Jonas Fredriksson','Verksamhetschef för Måleri','2024/04/Jonas-Fredriksson.webp','jonas.fredriksson'],['Freddy Klaving','Produktionschef','2024/04/Freddy-Klaving.webp','freddy.klaving'],['Rickard Nilsson','Projektchef','2026/09/jpeg-146-scaled-e1789716208181-1862x2048.jpg','rickard.nilsson'],['Ulf Michaelsson','Projektspecialist','2024/04/Ulf-Michaelsson-.webp','ulf.michaelsson'],['Anton Lejon','Projektledare','2024/04/Anton-Lejon.webp','anton.lejon']];

const card=k=>`<a class="card" href="#projekt/${k}" data-k="${k}"><figure>${pic(k,'(max-width:560px) 90vw, 420px')}</figure><h3>${esc(PROJ[k].h)}</h3></a>`;
const acc=(keys,open)=>keys.map(k=>`<details name="tj"${k===open?' open data-mal':''}><summary>${esc(NAMES[k])}</summary><div><div class="txt">${ps(SERV[k])}</div><a class="btn" href="#kontakt/${DAMAGE.includes(k)?'skada':'offert'}/${k}">Få en kostnadsfri offert ${arr}</a></div></details>`).join('');
const next=(h,p,to)=>`<a class="next" href="#${to}"><div><h2>${esc(h)}</h2>${p?`<p class="lead">${esc(p)}</p>`:''}</div><span class="ring">${arr}</span></a>`;
const back=(to,t)=>`<a class="back" href="#${to}">${arr}${t}</a>`;

// Long text pages (sidor.js): one row per section, heading left and text right
const inl=t=>esc(t).replace(/\[(.+?)\]\((#[\w\/-]+)\)/g,'<a href="$2">$1</a>').replace('info@sanecobygg.se','<a href="mailto:info@sanecobygg.se">$&</a>').replace('08-598 595 10','<a href="tel:+46859859510">$&</a>');
const dok=key=>SIDOR[key].trim().split(/^## /m).slice(1).map(sec=>{const [h,...L]=sec.trim().split('\n');let o='',i=0;
  const run=(c,f)=>{let r='';while(i<L.length&&L[i].startsWith(c))r+=f(L[i++].slice(c.length));return r};
  while(i<L.length){const l=L[i];
    if(l.startsWith('### ')){o+=`<h3>${inl(l.slice(4))}</h3>`;i++}
    else if(l.startsWith('- '))o+=`<ul>${run('- ',t=>`<li>${inl(t)}</li>`)}</ul>`;
    else if(l.startsWith('| '))o+=`<dl class="facts">${run('| ',t=>{const [a,b]=t.split(' | ');return `<div><dt>${inl(a)}</dt><dd>${inl(b)}</dd></div>`})}</dl>`;
    else if(l.startsWith('? ')){o+='<div class="fragor">';while(i<L.length&&L[i].startsWith('? ')){o+=`<details name="faq"><summary>${inl(L[i].slice(2))}</summary><div><p>${inl(L[i+1])}</p></div></details>`;i+=2}o+='</div>'}
    else{o+=`<p>${inl(l)}</p>`;i++}}
  return `<section class="split"><div class="stick"><h2>${inl(h)}</h2></div><div class="dok">${o}</div></section>`}).join('');

const V={
'rot-avdrag':()=>`<section class="page"><div><h1 tabindex="-1">ROT-avdrag 2026 – så fungerar det vid renovering</h1><p class="lead">Ska du renovera badrummet, renovera köket eller måla om hemma? Med ROT-avdrag kan du få skattereduktion för en del av arbetskostnaden vid godkända renoveringar, reparationer och underhållsarbeten. Under 2026 är ROT-avdraget högst 30 procent av arbetskostnaden inklusive moms.</p><a class="btn big" href="#kontakt/offert">Begär offert på din renovering ${arr}</a></div>${pic('badrumsrenovering-valhallavagen-stockholm','(max-width:760px) 100vw, 50vw','')}</section>
<div class="band"><div class="in rader">${dok('rot-avdrag')}</div></div>
${next('Planerar du en renovering i Stockholm?','Ett nytt kök, ett renoverat badrum eller omsorgsfullt utfört måleri börjar med en tydlig beskrivning av vad du vill förändra.','kontakt/offert')}`,

integritetspolicy:()=>`<section class="plain navy"><div class="in"><h1 tabindex="-1">Integritetspolicy</h1><p class="lead">Senast uppdaterad: 28 juli 2026</p><div class="txt lead"><p>Saneco Bygg AB värnar om din personliga integritet. I denna integritetspolicy förklarar vi vilka personuppgifter vi behandlar, varför vi behandlar dem, hur länge uppgifterna sparas och vilka rättigheter du har.</p><p>Policyn gäller när du besöker vår webbplats, kontaktar oss, begär offert, skickar en jobbansökan eller har kontakt med oss som kund, leverantör, samarbetspartner eller representant för en organisation.</p></div></div></section>
<div class="band"><div class="in rader">${dok('integritetspolicy')}</div></div>`,

hem:()=>`<section class="hero"><div class="pic">${pic('takrenovering-lilla-essingen-brf-disponenten','(max-width:760px) 100vw, 55vw','fetchpriority="high"')}
<div class="say"><h1 tabindex="-1">Saneco Bygg - byggskador, renovering och entreprenad i Storstockholm</h1><p>Med egen projektledning, strukturerad kalkylering och kompetens inom fler än tio yrkesområden kan vi samordna hela arbetet – från första bedömning och rivning till sanering, byggnation, måleri, kvalitetskontroll och färdig återställning.</p></div></div>
<div class="pick"><h2>Byggprojekt för olika beställare</h2>${Object.keys(WHO).map(k=>`<a href="#${k}"><b>${WHO[k].h}</b>${arr}</a>`).join('')}</div></section>
<section class="band"><div class="in"><div class="split"><h2>Därför väljer kunder Saneco Bygg</h2><div class="txt"><p class="lead">Saneco Bygg kombinerar egen projektledning, tydlig kommunikation och samlad kompetens inom flera yrkesområden. Det ger beställaren en tydlig kontaktväg, bättre kontroll över tidplan och ekonomi samt ett genomförande där arbetsmomenten samordnas från start till färdigt resultat.</p></div></div>
<dl class="nums"><div><dt>Slutförda bygguppdrag</dt><dd>+7000</dd></div><div><dt>Uppdrag per år</dt><dd>+1250</dd></div><div><dt>Avtalade beställare</dt><dd>+20</dd></div><div><dt>Yrkesområden</dt><dd>+10</dd></div></dl></div></section>
<section class="navy" style="padding-block:var(--pad)"><div class="top in" style="padding-inline:var(--gut);max-width:none"><h2>Byggprojekt i Storstockholm</h2><a class="link" href="#projekt">Se alla referensprojekt ${arr}</a></div><div class="rail" tabindex="0" role="region" aria-label="Referensprojekt">${['malning-av-vindskivor-pa-stockholms-stadion','fasadmalning-ridhus-upplands-vasby','innergardsrenovering-sodermalm-brf-kastanjen','badrumsrenovering-valhallavagen-stockholm','utbyggnad-jack-and-jones-quality-outlet','totalentreprenad-arsta-steningevagen'].map(card).join('')}</div><div class="rull"><i aria-hidden="true"><b></b></i><button type="button" aria-label="Föregående">${arr}</button><button type="button" aria-label="Nästa">${arr}</button></div></section>
<section class="band sky"><div class="in"><h2>Så arbetar vi – från förfrågan till färdigt projekt</h2><ol class="steps">${STEPS.map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></div></section>
<section class="half"><img src="${U}2026/09/brandskadat-tak-kontorsbyggnad-taby-1024x683.webp" alt="Brandskadat tak på kontorsbyggnad i Täby efter takbrand." loading="lazy"><div><h2>Specialister på byggskador</h2><p class="lead">Saneco har omfattande erfarenhet av byggskador och skadeåterställning. Vid vatten-, fukt- och brandskador kan vi samordna rivning, sanering, reparation och färdig återställning.</p><a class="btn big" href="#kontakt/skada">Byggskador och Försäkring ${arr}</a></div></section>
<section class="band"><div class="in split"><div class="stick"><h2>Vanliga frågor om Saneco Bygg</h2></div><div>${FAQ.map(f=>`<details name="faq"><summary>${f[0]}</summary><div><p class="txt">${f[1]}</p></div></details>`).join('')}</div></div></section>
${next('Kontakta Saneco Bygg','Kontakta Saneco Bygg för frågor, kostnadsfri offert och byggprojekt i Stockholm.','kontakt')}`,

vem:k=>{const w=WHO[k];return `<section class="page"><div>${back('hem','Byggprojekt för olika beställare')}<h1 tabindex="-1">${w.h}</h1><div class="txt lead">${ps(w.p)}</div><a class="btn big" href="#kontakt${w.to?'/'+w.to:''}">Kontakta oss ${arr}</a></div><img src="${U}${w.img[0]}" alt="${w.img[1]}"></section>
<section class="band"><div class="in split"><div class="stick"><h2>Våra tjänster</h2></div><div>${acc(w.s)}</div></div></section>
<section class="band navy"><div class="in"><div class="top"><h2>Referensprojekt</h2><a class="link" href="#projekt">Se alla referensprojekt ${arr}</a></div><div class="trio">${w.r.map(card).join('')}</div></div></section>
${next(w.q,w.a,'kontakt')}`},

tjanster:k=>`<section class="page"><div><h1 tabindex="-1">Byggtjänster i Stockholm och Storstockholm</h1><p class="lead">Beroende på projektets omfattning kan vi ansvara för enskilda byggåtgärder eller samordna flera yrkesområden med egen projektledning från planering till färdigt arbete.</p></div>${pic('malning-av-vindskivor-pa-stockholms-stadion','(max-width:760px) 100vw, 50vw','')}</section>
<section class="band"><div class="in split"><div class="stick"><h2>Byggtjänster för fastigheter, företag och privatpersoner</h2><p>Våra uppdrag omfattar bland annat byggskador och försäkringsskador, renovering, lokalanpassning, rivning och sanering, betongrenovering, delreparationer, måleri samt löpande byggservice och underhåll.</p></div><div>${acc(Object.keys(NAMES),k)}</div></div></section>
${next('Har du några frågor eller funderingar om våra byggtjänster?','Tveka inte att kontakta oss, vi återkommer så snart vi kan!','kontakt')}`,

projekt:k=>{if(k&&PROJ[k]){const p=PROJ[k];return `<section class="page"><div>${back('projekt','Referensprojekt')}<h1 tabindex="-1">${esc(p.h)}</h1><p class="lead">${esc(p.p[0])}</p></div>${pic(k,'(max-width:760px) 100vw, 50vw','data-hero')}</section>
<section class="band"><div class="in split"><div class="stick"><h3>Projektfakta</h3><dl class="facts">${p.f.map(f=>{const i=f.indexOf(': ');return `<div><dt>${esc(f.slice(0,i))}</dt><dd>${esc(f.slice(i+2))}</dd></div>`}).join('')}</dl></div><div><h2 style="margin-bottom:28px">${esc(p.h2)}</h2><div class="txt">${ps(p.p.slice(1))}</div></div></div></section>
${next(p.q,'','kontakt/'+(/brand/.test(k)?'skada':'offert'))}`}
return `<section class="plain"><div class="in"><h1 tabindex="-1">Referensprojekt i Stockholm och Storstockholm</h1><p class="lead">Se genomförda referensprojekt från Saneco Bygg inom byggskador, renovering, måleri, sanering och entreprenad.</p></div></section><section class="band" style="padding-top:0"><div class="in grid">${Object.keys(IMG).map(card).join('')}</div></section>
${next('Kontakta Saneco Bygg','Kontakta Saneco Bygg för frågor, kostnadsfri offert och byggprojekt i Stockholm.','kontakt')}`},

'om-oss':()=>`<section class="page"><div><h1 tabindex="-1">Om Saneco Bygg AB</h1><p class="lead">Vi vet att en fastighet är mer än en byggnad. Varje projekt berör någons hem, arbetsplats, verksamhet eller investering. Därför arbetar vi med noggrannhet, respekt och tydlig kommunikation, oavsett om uppdraget gäller en mindre renovering eller en större entreprenad.</p></div><img src="${U}2024/03/saneco-bygg-medarbetare.jpg" alt="Saneco Bygg" style="object-position:75% 30%"></section>
<section class="band"><div class="in years">${[['2013','Saneco Bygg AB grundades 2013','Vår resa började med totalentreprenader inom renovering och ombyggnation av privatbostäder. Redan från starten arbetade vi nära våra kunder för att förstå deras behov, planera varje arbetsmoment och skapa ett tydligt genomförande från första kontakt till färdigställande.'],['2016','Från renovering till byggskador och återställning','År 2016 tog Saneco Bygg ett viktigt steg när vi tecknade ramavtal med ett av Sveriges största försäkringsbolag. Det gav oss möjlighet att arbeta mer omfattande med vatten-, fukt- och brandskador samt andra typer av skade- och reparationsuppdrag.'],['2022','K.G. Fredriksson Måleri – en del av Saneco Bygg sedan 2022','År 2022 förvärvade Saneco Bygg K.G. Fredriksson Måleri, ett etablerat måleriföretag med lång erfarenhet och bred kompetens inom måleri.'],['70','70 medarbetare med kompetens inom flera yrkesområden','Saneco Bygg har totalt 70 anställda i organisationen, inom byggproduktion, projektledning, rivning, sanering, måleri och administration. Genom att samla flera yrkesområden kan vi planera, samordna och genomföra både mindre byggserviceuppdrag och större skade- och entreprenadprojekt.']].map(y=>`<article><b aria-hidden="true">${y[0]}</b><div><h2>${y[1]}</h2><p class="txt">${y[2]}</p></div></article>`).join('')}</div></section>
<section class="band sky"><div class="in split"><h2>Vår vision – att bli bäst på byggskador i Sverige</h2><div class="txt lead"><p>Saneco Bygg ska vara det självklara valet för beställare som behöver hjälp med byggskador, skadeåterställning och byggentreprenader i Stockholm och Storstockholm.</p><p>Vår ambition är att förena snabb återkoppling med tydlig projektledning och ett genomförande där kvalitet, ekonomi och tidplan följs upp från start till överlämning.</p></div></div></section>
<section class="band"><div class="in"><div class="top"><h2>Möt teamet på Saneco Bygg</h2></div><div class="team">${TEAM.map(t=>`<div><img src="${U}${t[2]}" alt="${t[0]}" loading="lazy"><h3>${t[0]}</h3><p>${t[1]}</p><a href="mailto:${t[3]}@sanecobygg.se">${t[3]}@sanecobygg.se</a></div>`).join('')}</div></div></section>
${next('Kontakta Saneco Bygg','Kontakta Saneco Bygg för frågor, kostnadsfri offert och byggprojekt i Stockholm.','kontakt')}`,

kontakt:(typ,val)=>typ&&FORM[typ]?formular(typ,val):`<section class="band navy" style="padding-top:clamp(40px,5vw,72px)"><div class="in"><h1 tabindex="-1">Kontakta Saneco Bygg</h1>
<div class="choices">
<a href="#kontakt/offert"><div><h2>Få en kostnadsfri offert</h2><p class="lead">Beskriv gärna fastighetstyp, adress, arbetets omfattning och önskad tidplan.</p></div>${arr}</a>
<a href="#kontakt/skada"><div><h2>Byggskador och Försäkring</h2><p class="lead">Kontakta Saneco Bygg för en första genomgång av skadan och vilka åtgärder som kan behövas.</p></div>${arr}</a>
<a href="#kontakt/meddelande"><div><h2>Skicka ett meddelande</h2><p>Har du några frågor eller funderingar om våra byggtjänster?</p></div>${arr}</a>
<a href="tel:+46859859510"><div><h2>Ring 08-598 595 10</h2><p>Öppettider<br>Måndag 07-16<br>Tisdag 07-16<br>Onsdag 07-16<br>Torsdag 07-16<br>Fredag 07-16</p></div>${arr}</a>
<a href="#kontakt/ansokan"><div><h2>Skicka din ansökan</h2><p>Just nu har vi inga lediga tjänster, men du är välkommen att skicka en spontanansökan via formuläret.</p></div>${arr}</a>
</div><div class="also"><a class="link" href="#tjanster">Se våra tjänster</a><a class="link" href="#projekt">Se alla referensprojekt</a><a class="link" href="mailto:info@sanecobygg.se">info@sanecobygg.se</a></div></div></section>
<section class="half sky"><div><h2>Byggföretag med kontor på Lidingö</h2><p class="lead">Saneco Bygg AB<br>Förrådsvägen 9<br>181 41 Lidingö</p></div><img src="${U}2026/06/lidingo2.jpg" alt="Lidingö" loading="lazy"></section>`};

const FORM={
offert:{h:'Få en kostnadsfri offert',p:['Beskriv gärna fastighetstyp, adress, arbetets omfattning och önskad tidplan.','Bifoga bilder, ritningar eller skadeunderlag när det finns.'],c:['badrumsrenovering','koksrenovering','maleri','fasadmalning','takrenovering','betongrenovering','innergardsrenovering','stambyte','lokalanpassning','kontorsanpassning','byggservice','totalentreprenad'],b:'Skicka meddelande'},
skada:{h:'Byggskador och Försäkring',p:['Beskriv skadorna på er fastighet och ange adressen. Bifoga gärna bilder, besiktningsunderlag eller handlingar från försäkringsbolaget.','Vi återkommer så snart vi kan.'],c:['vattenskada','brandskada','riv-sanering','delreparationer'],b:'Skicka meddelande'},
meddelande:{h:'Skicka ett meddelande',p:['Har du några frågor eller funderingar om våra byggtjänster?','Tveka inte att kontakta oss, vi återkommer så snart vi kan!'],b:'Skicka meddelande'},
ansokan:{h:'Skicka din ansökan',p:['Just nu har vi inga lediga tjänster, men du är välkommen att skicka en spontanansökan via formuläret.'],job:1,b:'Skicka ansökan'}};
const inp=(id,t,type,auto,req)=>`<label class="f" for="${id}">${t}<input id="${id}" name="${id}" type="${type}" ${auto?`autocomplete="${auto}"`:''} ${req?'required':''}></label>`;
function formular(typ,val){const f=FORM[typ];let c=f.c?[...f.c]:null;if(c&&NAMES[val]&&!c.includes(val))c.unshift(val);
return `<section class="band" style="padding-top:clamp(32px,4vw,56px)"><div class="in">${back('kontakt','Kontakta Saneco Bygg')}<div class="split"><div class="stick"><h1 tabindex="-1">${f.h}</h1><div class="txt lead">${ps(f.p)}</div><a class="link" href="tel:+46859859510">Ring 08-598 595 10</a></div>
<form id="form">${c?`<fieldset class="w"><legend>Våra tjänster</legend><div class="chips">${c.map(k=>`<label><input type="checkbox" name="tjanst" value="${k}" ${k===val?'checked':''}><span>${esc(NAMES[k])}</span></label>`).join('')}</div></fieldset>`:''}
${inp('namn','Namn','text','name',1)}${inp('telefon','Telefon','tel','tel')}${inp('epost','E-post','email','email',1)}${f.job?`<label class="f" for="tjanst">Intresserad av tjänst<input id="tjanst" name="tjanst" value="Spontanansökan" readonly></label>`:inp('ort','Ort','text','address-level2')}
<label class="f w" for="msg">Meddelande<textarea id="msg" name="msg" required></textarea></label>
<label class="f w" for="fil">${f.job?'CV och personligt brev':'Fil'}<input id="fil" type="file" multiple></label>
${f.job?'':`<p class="w small">När du skickar meddelandet behandlar Saneco Bygg AB dina personuppgifter för att hantera och besvara din förfrågan. Läs mer i vår <a href="#integritetspolicy" target="_blank">integritetspolicy</a>.</p><label class="w ok" for="policy"><input id="policy" type="checkbox" required>Jag har tagit del av integritetspolicyn.</label>`}
<div class="w"><button class="btn big">${f.b} ${arr}</button></div></form></div></div></section>`}

// Navigation
let draft={};
const depth=h=>h==='hem'?0:h.startsWith('kontakt/')?3:h==='kontakt'?2:1+(h.split('/').length-1);
function draw(){const h=location.hash.slice(1)||'hem',[a,b,c]=h.split('/');
  main.innerHTML=WHO[a]?V.vem(a):V[a]?V[a](b,c):V.hem();
  document.title=(h==='hem'?'':main.querySelector('h1').textContent+' - ')+'Saneco Bygg AB';
  nav.querySelectorAll('a').forEach(x=>x.getAttribute('href')==='#'+a?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  close();
  const f=document.getElementById('form');
  if(f){for(const e of f.elements)if(e.id in draft&&e.type!=='file'&&!e.readOnly)e.value=draft[e.id];
    f.oninput=e=>{const t=e.target;if(t.id&&!['file','checkbox'].includes(t.type))draft[t.id]=t.value};
    // DRAFT: nothing is sent. Connect to the company's form handler here.
    f.onsubmit=e=>{e.preventDefault();draft={};const d=document.createElement('div');d.className='done';d.setAttribute('role','status');d.tabIndex=-1;
      d.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5"/><path d="M7 12.5l3.5 3.5L17 9"/></svg><h2>Vi återkommer så snart vi kan.</h2><a class="link" href="#projekt">Se alla referensprojekt ${arr}</a>`;f.replaceWith(d);d.focus({preventScroll:true});d.scrollIntoView({block:'center'})}}}
// Fades content in once as it enters the screen.
const lugn=matchMedia('(prefers-reduced-motion:reduce)');
const syns=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('dold');syns.unobserve(e.target)}}));
function tona(){syns.disconnect();if(lugn.matches)return;
  main.querySelectorAll('.nums>div,.steps li,.grid .card,.trio .card,.years article,.team>div,.half>img').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)return;
    e.style.setProperty('--vanta',[...e.parentNode.children].indexOf(e)%4*.07+'s');e.classList.add('ton','dold');syns.observe(e)})}
// Project row: own bar and arrows instead of the native scroll bar
function rad(){const r=main.querySelector('.rail');if(!r)return;const b=main.querySelector('.rull b'),[f,n]=main.querySelectorAll('.rull button');
  const upp=()=>{const max=r.scrollWidth-r.clientWidth,k=r.clientWidth/r.scrollWidth;b.style.transform=`translateX(${max>0?r.scrollLeft/max*(1-k)*100:0}%) scaleX(${k})`;f.disabled=r.scrollLeft<4;n.disabled=r.scrollLeft>max-4};
  const ga=d=>r.scrollBy({left:d*(r.firstElementChild.offsetWidth+20),behavior:lugn.matches?'auto':'smooth'});
  f.onclick=()=>ga(-1);n.onclick=()=>ga(1);r.addEventListener('scroll',upp,{passive:true});new ResizeObserver(upp).observe(r);upp()}
const scrolls={};
if('scrollRestoration' in history)history.scrollRestoration='manual';
let cur=location.hash.slice(1)||'hem',clicked=false,y=0,byte=0;
addEventListener('scroll',()=>{y=scrollY},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]:not([target])');if(!a)return;clicked=true;
  if(a.getAttribute('href').slice(1)===cur){scrollTo({top:0,behavior:'smooth'});close();clicked=false}});
addEventListener('hashchange',()=>{const to=location.hash.slice(1)||'hem',from=cur,byClick=clicked;scrolls[from]=y;cur=to;clicked=false;
  const root=document.documentElement;root.classList.toggle('bak',depth(to)<depth(from));
  const slug=s=>s.startsWith('projekt/')?s.slice(8):null,shared=slug(to)||slug(from);
  const mark=()=>{if(!shared)return null;const el=slug(location.hash.slice(1))===shared&&main.querySelector('[data-hero]')||main.querySelector(`.card[data-k="${shared}"] img`);return el};
  const go=()=>{draw();scrollTo(0,byClick?0:scrolls[to]||0);if(byClick)main.querySelector('[data-mal]')?.scrollIntoView();tona();rad();main.querySelector('h1')?.focus({preventScroll:true})};
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches){go();return cue()}
  // #mer has its own layer above the shared image; it leaves with the old page and returns when the new one has settled
  const nr=++byte;
  const old=slug(from)===shared?main.querySelector('[data-hero]'):main.querySelector(`.card[data-k="${shared}"] img`);
  if(old)old.style.viewTransitionName='bild';
  let nu;const t=document.startViewTransition(()=>{root.classList.add('byter');mer.dataset.av='';go();if(old){nu=mark();if(nu)nu.style.viewTransitionName='bild'}});
  t.ready.catch(()=>{});t.finished.finally(()=>{if(nu)nu.style.viewTransitionName='';if(nr!==byte)return;root.classList.remove('byter');cue()})});
function close(){nav.classList.remove('on');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('on')));
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// Scroll cue: names the next heading when it is below the screen and nothing else shows that the page goes on.
// At the top of a page any heading, card or form field counts; further down only whole sections do.
const mer=document.createElement('button');mer.id='mer';mer.type='button';mer.dataset.av='';mer.innerHTML=`<span></span><i>${arr}</i>`;main.after(mer);
let goal=null,idle;
const SEC='.pick h2,.stick h3,section h2:not(.pick h2,.choices h2,.done h2),.next h2',ALL=SEC+',.choices h2,.grid .card h3,label.f,label.ok';
// Where an element counts as seen; a form's last field stands in for its submit button
const edge=e=>{const f=e.closest('form'),b=e.getBoundingClientRect();return !f?b.bottom:e===[...f.querySelectorAll('label.f,label.ok')].pop()?f.querySelector('.btn').getBoundingClientRect().bottom:b.top+30};
function cue(){clearTimeout(idle);if(document.documentElement.classList.contains('byter'))return;const top=scrollY<40,fold=innerHeight-16;
  const el=[...main.querySelectorAll(top?ALL:SEC)].find(e=>e.getBoundingClientRect().top>76&&edge(e)>fold);
  // A later section's heading already on screen is cue enough
  const seen=top&&[...main.querySelectorAll(':scope>:not(:first-child) :is(h2,.stick h3,.card h3)')].some(e=>e.getBoundingClientRect().bottom<=fold);
  goal=el&&!seen&&(top||el.getBoundingClientRect().top-fold<innerHeight*.35)?el:null;
  if(goal)mer.firstChild.textContent=goal.matches('.f')?goal.firstChild.textContent.trim():goal.textContent;
  mer.toggleAttribute('data-av',!goal)}
addEventListener('scroll',()=>{clearTimeout(idle);if(scrollY>=40)mer.dataset.av='';idle=setTimeout(cue,180)},{passive:true});
addEventListener('resize',cue);new ResizeObserver(cue).observe(main);
mer.onclick=()=>{if(!goal)return;const el=goal;if(!el.matches('label'))el.tabIndex=-1;
  scrollTo({top:scrollY+el.getBoundingClientRect().top-76-36,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  (el.matches('label')?el.querySelector('input,textarea'):el).focus({preventScroll:true})};
draw();tona();rad();cue();
}
