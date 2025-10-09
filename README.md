# examination-Emma

Projektbeskrivning
Min webbplats är en hemsida för en fiktiv lunchrestaurang. Hämtade inspiration ifrån en annan restaurang för att bygga min hemsida. 
HTML:
Webbplatsen använder semantiska HTML-element för struktur och tillgänglighet, t.ex. <header>, <nav>, <main>, <section>, <footer>, alt-texter på bilder.
CSS:
Layouten är skapad med en kombination av CSS Grid och Flexbox. Webbplatsen är responsiv och fungerar bra på mobil, surfplatta och desktop med hjälp av media queries.
JavaScript (ES6):
Funktionalitet har byggts med JavaScript-metoder, såsom:
const, let, Arrow functions (=>), DOM-metoder: querySelector, addEventListener, classList, textContent,  (HOF): .find(), .forEach() och if/else
________________________________________
Interaktiva funktioner
Webbplatsen innehåller flera interaktiva funktioner med hjälp av JavaScript:
Visa/Dölj Dagens Lunch
En knapp som låter användaren visa eller dölja dagens rätt. Detta görs genom att toggla en hidden-klass med JavaScript.
Automatisk visning av Dagens Rätt
En funktion som med hjälp av .find() automatiskt visar dagens rätt baserat på veckodagen. Om det är helg visas ett meddelande om att restaurangen är stängd.
Gilla-knapp (❤️)
En enkel räknare som ökar varje gång användaren klickar på knappen – visar hur många som "gillat" dagens rätt.
Kontaktformulär
Formuläret valideras med JavaScript innan det skickas. Fälten måste fyllas i – annars visas en varning.
En länk i texten "Kontakta oss" visar formuläret genom att toggla synlighet med 



JavaScript HOF-funktioner i användning
find() används för att hitta rätt rätt beroende på dag. forEach() har jah använt för att skriva ut alla rätter i konsolen. 
________________________________________
Projektet består av två HTML-sidor: index.html (startsida) och meny.html (lunchmeny).
Varje sida har en egen CSS-fil: style-index.css och style-meny.css, vilket följer uppgiften att separera design per sida.
Bilder används för att förstärka upplevelsen och ge en visuell känsla av menyer och miljö.
Utmaningar & lösningar
Under arbetets gång stötte jag på flera utmaningar, det allra första problemet var att kunna komma på vad för hemsida jag ville göra. Det tog mig hela måndagen innan jag kunde bestämma mig.  När jag väl bestämt mig så var det svårt att bestämma mig för design så jag fick googla lite för inspiration. Det var också svårt att komma på vad jag kunde använda HOF till. 
Responsiv design
Det var en utmaning att få layouten att se bra ut på både mobil, surfplatta och dator. Jag löste detta genom att använda både CSS Grid och Flexbox, samt lägga till mediaqueries för olika skärmstorlekar. Jag testade designen i devtools för att se hur allt såg ut och till slut lyckades jag få till det helt okej.
JavaScript och DOM-manipulation
Att få olika element att visa/döljas på rätt sätt med JavaScript krävde en del testande. Jag övade på att använda querySelector, classList.toggle() och addEventListener.
Visa dagens rätt automatiskt
Det var först lite klurigt att ta reda på hur man kunde visa en maträtt baserat på veckodagen. Jag lärde mig att använda .find() på en array med dagens namn och tillhörande rätt. Jag använde också Date().getDay() för att få rätt veckodag.
Formulärvalidering
Det var krångligt för mig att komma på hur man kunde kontrollera så att användaren fyllt i allt i formuläret innan det "skickas". Jag använde if-satser och trim() för att kolla att inget fält var tomt innan meddelandet skickades. Det var även svårt att få till själva formuläret så det skulle se snyggt ut.

Det har blivit många timmar youtube och googlande för att få allt att fungera. Kanske inte snyggaste designen man kan tänka sig men jag fokuserade mer på funktion, responsivitet och tillgänglighet. 
