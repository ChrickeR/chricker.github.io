@@ 01 | 

## Arkitektur som | organisatorisk | förmåga

*Att odla värde, förmågan att fatta beslut och det vi behöver ha gemensamt.*

En tillämpning av Organizational Flow

Gemensamma ramar och stöd · Organizational Flow Mapping

@@ 02 | LÄSANVISNING

## Det här ger guiden dig

Arkitektur som förmåga betyder att hela organisationen kan fatta bra arkitekturbeslut, inte bara arkitekterna. Guiden visar hur en arkitekturfunktion, ofta kallad EA efter Enterprise Architecture, kan stödja det. Den är för dig som leder, inom IT eller utanför.

### Ett sätt, inte ett recept

Det här är ett sätt att göra det på. Du känner din organisation bättre än jag. Det som har vuxit fram på ett ställe går inte att kopiera rakt av, eftersom förutsättningarna inte följer med. Ta det som hjälper, gör om det som inte passar och lämna resten.

### Så är guiden upplagd

:: toc
3–9 | I · Varför arkitektur, och varför EA | Vad arkitektur är bra för, varför mer kontroll ofta ger mer väntan och vad funktionen ska göra.
10–12 | II · Gemensamma ramar och stöd | De tre pelarna i praktiken: vem som får besluta vad, gemensamma processer och ett register som alla kan se.
13–16 | III · Förstå tillsammans och förändra | Fyra samtal, ett exempel från början till slut och ett test innan ni börjar.
17 | Referenser | Kopplingen till Organizational Flow och vidare läsning.

*Har du tio minuter? Läs sidorna 3, 9 och 10. Ett exempel följer med genom guiden: en ny företagskund som inte får lägga sin första order. Företaget och siffrorna är påhittade.*

@@ 03 | I / VARFÖR ARKITEKTUR | 05

KÄRNBUDSKAP

## Kompetens hos människor. | Förmåga i organisationen.

> Arkitekturkompetens är kunskap och omdöme hos människor. Arkitekturfunktionens uppgift är att hålla ihop riktningen och ge stöd.

Ett byggföretag registrerar sig som kund en måndagsmorgon. På onsdagen kan det fortfarande inte beställa. Sälj väntar på ekonomi, ekonomi väntar på sälj och affärssystemet har stoppat ordern. Ingen har gjort fel. Ändå väntar kunden.

Det är ett arkitekturproblem, även om ingen ritning visar det. Två system menar olika saker med ordet kund, och ingen har fått i uppgift att avgöra vad som gäller.

### Tre ord som ofta blandas ihop

:: cards
Förmåga | Något organisationen klarar tillsammans, till exempel att ta emot en ny kund så att första ordern blir rätt. Den ska fungera även när någon slutar.
Kompetens | Att se hur verksamhet, information och teknik hänger ihop. En utvecklare kan ha den, liksom en produktägare eller en ekonom.
Funktion | Arkitekturfunktionen håller ihop riktningen över områdesgränserna och stödjer teamen. Besluten ligger kvar hos dem som äger frågan.

### Vad det ger

Kunden slipper lämna samma uppgifter två gånger. Det blir lättare att ändra, eftersom det syns hur saker hänger ihop och vem som ansvarar. Och ledningen ser alternativen innan pengarna är bundna. Följ hur länge kunden väntar och hur ofta något görs om, inte hur många arkitekturmöten som hålls.

:: idea
Arkitekturförmågan växer när kompetensen finns nära arbetet och arkitekturfunktionen håller ihop riktning, stöd och lärande.

@@ 04 | I / VARFÖR ARKITEKTUR

ORGANIZATIONAL FLOW

## Samma perspektiv. | Ett konkret område.

*Organizational Flow beskriver organisationens förmåga att hela tiden skapa värde. Här använder vi det sättet att se på arkitektur.*

:: tree
LJUS | syfte
KRONA | värde
GRENAR | samarbete
STAM | struktur
JORD | kultur
RÖTTER | förmågor
loop | LÄRANDE
base | INFORMATION · BESLUT · GENOMFÖRANDE

### Trädet är detsamma som i boken

Information, beslut och genomförande cirkulerar genom trädet, och erfarenheterna kommer tillbaka som lärande. Ingen del klarar sig utan de andra.

### Byggföretaget i trädet

