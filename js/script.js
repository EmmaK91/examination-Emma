// Automatisk dagens rätt med .find()
const lunchmeny = [
  { dag: "Måndag", rätt: "Köttbullar med potatismos och gräddsås" },
  { dag: "Tisdag", rätt: "Fiskgratäng med dill och citron" },
  { dag: "Onsdag", rätt: "Helstekt kotlettrad med stekt potatis" },
  { dag: "Torsdag", rätt: "Kycklinggryta med ris" },
  { dag: "Fredag", rätt: "Pasta Alfredo med svamp & spenat" }
];

const veckodagar = ["Söndag", "Måndag", "Tisdag", "Onsdag", "Torsdag", "Fredag", "Lördag"];
const idagIndex = new Date().getDay();
const dagensDag = veckodagar[idagIndex];

const dagensRätt = lunchmeny.find(item => item.dag === dagensDag);
console.log("Dagens rätt enligt .find():", dagensRätt ? dagensRätt.rätt : "Stängt idag");
const lunchText = document.querySelector("#dagensLunchText");

if (lunchText) {
  if (dagensRätt) {
    lunchText.textContent = `Dagens rätt: ${dagensRätt.rätt}`;   //* Template literals
  } else {
    lunchText.textContent = "Vi har stängt idag. Välkommen tillbaka på måndag!";
  }
}

// === Loopa igenom hela menyn med .forEach() och logga till konsolen ===
 
lunchmeny.forEach(({ dag, rätt }) => {  //* Destructuring
  console.log(`Dag: ${dag}, Rätt: ${rätt}`);
});

// Visa/Dölj knapp 
const toggleBtn = document.querySelector("#toggleLunchBtn");
const dagensLunchDiv = document.querySelector("#dagensLunch");

if (toggleBtn && dagensLunchDiv) {
  toggleBtn.addEventListener("click", () => {
    dagensLunchDiv.classList.toggle("hidden");
  });
}

// * Gilla-knapp
const likeBtn = document.querySelector("#likeBtn");
const likeCountSpan = document.querySelector("#likeCount");
let likeCount = 0;

if (likeBtn && likeCountSpan) {
  likeBtn.addEventListener("click", () => {
    likeCount++;
    likeCountSpan.textContent = likeCount;
  });
}

// Kontaktformulär
const kontaktLank = document.querySelector(".kontakt-lank");
const kontaktSektion = document.querySelector("#kontakt");

if (kontaktLank && kontaktSektion) {
  kontaktLank.addEventListener("click", (e) => {
    e.preventDefault();
    kontaktSektion.classList.toggle("hidden");
  });
}

const kontaktForm = document.querySelector("#kontaktForm");
if (kontaktForm) {
  kontaktForm.addEventListener("submit", (e) => {
    e.preventDefault();

 
    const namn = document.querySelector("#namn").value.trim();
    const email = document.querySelector("#email").value.trim();
    const meddelande = document.querySelector("#meddelande").value.trim();

    if (namn && email && meddelande) {
      alert("Tack för ditt meddelande! Vi återkommer så snart vi kan.");
      kontaktForm.reset();
      kontaktSektion.classList.add("hidden");
    } else {
      alert("Vänligen fyll i alla fält.");
    }
  });
}
