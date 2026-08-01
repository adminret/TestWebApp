// app.js — Ελληνική λογική παιχνιδιού Imposter
// Φορτώνει words.json, επιλέγει τυχαία λέξη και έναν απατεώνα (imposter).
// Σκοπός: pass-and-play — δείχνεις σε κάθε παίκτη τη σελίδα και πατάει "Δείξε ρόλο".

let words = ["μήλο","πατάτα","λεμόνι","ποδήλατο","σχολείο","βιβλίο","σκύλος","γάτα","πιάνο","πλοίο"];
let chosenWord = "";
let imposterIndex = -1;
let playersCount = 5;
let currentIndex = 0;
let revealed = false;

const playersCountInput = document.getElementById("playersCount");
const startBtn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");
const playerTitle = document.getElementById("playerTitle");
const roleText = document.getElementById("roleText");
const wordText = document.getElementById("wordText");
const revealBtn = document.getElementById("revealBtn");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");
const resultText = document.getElementById("resultText");
const revealAllBtn = document.getElementById("revealAllBtn");
const restartBtn = document.getElementById("restartBtn");

// Φορτώνουμε τη λίστα λέξεων από words.json (αν τρέχει από http server)
fetch("words.json").then(r=>{
  if(!r.ok) throw new Error("words.json not found");
  return r.json();
}).then(js=>{
  if(Array.isArray(js) && js.length>0) words = js;
}).catch(_=>{
  // fallback: χρησιμοποιούμε την ενσωματωμένη λίστα
});

function randInt(n){ return Math.floor(Math.random()*n); }

startBtn.addEventListener("click", ()=>{
  playersCount = parseInt(playersCountInput.value) || 5;
  if(playersCount < 3) { alert("Χρειάζονται τουλάχιστον 3 παίκτες"); return; }
  if(playersCount > 30) { alert("Πολύ μεγάλος αριθμός παικτών"); return; }
  // Επιλογή λέξης και impostor
  chosenWord = words[randInt(words.length)];
  imposterIndex = randInt(playersCount);
  currentIndex = 0;
  revealed = false;

  // Εμφάνιση UI παιχνιδιού
  gameArea.classList.remove("hidden");
  result.classList.add("hidden");
  document.getElementById("playerCard").classList.remove("hidden");
  updatePlayerCard();
});

function updatePlayerCard(){
  playerTitle.textContent = `Παίκτης ${currentIndex+1} / ${playersCount}`;
  roleText.textContent = "Πάτησε το κουμπί για να δεις τον ρόλο σου.";
  wordText.textContent = "";
  revealBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");
  revealed = false;
}

revealBtn.addEventListener("click", ()=>{
  if(revealed) return;
  revealed = true;
  if(currentIndex === imposterIndex){
    roleText.textContent = "Είσαι Απατεώνας (Imposter). Δεν βλέπεις τη λέξη — προσπάθησε να μαντέψεις!";
    wordText.textContent = "------";
  } else {
    roleText.textContent = "Είσαι Συνεργάτης.";
    wordText.textContent = chosenWord;
  }
  revealBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");
});

nextBtn.addEventListener("click", ()=>{
  currentIndex++;
  if(currentIndex >= playersCount){
    // τέλος γύρων
    document.getElementById("playerCard").classList.add("hidden");
    result.classList.remove("hidden");
    resultText.textContent = `Παίκτης-Απατεώνας: Παίκτης ${imposterIndex+1}. (Η λέξη: "${chosenWord}")`;
  } else {
    updatePlayerCard();
  }
});

revealAllBtn.addEventListener("click", ()=>{
  alert(`Αποκάλυψη — Απατεώνας: Παίκτης ${imposterIndex+1}\nΛέξη: ${chosenWord}`);
});

restartBtn.addEventListener("click", ()=>{
  // Επαναφορά UI στην αρχή
  gameArea.classList.add("hidden");
  document.getElementById("playerCard").classList.remove("hidden");
  result.classList.add("hidden");
});