Kunden som väntar syns i kronan: värdet uteblir. Orsaken sitter längre ner. Sälj och ekonomi menar inte samma sak med kund (grenarna), och ingen har mandat att avgöra frågan (stammen). Ett nytt system hade inte hjälpt.

@@ 05 | I / VARFÖR ARKITEKTUR | 07

## Nio principer

:: cards
Kunskap nära besluten | Den som beslutar ska ha arkitekturkompetens intill sig, inte i en kö.
Samma riktning, olika lösningar | Vi är överens om vart vi ska och var gränserna går. Alla behöver inte göra likadant.
Varje område formar sin väg | Området beskriver själv hur dess förmågor och system ska utvecklas. Det är dess målarkitektur.
Beslut på rätt nivå | Det som bara rör teamet avgör teamet. Det som rör fler avgörs med dem.
Samma ansvar oavsett leverantör | Kunskapen om viktiga val stannar hos oss, även när andra bygger.
Kontroll efter risk | En ändrad text och en ändrad betalning ska inte granskas lika hårt.
Dela med eftertanke | En delad lösning ska ha en nytta, en ägare och en budget.
Lär och ändra | En regel som inte längre hjälper tas bort.
Med från början | Arkitektur gör mest nytta innan lösningen är vald.

### Frihet och gemensam riktning

Får alla göra som de vill slutar det med fem kundregister. Bestäms allt centralt hamnar besluten långt från dem som kan frågan. Den balansen blir aldrig klar.

:: image
Frihet · teamen äger besluten | Gemensam riktning · vi håller ihop

*Ge mer utrymme där teamet har visat att det klarar det, och mer stöd där risken är stor.*

@@ 06 | I / VARFÖR ARKITEKTUR | 08

ARKITEKTUR SOM ORGANISATORISK FÖRMÅGA

## När kontroll skapar | mer väntan.

*När något går fel är det lätt att lägga till en granskning. Finns orsaken kvar får man både felen och väntan.*

### Tillitsspiralen

En faktura går till fel kund. Ledningen vill att alla nya kunder godkänns centralt. Nu väntar varje kund i två dagar. Säljarna hittar genvägar, det blir nya fel och någon föreslår ännu en kontroll.

Fakturan gick fel för att två kunder hade nästan samma namn och ingen hade bestämt hur man skiljer dem åt. Ett extra godkännande ändrar inte på det. Leta efter orsaken först.

### Granska efter vad som står på spel

:: steps
Liten ändring: teamet gör den | En ny hjälptext i registreringen. Teamet testar och publicerar. Ingen annan behöver godkänna.
Fler berörs: prata ihop er | Organisationsnumret blir frivilligt, och ekonomi får fakturor utan mottagare. Ägarna kommer överens och skriver vem som beslutar.
Stora följder: ta in specialister | Säkerhet, känsliga uppgifter och stora belopp kan kräva formellt godkännande. Där gäller era mandat och de krav ni lyder under.

Inom reglerade områden kan oberoende granskning vara ett krav. Då gäller det. Frågan är om granskningen motsvarar risken, inte om den känns trygg.

@@ 07 | I / VARFÖR ARKITEKTUR | 11

ARKITEKTUR SOM ORGANISATORISK FÖRMÅGA

## Fråga dem som berörs. | Låt en person besluta.

*Arbetssättet kallas Advice Process. Den som ska besluta söker först råd hos dem som påverkas och dem som kan frågan. Sedan beslutar hen själv.*

### Varje beslut behöver ett namn

Produktägaren avgör hur registreringen ska fungera. Informationsägaren avgör vad som räknas som samma kund. Ekonomichefen avgör kreditgränsen. Teamet kan äga tjänsten tillsammans, men en titel räcker inte som mandat.

### Råd är inte godkännande

Beslutsägaren måste lyssna men behöver inte få med sig alla. Går hen emot ett råd skriver hen varför, och följderna är hens.

### Exempel: enklare registrering

Produktägaren vill korta formuläret från tolv fält till fem. Kundservice berättar att kunderna fastnar på kundnumret. Ekonomi behöver organisationsnummer och fakturaadress. En utvecklare ser att resten kan hämtas från ett företagsregister. Beslutet blir sex fält, och ekonomi vet varför.

### Skriv ner de viktiga besluten

De flesta vardagsbeslut behöver ingen anteckning. Skriv när beslutet är svårt att ändra, påverkar andra team eller lär ifrågasättas igen. Vad valde ni, varför, vilka råd fick ni och när tittar ni igen? Det brukar kallas ADR, Architecture Decision Record.

@@ 08 | I / VARFÖR ARKITEKTUR | -

FÖLJ VÄRDE OCH FRIKTION

## Fyra signaler inåt. | En fråga utåt.

*Bokens fyra indikatorer visar hur det går inne i organisationen. De kan bli bättre utan att kunden märker något. Därför behövs också en fråga utåt.*

:: steps boxed
Tydligt ägarskap | Fråga fem personer vem som äger kundregistreringen. Får ni samma svar?
Förlust vid överlämningar | Hur ofta måste nästa person fråga om något som någon redan visste?
Väntan på beslut | Hur lång tid går från att beslutet behövs till att det är fattat?
Tid till lärande | Hur länge dröjer det innan den som beslutade får veta hur det gick?

:: callout
Vem får det bättre, och hur vet vi det? | Att något är levererat säger att vi blev klara. Först när någon faktiskt får det bättre har vi lyckats. Skriv vad ni tror ska hända innan ni börjar, och fråga sedan dem det gällde.

### Mät utan ett nytt system

Ta de tio senaste ärendena. Skriv när vart och ett kom in, när det var klart och hur länge någon faktiskt arbetade med det. Skillnaden är väntan. Det tar en eftermiddag. Jämför med hur det såg ut hos er förra gången, inte med andra.

@@ 09 | I / VARFÖR ARKITEKTUR | 15

ARKITEKTUR SOM ORGANISATORISK FÖRMÅGA

## Varför EA? | För att odla förutsättningarna.

*Arkitektur är inte en roll utan något organisationen kan tillsammans. EA-funktionen finns för att den förmågan ska växa.*

### Därför behövs funktionen

Bra lösningar växer fram hos teamen, nära arbetet. Men utan gemensam riktning bygger teamen samma sak två gånger och menar olika saker med samma ord. EA-funktionen gör inte arbetet åt dem. Den sköter förutsättningarna, så att teamen kan besluta själva och delarna ändå hänger ihop.

### Ett första steg: tre pelare

Ett sätt att börja är att bygga stödet på tre pelare. Vi kallar det Federated Autonomy Operating Model (FAOM): självständighet genom gemensamma processer, beslut nära kompetensen och information som alla kan se. Det är ett sätt att ordna stödet, inte en modell att köpa.

:: cards
Shared Processes · stammen | Gemensamma processer, kriterier och guardrails som teamen använder själva. Ger samstämmighet.
Federated Approval · grenarna | Besluten fattas nära kompetensen och ansvaret, av den som har mandatet. Ger självständighet.
Central Registry · ljuset | Målarkitektur, principer, viktiga beslut och ägarskap på ett ställe, öppet för alla. Ger insyn.

### Inga nya grindar

Federated Approval betyder inte att granskningen sprids ut på fler grindar. Den som har kompetens och mandat för frågan beslutar, efter råd från dem som berörs. Arkitekturfunktionen godkänner inte allt. Där formell granskning krävs gäller den som förut.

### Uppdraget på en sida

Se svaren som ett exempel att prata om. Det viktiga är att ni svarar på frågorna tillsammans.

:: table
Fråga | Exempel på svar
Varför finns vi? | För att teamen ska kunna fatta bra arkitekturbeslut själva, och för att delarna ska hänga ihop.
Vad gör vi? | Håller ihop riktningen. Sprider mönster som fungerar. Stödjer team i svåra val. Lyfter hinder som inget team rår på ensamt.
Vad gör vi inte? | Godkänner inte varje lösning. Tar inte över teamens beslut.
Vad får vi besluta? | Gemensamma principer och mönster, efter råd från teamen.
Vem ger oss uppdraget? | Verksamhets- och IT-ledningen tillsammans.
Hur vet vi att det fungerar? | Teamen väntar mindre, gör färre fel och löser mer själva.

### De första 90 dagarna

:: steps
Månad 1: lyssna | Besök fem team. Vad väntar de på, och var fastnar besluten? Skriv uppdraget och få ledningens ja.
Månad 2: hjälp till på riktigt | Välj ett flöde som fastnar och led de fyra samtalen i del III.
Månad 3: gör svaren till stöd | Gör det ni lärde er till en mall eller en regel med en ägare. Visa ledningen vad som blev bättre.

När tredje teamet ställer samma fråga är det dags för en mall. Ett bolag med tre team klarar sig kanske med en arkitekt på deltid. Funktionen får aldrig bli en grind som alla måste igenom.

@@ 10 | II / GEMENSAMMA RAMAR OCH STÖD | 20

FEDERATED APPROVAL · BESLUT NÄRA ANSVARET

## Vem äger vad, | och vem får besluta?

*Federated Approval i praktiken: den som äger frågan beslutar, efter råd från dem som berörs. Ledningen bestämmer vem som äger vad. Byt ut rollnamnen mot era egna och skriv dit vilka personer det gäller.*

:: table
Roll | Äger och beslutar om
Verksamhets- och IT-ledning | Riktning, prioriteringar och pengar. Bestämmer vem som äger vad.
Domänteam | Sin tjänst och sin målarkitektur. Beslutar själv om det som bara rör teamet.
Informationsägare | Vad ett begrepp betyder och vem som får använda uppgifterna. Kan lämna vardagsfallen till en kunddataansvarig.
Arkitekturfunktion | Gemensamma principer och mönster, efter råd från teamen. Ger råd i andra frågor, men är ingen grind.
Plattformsteam | Gemensamma tekniska tjänster som teamen använder utan att fråga.
Säkerhet och risk | Krav och obligatoriska kontroller. Här kan ett formellt godkännande behövas.

### Skriv det där alla ser det

Ägarskap och mandat hör hemma i det gemensamma registret, Central Registry. Då behöver ingen fråga runt för att få veta vem som bestämmer, och det syns när någon byter roll.

### Så kan ett mandat se ut

Mandatet gör ägarskapet konkret för vardagsfallen. Affärssystemet varnar för att en ny kund kanske redan finns. Vem avgör?

:: table
Situation | Vem avgör, och hur
Samma organisationsnummer och adress | Kunddataansvarig slår ihop kunderna direkt.
Samma organisationsnummer, olika fakturaadress | Kunddataansvarig, efter att ha frågat sälj. Svar samma dag.
Olika organisationsnummer, liknande namn | Två kunder. Systemet släpper igenom ordern.
Organisationsnummer saknas eller ser fel ut | Informationsägaren, inom en arbetsdag.
Kunden har obetalda fakturor | Ekonomichefen. Det är en kreditfråga, inte en dubblett.

### Tystnad är inte ett ja

Skriv hur länge man väntar och vem man går till sedan. Titta efter en månad: fastnar många i samma rad är det raden som behöver ändras, inte människorna.

@@ 11 | II / GEMENSAMMA RAMAR OCH STÖD | 19

FEDERATED APPROVAL · BESLUT NÄRA ANSVARET

## Anpassa stöd och mandat | efter förmåga och risk.

*Federated Approval betyder inte att alla får besluta allt direkt. Hur stort mandatet är beror på risken och på vad teamet har visat. Titta på ett beslut i taget.*

### Lägre risk: öva eller kör själva

Är teamet nytt på frågan? Ta ett litet steg som går att backa, med någon erfaren intill. Har teamet gjort det förut med gott resultat? Låt det bestämma. Det är vad teamet har visat som räknas, inte titlar.

### Högre risk: granskningen gäller alla

Ett ovant team behöver stöd och ett snävare mandat. Ett erfaret team kan ta fler beslut, men slipper inte en granskning som krävs. Även en duktig kirurg följer checklistan.

:: try risk

@@ 12 | II / GEMENSAMMA RAMAR OCH STÖD | 16

SHARED PROCESSES OCH CENTRAL REGISTRY

## Gör det lätt | att göra rätt.

*Shared Processes gör det lätt att göra rätt utan att fråga. Central Registry gör det synligt vad som gäller. Börja med något som stör ofta.*

:: table
Så är det i dag | Så kan stödet se ut
Varje team kopplar ihop system på sitt sätt | En mall för API:er och ett test som säger till när systemen inte längre förstår varandra.
Säkerhetsfel hittas veckan före lansering | Kontrollen körs vid varje ändring. Svar på några minuter.
Alla lösningar väntar på samma granskning | Teamet avgör normala fall enligt skrivna gränser.
Underlag till revisionen samlas in för hand | Kontrollerna sparar sina resultat själva.

”Vi ska ha god datakvalitet” hjälper ingen. ”Ett företag kan inte sparas utan giltigt organisationsnummer” går att bygga in i formuläret.

### Central Registry: arkitekturen som text

Samla målarkitekturen, principerna och de viktiga besluten på ett ställe, som textfiler med versionshistorik. Då ser alla vad som gäller och varför, och vem som helst kan föreslå en ändring. Det kallas Architecture as Code. Vill du se hur det kan se ut? [Troi Architecture Hub](/tools/architecture-hub/) är en prototyp med ett påhittat försäkringsbolag.

### Låt ramarna kontrollera sig själva

När arkitekturen är text kan en dator kontrollera en del av den. Regeln att webben aldrig får läsa direkt ur ekonomisystemets databas kan bli ett test i stället för en rad i ett dokument. Sådana tester kallas fitness functions, och ramarna guardrails.

:: steps
Skriv regeln och skälet | Vad som gäller, varför, och vem som äger regeln.
Kontrollera vid varje ändring | Svaret ska komma medan det fortfarande är lätt att ändra.
Säg hur felet rättas | ”Webben läser ur ekonomisystemets databas. Använd kund-API:et i stället.”
Varna först, stoppa sedan | Stoppa nya fel när ni vet att regeln träffar rätt. Gör undantag synliga, med ägare och slutdatum.

Ett grönt test visar att en viss sak stämmer, inte att kunden fick det bättre. Svåra avvägningar behöver fortfarande en människa.

@@ 13 | III / FÖRSTÅ TILLSAMMANS OCH FÖRÄNDRA | 22

ORGANIZATIONAL FLOW MAPPING / ARBETSGUIDE

## Förstå tillsammans. | Förändra där det behövs.

*Organizational Flow Mapping är vårt förslag på hur ni tar reda på vad som är i vägen och kommer överens om vad ni gör åt det.*

### Så växer förmågan

Första gången leder arkitekturfunktionen samtalen. Andra gången leder teamet, med en arkitekt intill. Tredje gången klarar teamet det själv, och funktionen kan hjälpa någon annan.

### Skriv uppdraget på fem rader

:: table
Fråga | Exempel
Vem ska få det bättre? | Nya företagskunder som vill handla samma dag.
Vad undersöker vi? | Vägen från registrering till första order.
Vilket beslut ska det leda till? | Vem som avgör om två kunder är samma, och hur.
Vem äger frågan? | Försäljningschefen. Hen kan ge mandat och tid.
Vad får inte bli sämre? | Fakturorna ska fortfarande gå till rätt företag.

### Ta med dem som vet

Säljaren som registrerar kunder, ekonomen som får varningarna, kundservice och utvecklaren som byggde kontrollen. Och någon som kan säga ja. Ta med tre ärenden som gick snabbt och tre som fastnade, så pratar ni om vad som hände den 14 mars och inte om hur det brukar vara.

@@ 14 | III / FÖRSTÅ TILLSAMMANS OCH FÖRÄNDRA | 30

ORGANIZATIONAL FLOW MAPPING / ARBETSGUIDE

## Fyra samtal | som leder till handling.

*Ett samtal i veckan i en månad är ett bra utgångsläge. Får ni bara till ett, välj det tredje.*

:: steps boxed
Vad ska bli bättre? | En timme. Den som äger frågan, några som gör arbetet och någon med arkitekturkompetens. Ni går därifrån med uppdraget på fem rader.
Vad behöver fungera? | Två timmar. Skriv kundens behov överst, ”jag vill beställa i dag”, och fråga vad som måste fungera för att det ska gå. Bygg det som gör er speciella, köp det som är likadant hos alla. Ni går därifrån med två eller tre förslag.
Hur går det till i dag? | En halvdag. Sätt upp vad som hände i ett riktigt ärende, lapp för lapp, och markera väntan. Låt olika berättelser stå kvar sida vid sida, för det är ofta mellan dem problemet sitter. Ni går därifrån med ett eller två hinder.
Vad prövar vi? | Nittio minuter, och den som får besluta är med. Välj en ändring, skriv beslutet och bestäm när ni avbryter. Ni går därifrån med ett namn och en bokad uppföljning.

### Vad arkitekturfunktionen gör

Före samtalen hjälper den ägaren att välja fråga och bjuda in rätt personer. Under samtalen ställer den frågorna som ingen avdelning ställer själv. Efteråt tar den hand om det som rör fler än teamet. Beslutet tar den inte över.

:: try record

@@ 15 | III / FÖRSTÅ TILLSAMMANS OCH FÖRÄNDRA | 31

ORGANIZATIONAL FLOW MAPPING / ARBETSGUIDE

## Från väntande kund | till första order.

*Hela exemplet på en sida. Siffrorna visar hur man kan räkna, inte vad ni kan räkna med.*

### Vad som hände

Kunden registrerade sig måndag 09.10. Affärssystemet hittade ett liknande namn och stoppade kontot utan att säga till någon. Kundservice mejlade ekonomi, ekonomi frågade sälj och på onsdagen öppnades kontot. Någon arbetade med ärendet i tjugo minuter. Resten var väntan.

### Vad de såg i samma rum

Sälj trodde att ekonomi avgjorde om en kund var en dubblett. Ekonomi trodde att sälj gjorde det. Teknik hade själva hittat på hur lika namnen fick vara, eftersom ingen annan ville bestämma. Alla hade gjort sitt jobb. Det som saknades var ett beslut.

### Vad de ändrade

Informationsägaren skrev reglerna på en sida och kunddataansvarig fick avgöra vanliga fall. Systemet jämför nu organisationsnummer i stället för namn. Mandatet på sidan 10 är resultatet. Det tog tre veckor, och inget nytt system köptes.

:: table
Efter 30 dagar | Före → efter
Nya kunder som kan beställa samma dag | 4 av 10 → 8 av 10
Längsta väntan | 2 arbetsdagar → 1 arbetsdag
Fakturor till fel företag | 1 → 1
Mejl mellan sälj och ekonomi per ny kund | 3 → 1

### Vad arkitekturfunktionen tar med sig

Kundservice har samma problem, så reglerna blir en mall som alla kan använda. Funktionen ser också att flera system saknar en ägare för sina uppgifter och tar upp det med ledningen. Nästa team leder samtalen själv.

@@ 16 | III / FÖRSTÅ TILLSAMMANS OCH FÖRÄNDRA | 33

ORGANIZATIONAL FLOW MAPPING / ARBETSGUIDE

## Pröva, följ upp | och vet när det passar.

*Ett beslut är en gissning med ett namn på. Ta reda på om den stämde.*

### Gör försöket litet

En kundgrupp, en månad, en ändring. Bestäm i förväg när ni avbryter, till exempel om två fakturor går fel på en vecka. Titta också efter det som blev sämre: har arbetet försvunnit, eller bara flyttat till någon annan?

### Låt resultatet betyda något

Går det bra får kunddataansvarig avgöra fler fall. Går det dåligt, ta reda på varför. Berätta för andra team vad ni lärde er. Så växer det gemensamma stödet, ur något som har fungerat hos någon.

### När det här arbetssättet inte passar

Vet ni redan vad som är fel och vem som får laga det? Gör det. Vid ett driftstopp gäller rutinerna: laga först och fråga varför sedan. Och finns det ingen ägare med tid och mandat blir resultatet en karta som ingen använder. Lös det först.

:: try test

@@ 17 | REFERENSER

## Perspektivet bakom arbetet

Guiden bygger på TROis text om arkitektur som organisatorisk förmåga och på boken Organizational Flow. Boken beskriver ett sätt att se på organisationer. Guiden visar ett sätt att använda det.

Organizational Flow Mapping är ett förslag på arbetssätt. Resonemanget om risk och förmåga är tänkt som stöd i samtal och är inte vetenskapligt prövat. Wardley Mapping, EventStorming, Team Topologies och Domain-Driven Design har egna upphovspersoner och kan hjälpa er att gå djupare.

:: refs
Organizational Flow | /organizational-flow/
Key concepts | /organizational-flow/concepts/
The Picture I Keep Coming Back To | /organizational-flow/the-picture-i-keep-coming-back-to/
The Conditions Don't Come in the Box | /organizational-flow/the-conditions-dont-come-in-the-box/
Equipping, Not Reviewing | /organizational-flow/equipping-not-reviewing/
Settling the Few Things | /organizational-flow/settling-the-few-things/
Different Capabilities, Different Conditions | /organizational-flow/different-capabilities-different-conditions/
Creating Value | /organizational-flow/creating-value/
Measuring Value | /organizational-flow/measuring-value/
Architecture as Competence | /organizational-flow/insights/architecture-as-competence/

*Företag, händelser och siffror i exemplen är påhittade. Trädmodellen betyder detsamma som i boken.*
