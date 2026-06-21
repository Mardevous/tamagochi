

const eggDisplay = document.getElementById('egg-display');
let startX = 0;
let isDragging = false;


function onMouseDown(e) {
  startX = e.clientX;
  isDragging = true;
}
function onTouchStart(e) {
  startX = e.touches[0].clientX;
  isDragging = true;
}
function onMouseUp(e) {
  if(!isDragging) return;
  const diff = e.clientX - startX;
  if(diff > 30) prevBtn.click();
  else if(diff < -30) nextBtn.click();
  isDragging = false;
}
function onTouchEnd(e) {
  if(!isDragging) return;
  const diff = e.changedTouches[0].clientX - startX;
  if(diff > 30) prevBtn.click();
  else if(diff < -30) nextBtn.click();
  isDragging = false;
}
function onMouseLeave() { isDragging = false; }


eggDisplay.addEventListener('mousedown', onMouseDown);
eggDisplay.addEventListener('touchstart', onTouchStart);
eggDisplay.addEventListener('mouseup', onMouseUp);
eggDisplay.addEventListener('touchend', onTouchEnd);
eggDisplay.addEventListener('mouseleave', onMouseLeave);


// Chargement de la partie
function loadGame() {
  const saved = localStorage.getItem("tamagotchi");
  if (saved) {
    const gameState = JSON.parse(saved);
    hunger = gameState.hunger;
    energy = gameState.energy;
    happiness = gameState.happiness;
    eggOpened = gameState.eggOpened || false;
    currentChoice = gameState.currentChoice || 0;
    updatePetDisplay();
   

    if (eggOpened) {
      
      sectionActions.style.display ='block'; 
      startButton.innerHTML = "Continuer ton aventure";
      open.style.display = 'none';
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
      egg.style.opacity = '0';
      pet.style.opacity = '1';
      pet.style.animation = "bounce 2s infinite";

  eggDisplay.removeEventListener('mousedown', onMouseDown);
  eggDisplay.removeEventListener('touchstart', onTouchStart);
  eggDisplay.removeEventListener('mouseup', onMouseUp);
  eggDisplay.removeEventListener('touchend', onTouchEnd);
  eggDisplay.removeEventListener('mouseleave', onMouseLeave);

     
      const TICK_MS = 3000;
      clearInterval(gameInterval);
      gameInterval = setInterval(() => {
        hunger = clamp(hunger + 1);
        energy = clamp(energy - 1);
        happiness = clamp(happiness - 1);

        checkDeath();
        updateUI();
      }, TICK_MS);
    }

    updateUI();
    console.log(" Partie chargée !");
  } else {
    console.log("Nouvelle partie !");
    eggAnimation();

    
  }
}


window.addEventListener("load", () => {
  loadGame();
});


function start() {
  const startSound = document.getElementById('sound-start');
  startSound.play();
}
function eggCrack() {
  const eggSound = document.getElementById('sound-egg');
  eggSound.play();
}

let hunger = 2;      
let energy = 70;      
let happiness = 100;  
let toggle = true;
let gameInterval; 
let eggOpened = false;



const modal = document.getElementById('start-modal');
const startButton = document.getElementById('btn-start');
const hungerBar = document.querySelector('#hunger-bar .progress');
const energyBar = document.querySelector('#energy-bar .progress');
const happinessBar = document.querySelector('#happiness-bar .progress');
const sectionActions = document.getElementById('actions');
const open = document.getElementById('btn-open');
const btnReset = document.getElementById('btn-reset');
const prevBtn = document.getElementById("prev-egg");
const nextBtn = document.getElementById("next-egg");

const btnFeed  = document.getElementById('btn-feed');
const btnPlay  = document.getElementById('btn-play');
const btnSleep = document.getElementById('btn-sleep');
const egg = document.getElementById('egg');
const pet = document.getElementById('pet');
const btnSound = document.getElementById('sound-btn');
const soundOver = document.getElementById('sound-over');
const allButtons = document.querySelectorAll("button");
const soundFeed = document.getElementById("sound-feed");
const btnSave = document.getElementById("btn-save");
const soundSave = document.getElementById("sound-save");
const soundCute = document.getElementById("sound-cute");



const popup = document.getElementById("popup-feed");
const closePopup = document.getElementById ("close-popup");





const clamp = (n) => Math.max(0, Math.min(100, n));



const gameMenu = document.getElementById("game-menu");
const closeMenu = document.getElementById("close-menu");
const btnGameAttrape = document.getElementById("btn-game-attrape");

const miniGame = document.getElementById("mini-game");
const closeGame = document.getElementById("close-game");
const miniPet = document.getElementById("mini-pet");
const scoreDisplay = document.getElementById("score");

let score = 0;

btnPlay.addEventListener("click", () => {
  if (!eggOpened) return;
  gameMenu.style.display = "flex";
  if(checkDeath()){ 
    gameMenu.style.display = "none";
  };
});


closeMenu.addEventListener("click", () => {
  gameMenu.style.display = "none";
});


btnGameAttrape.addEventListener("click", () => {
  gameMenu.style.display = "none"; 
  lancerJeuAttrape(); 
});

function lancerJeuAttrape() {
  score = 0;
  scoreDisplay.textContent = "Score : 0";
  miniGame.style.display = "flex";
  miniPet.src = choices[currentChoice].pet; 

  gameInterval = setInterval(() => {
    const x = Math.random() * 270; 
    const y = Math.random() * 130; 
    miniPet.style.left = x + "px";
    miniPet.style.top = y + "px";
  }, 800);
}


miniPet.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = "Score : " + score;
});

closeGame.addEventListener("click", () => {
  miniGame.style.display = "none";
  clearInterval(gameInterval);

  happiness = clamp(happiness + score);
  energy = clamp(energy - score / 2);
  hunger = clamp(hunger + score / 3);
  updateUI();
});


const miniGamePFC = document.getElementById("mini-game-pfc");
const closeGamePFC = document.getElementById("close-game-pfc");
const pfcButtons = document.querySelectorAll(".pfc-choice");
const pfcResult = document.getElementById("pfc-result");

const btnGamePFC = document.createElement("button");
btnGamePFC.textContent = "✊📄✂️ Pierre-Feuille-Ciseaux";
btnGamePFC.id = "btn-game-pfc";
document.querySelector("#game-menu .popup-content").insertBefore(btnGamePFC, document.getElementById("close-menu"));

btnGamePFC.addEventListener("click", () => {
  gameMenu.style.display = "none";
  miniGamePFC.style.display = "flex";
  pfcResult.textContent = "Résultat : -";
});

pfcButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const choixJoueur = btn.dataset.choice;
    const choixOrdi = ["pierre", "feuille", "ciseaux"][Math.floor(Math.random() * 3)];

    let resultat;
    if (choixJoueur === choixOrdi) {
      resultat = "Égalité !";
    } else if (
      (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
      (choixJoueur === "feuille" && choixOrdi === "pierre") ||
      (choixJoueur === "ciseaux" && choixOrdi === "feuille")
    ) {
      resultat = "Tu gagnes 🎉";
      happiness = clamp(happiness + 10);
    } else {
      resultat = "Tu perds 😢";
      happiness = clamp(happiness - 5);
    }

    pfcResult.textContent = `Résultat : ${resultat} (Toi : ${choixJoueur}, Ordi : ${choixOrdi})`;

    // Mise à jour des barres
    updateUI();
  });
});

closeGamePFC.addEventListener("click", () => {
  miniGamePFC.style.display = "none";
});



const choices = [{egg: "assets/egg1.png", pet: "assets/pet1.png"}, 
                  {egg: "assets/egg2.png", pet: "assets/pet2.png"},
                  {egg: "assets/egg3.png", pet: "assets/pet3.png"},
                  {egg: "assets/egg4.png", pet: "assets/pet4.png"},
                  {egg: "assets/egg5.png", pet: "assets/pet5.png"}];
let currentChoice = 0;

function updatePetDisplay() {
  const egg = document.getElementById("egg");
  const pet = document.getElementById("pet");
  egg.src = choices[currentChoice].egg;
  pet.src = choices[currentChoice].pet;
}
prevBtn.addEventListener("click", () => {
  currentChoice = (currentChoice - 1 + choices.length) % choices.length;
  updatePetDisplay();
});
nextBtn.addEventListener("click", () => {
  currentChoice = (currentChoice + 1) % choices.length;
  updatePetDisplay();
});
updatePetDisplay();


startButton.addEventListener('click', () => {
  modal.style.display = 'none';
  start();
 
});

pet.addEventListener("click", () => {
  if (!eggOpened) return;
  soundCute.currentTime = 0;
  soundCute.play();
  pet.src = "assets/pet" + (currentChoice + 1) + "-2.png";
  energy = clamp(energy - 5);
  happiness = clamp(happiness + 3);
  updateUI();
  
  setTimeout(() => {
    pet.src = choices[currentChoice].pet;
  }, 1000);
})

function playBtnSound() {
  btnSound.currentTime = 0; // Repart du début
  btnSound.play();
}

allButtons.forEach(btn => {
  btn.addEventListener("click", playBtnSound);
});

function eggAnimation() {
  setInterval(() => {
    if (toggle) {
      egg.style.animation = "bounce 2s infinite";
    } else {
      egg.style.animation = "shake 0.5s infinite alternate";
    }
  }, 1500);
  toggle = !toggle;
}
let eggAnimInterval = setInterval(eggAnimation, 1500);
eggAnimation();


btnSave.addEventListener("click", () => {
  saveGame();
  soundSave.currentTime = 0;
  soundSave.play();
});

// Quand on clique sur "Nourrir" → ouvre le menu des nourritures
btnFeed.addEventListener("click", () => {
  const screen = document.getElementById("screen");
  if(checkDeath()) return;
  screen.style.position= "initial";
  popupFoodsList.style.display = "flex";
});




closePopup.addEventListener("click", () => {
    popup.style.display = "none";
});

function resetGame() {
  localStorage.removeItem("tamagotchi");
  hunger = 2;
  energy = 70;
  happiness = 100;
  updateUI();
  console.log("🗑️ Sauvegarde effacée !");
   
   eggDisplay.addEventListener('mousedown', onMouseDown);
  eggDisplay.addEventListener('touchstart', onTouchStart);
  eggDisplay.addEventListener('mouseup', onMouseUp);
  eggDisplay.addEventListener('touchend', onTouchEnd);
  eggDisplay.addEventListener('mouseleave', onMouseLeave);
  if (!eggOpened){ 
    clearInterval(gameInterval);
  }

}


btnReset.addEventListener("click", () => {

  eatingOverlay.style.animation = "none";

    resetGame();

  hunger = 2;
  energy = 70;
  happiness = 100;
  eggOpened = false;
  saveGame();


  btnFeed.disabled = false;
  btnPlay.disabled = false;
  btnSleep.disabled = false;

  btnFeed.style.filter = "none";
  btnPlay.style.filter = "none";
  btnSleep.style.filter = "none";
  prevBtn.style.display = "inline-block";
  nextBtn.style.display = "inline-block";

  document.querySelector(".alert").style.display = "none";
  btnReset.style.display = "none";
  pet.style.filter = "none";

  egg.style.opacity = "1";
  pet.style.opacity = "0";
open.style.display = "inline-block";

  sectionActions.style.display = "none";


  clearInterval(gameInterval);
  gameInterval = null;
  updateUI();
});


function checkDeath() {
  if (hunger >= 100 || energy <= 0 || happiness <= 0) {
    const deathAlert = document.querySelector('.alert');
    deathAlert.style.display = 'flex';
    soundOver.currentTime = 0;
    soundOver.play();

    btnFeed.disabled = true;
    btnPlay.disabled = true;
    btnSleep.disabled = true;
    pet.style.filter = 'grayscale(100%)';

    btnFeed.style.filter = 'grayscale(100%)';
    btnPlay.style.filter = 'grayscale(100%)';
    btnSleep.style.filter = 'grayscale(100%)';

    btnReset.style.display = 'block';

    clearInterval(gameInterval);
    return true;
  }
  return false;
}


sectionActions.style.display = 'none';

open.addEventListener('click', () => {
eggCrack();
eggOpened = true;
prevBtn.style.display = "none";
nextBtn.style.display = "none";
sectionActions.style.display ='block'; 
open.style.display = 'none';
clearInterval(eggAnimation);
egg.style.opacity = '0';
pet.style.opacity = '1';
pet.style.animation = "bounce 2s infinite";


  eggDisplay.removeEventListener('mousedown', onMouseDown);
  eggDisplay.removeEventListener('touchstart', onTouchStart);
  eggDisplay.removeEventListener('mouseup', onMouseUp);
  eggDisplay.removeEventListener('touchend', onTouchEnd);
  eggDisplay.removeEventListener('mouseleave', onMouseLeave);


 const TICK_MS = 3000; 

  clearInterval(gameInterval);
  gameInterval = setInterval(() => {
    hunger = clamp(hunger + 1);
    energy = clamp(energy - 1);
    happiness = clamp(happiness - 1);

    checkDeath();
    updateUI();
  }, TICK_MS);
});

function getColorClass(value) {
  if (value > 50) return 'green';
  if (value > 20) return 'orange';
  return 'red';
}


function updateUI() {
  
  hungerBar.style.width = hunger + '%';

  hungerBar.className = `progress ${getColorClass(100 - hunger)}`; 
  

  energyBar.style.width = energy + '%';

  energyBar.className = `progress ${getColorClass(energy)}`;

  happinessBar.style.width = happiness + '%';

  happinessBar.className = `progress ${getColorClass(happiness)}`;

  


  if (hunger > 80 || energy < 20 || happiness < 20) {
    pet.style.filter = 'grayscale(60%)';
  } else {
    pet.style.filter = 'none';
  }

  
}

const sleepingOverlay = document.getElementById("sleeping-overlay");
let canSleep = true;

btnSleep.addEventListener('click', () => {

  if (!canSleep) return;

  if(checkDeath()) return;
  canSleep = false;
  btnFeed.disabled = true;
  btnFeed.style.filter = "grayscale(100%)";
  btnPlay.disabled = true;
  btnPlay.style.filter = "grayscale(100%)";
  btnSleep.disabled = true;
  btnSleep.style.filter = "grayscale(100%)";
  sleepingOverlay.style.animation = "fadeInOverlay 1.5s infinite";


  setTimeout(() => {
    canSleep = true;
    btnSleep.disabled = false;
    btnSleep.style.filter = "none";
    btnFeed.disabled = false;
    btnFeed.style.filter = "none";
    btnPlay.disabled = false;
    btnPlay.style.filter = "none";
    sleepingOverlay.style.animation = 'none';
  }, 9000);

  energy = clamp(energy + 10);
  happiness = clamp(happiness - 6);
  hunger = clamp(hunger + 8);
  updateUI();
});


updateUI();


function saveGame() {
  const gameState = {
    hunger,
    energy,
    happiness,
    eggOpened,
    currentChoice, 

    timestamp: Date.now()
  };
  localStorage.setItem('tamagotchi', JSON.stringify(gameState));
  console.log('Jeu sauvegardé !');
}

setInterval(saveGame, 20000); 




("close-popup");
const popupFoodsList = document.getElementById("popup-foodsList");
const btnApple = document.getElementById("choose-bread");
const btnBanana = document.getElementById("choose-cake");
const btnCookie = document.getElementById("choose-carotte");
const btnCabage = document.getElementById("choose-cabage");

// Tableau des nourritures
const foods = {
  bread:  { hunger: -12, happiness: +3, energy: 0, message: "Ton Tamagotchi mange du pain 🍞 !" },
  cake: { hunger: -8, happiness: +2, energy: +10, message: "Ton Tamagotchi dévore un gâteau 🍰 !" },
  carrot: { hunger: -20, happiness: +12, energy: -5, message: "Ton Tamagotchi grignote une carotte 🥕 !" },
  cabage: { hunger: -15, happiness: +5, energy: -10, message: "Ton Tamagotchi grignote un chou 🥬 !" }
};



// ---------------------- Popups Nourriture -----------------------


// Quand on clique sur "Nourrir" → ouvre le menu des nourritures
btnFeed.addEventListener("click", () => {
  popupFoodsList.style.display = "flex";
});

const btnCloseFoods = document.getElementById("close-foods");

btnCloseFoods.addEventListener("click", () => {
  popupFoodsList.style.display = "none";
});

const eatingOverlay = document.getElementById("eating-overlay");

function feedPet(food) {
  if (!canFeed) return;
  if(checkDeath()) return;
  
  canFeed = false;

  popupFoodsList.style.display = "none";
  const screen = document.getElementById("screen");
  screen.style.position= "relative";
  popup.querySelector('p').textContent = food.message;
  popup.style.display = "flex";
  btnPlay.disabled = true;
  btnPlay.style.filter = "grayscale(100%)";
  btnSleep.disabled = true;
  btnSleep.style.filter = "grayscale(100%)";
  

  soundFeed.currentTime = 0;
  soundFeed.play();
  eatingOverlay.style.animation = "fadeInOverlay 1.5s infinite";
  btnFeed.disabled = true;
  btnFeed.style.filter = "grayscale(100%)";
  setTimeout(() => {
    btnFeed.disabled = false;
    btnFeed.style.filter = "none";
    btnPlay.disabled = false;
    btnPlay.style.filter = "none";
    btnSleep.disabled = false;
    btnSleep.style.filter = "none";

  }, FEED_COOLDOWN_MS);


  hunger = clamp(hunger + food.hunger);
  happiness = clamp(happiness + food.happiness);
  energy = clamp(energy + food.energy);
  updateUI();

  pet.classList.add("pet-eating");
  document.getElementById("eating-overlay").style.display = "block";

  setTimeout(() => {
    canFeed = true;
    pet.classList.remove("pet-eating");
    document.getElementById("eating-overlay").style.display = "none";
  }, FEED_COOLDOWN_MS);
}

 
btnApple.addEventListener("click", () => feedPet(foods.bread));
btnBanana.addEventListener("click", () => feedPet(foods.cake));
btnCookie.addEventListener("click", () => feedPet(foods.carrot));
btnCabage.addEventListener("click", () => feedPet(foods.cabage));

// Quand on ferme la popup "il mange"
closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});


// Durée de cooldown après chaque nourriture (en ms)
const FEED_COOLDOWN_MS = 8000; 
let canFeed = true;


const buttonFeed = {
  cake: 10,
  carrot: 15,
  bread: 20,
  cabage: 25,
};


let levelTamagotchi = 0;

function increaseLevel(item) {
  if (buttonFeed[item]) {
    levelTamagotchi += buttonFeed[item];
    console.log(`+${buttonFeed[item]} points ! Score actuel : ${levelTamagotchi}`);
    console.log("Niveau actuel :", getLevel(levelTamagotchi));
  } else {
    console.log("Cet objet n'existe pas !");
  }
}

function getLevel(score) {
  if (score < 500) return 1;
  if (score < 1200) return 2;
  if (score < 2500) return 3;
  return 4;
}

//**************************************jeu de ball************************************//
const btnGaleBall = document.getElementById("btn-game-ball");
btnGaleBall.addEventListener("click", () => {
  gameMenu.style.display = "none"; 
  lancerJeuBall(); 
});


/* ======================
       VARIABLES GLOBALES
    ====================== */
    const miniGame2 = document.getElementById("mini-game2");
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    const alertMsg = document.getElementById('alert-message');
    const sfxPlay = document.getElementById('sound-play');
    const sfxGagner = document.getElementById('score-gagner');
    const sfxOver = document.getElementById('lives-over');
    const prevGame2 = document.getElementById('prev-game2');
    const nextGame2 = document.getElementById('next-game2');
    const closeGameBall = document.getElementById("close-game-ball");

    let petImage = null;
    let lives = 3;
    // États du jeu
    let gameStarted = false;
    let gameOver = false;
    let animationId = null;
    let soundOn = true; // État du son : activé par défaut

    // Objet du personnage
    const petgame2 = {
      x: canvas.width / 2 - 25,
      y: canvas.height - 60,
      width: 50,
      height: 70,
      speed: 5,
      moveLeft: false,
      moveRight: false
    };

    // Objet de la balle
    const ball = {
      x: Math.random() * canvas.width,
      y: 50,
      radius: 15,
      speedY: 3,
      acceleration: 0.002
    };

    



// --- Bouton "Quitter" : ferme proprement le mini-jeu de balle ---
closeGameBall.addEventListener("click", () => {
  // Arrêter l'animation en cours (requestAnimationFrame)
  if (animationId) cancelAnimationFrame(animationId);

  // Couper la musique/sons de fond
  try { sfxPlay.pause(); sfxPlay.currentTime = 0; } catch(e){}

  // Cacher la fenêtre du mini-jeu
  miniGame2.style.display = "none";

  // Appliquer les effets de fin de partie selon le score réalisé
  happiness = clamp(happiness + score);     // un peu plus heureux
  energy    = clamp(energy - score / 2);    // un peu fatigué
  hunger    = clamp(hunger + score / 3);    // un peu plus faim
  updateUI();

  // Marquer la partie comme arrêtée (utile si vous testez gameStarted ailleurs)
  gameStarted = false;
});


// --- Lancer / Relancer le mini-jeu de balle à chaque clic ---
function lancerJeuBall(){
  // Afficher la fenêtre du mini-jeu
  miniGame2.style.display = "flex";
  alertMsg.textContent = "";

  // Si une partie tournait encore, on la coupe proprement
  if (animationId) cancelAnimationFrame(animationId);
  try { sfxPlay.pause(); sfxPlay.currentTime = 0; } catch(e){}

  // Réinitialiser l'état de la partie (ainsi on peut relancer à chaque fois)
  gameOver    = false;
  gameStarted = false;   // important : pas de "return" prématuré
  score = 0;             // si "score" est partagé avec d'autres jeux, créez un score dédié (ex: ballScore)
  lives = 3;

  // Position de départ du personnage + stops des mouvements
  petgame2.x = canvas.width / 2 - 25;
  petgame2.y = canvas.height - 70;
  petgame2.moveLeft  = false;
  petgame2.moveRight = false;

  // Réinitialiser la balle (implémentée ailleurs dans votre code)
  resetBall();

  // (Re)charger l’image du pet selon le choix actuel
  petImage = new Image();
  petImage.src = choices[currentChoice]?.pet || "assets/pet1.png";

  // Démarrer la boucle une fois l’image prête
  const startLoop = () => {
    gameStarted = true;
    if (soundOn) {
      try { sfxPlay.play(); } catch(e){}
    }
    animationId = requestAnimationFrame(gameLoop);
  };

  if (petImage.complete) startLoop();
  else petImage.onload = startLoop;
}

    /* ======================
       GESTION DES TOUCHES
    ====================== */
    document.addEventListener("keydown", (e) => {
      if (!gameStarted || gameOver) return;
      if (e.key === "ArrowLeft")  petgame2.moveLeft = true;
      if (e.key === "ArrowRight") petgame2.moveRight = true;
    });
    document.addEventListener("keyup", (e) => {
      if (e.key === "ArrowLeft")  petgame2.moveLeft = false;
      if (e.key === "ArrowRight") petgame2.moveRight = false;
    });

    // Appuyer sur ◀ pour commencer à se déplacer vers la gauche
    prevGame2.addEventListener("mousedown", () => {
      if (!gameStarted || gameOver) return;
      petgame2.moveLeft = true;
    });
    prevGame2.addEventListener("mouseup", () => {
      petgame2.moveLeft = false;
    });
    prevGame2.addEventListener("mouseleave", () => {
      petgame2.moveLeft = false;
    });

    // Appuyer sur ▶ pour commencer à se déplacer vers la droite
    nextGame2.addEventListener("mousedown", () => {
      if (!gameStarted || gameOver) return;
      petgame2.moveRight = true;
    });
    nextGame2.addEventListener("mouseup", () => {
      petgame2.moveRight = false;
    });
    nextGame2.addEventListener("mouseleave", () => {
      petgame2.moveRight = false;
    });

    /* ======================
       SUPPORT MOBILE (TOUCH)
    ====================== */
    // Supporter les interactions tactiles sur mobile
    prevGame2.addEventListener("touchstart", (e) => {
      e.preventDefault();
      if (!gameStarted || gameOver) return;
      petgame2.moveLeft = true;
    });
    prevGame2.addEventListener("touchend", () => {
      petgame2.moveLeft = false;
    });

    nextGame2.addEventListener("touchstart", (e) => {
      e.preventDefault();
      if (!gameStarted || gameOver) return;
      petgame2.moveRight = true;
    });
    nextGame2.addEventListener("touchend", () => {
      petgame2.moveRight = false;
    });

    /* ======================
       FONCTIONS DE DESSIN
    ====================== */
    function drawPet() {
      ctx.drawImage(petImage, petgame2.x, petgame2.y, petgame2.width, petgame2.height);
    }

    function drawBall() {
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fillStyle = "#ff6b6b";
      ctx.fill();
      ctx.closePath();
    }

    function drawInfo() {
      ctx.font = "16px Arial";
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("Score : " + score, 8, 20);
      ctx.fillText("Vies : " + lives, canvas.width - 90, 20);
      ctx.fillText(soundOn ? "🔊" : "🔇", canvas.width - 30, 20);
    }

    /* ======================
       SURVOL ET CLIC SUR L'ICÔNE DU SON
    ====================== */
    // Changer le curseur en fonction de la position de la souris
    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const iconX = canvas.width - 40;
      const iconY = 5;
      const iconSize = 25;

      // Si la souris est sur l'icône → curseur en forme de main
      if (x >= iconX && x <= iconX + iconSize && y >= iconY && y <= iconY + iconSize) {
        canvas.style.cursor = "pointer";
      } else {
        canvas.style.cursor = "default";
      }
    });

    // Cliquer sur l'icône pour activer/désactiver le son
    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const iconX = canvas.width - 40;
      const iconY = 5;
      const iconSize = 25;

      if (x >= iconX && x <= iconX + iconSize && y >= iconY && y <= iconY + iconSize) {
        toggleSound();
      }
    });

    /* ======================
       MISE À JOUR DU JEU
    ====================== */
    function movePet() {
      if (petgame2.moveLeft && petgame2.x > 0) petgame2.x -= petgame2.speed;
      if (petgame2.moveRight && petgame2.x + petgame2.width < canvas.width) petgame2.x += petgame2.speed;
    }

    function moveBall() {
      ball.y += ball.speedY;
      ball.speedY += ball.acceleration;

      // Détection de collision avec le personnage
      if (ball.y + ball.radius >= petgame2.y && ball.x >= petgame2.x && ball.x <= petgame2.x + petgame2.width) {
        score++;
        resetBall();
        // Lecture du SFX "gain de score" : remettre au début puis jouer
        if (soundOn) {
          try {
            sfxGagner.currentTime = 0;  // ← Clé : revenir à 0 seconde
            sfxGagner.play();
          } catch(e){}
        }
      }

      // Si la balle tombe en bas → perte de vie
      if (ball.y > canvas.height) {
        lives--;
        if (lives === 0) {
          // sfxPlay.pause();
          // sfxPlay.currentTime = 0;

          sfxOver.play();
          gameOver = true;
          alertMsg.textContent = "Game over ! Votre score est : " + score;
          cancelAnimationFrame(animationId);
        } else {
          resetBall();
        }
      }
    }

    function resetBall() {
      ball.x = Math.random() * canvas.width;
      ball.y = 0;
      ball.speedY = 3;
    }

    

    /* ======================
       CONTRÔLE DU SON
    ====================== */
    function toggleSound() {
      soundOn = !soundOn;
      sfxPlay.muted = !soundOn; // Active ou désactive le son
      sfxOver.muted = !soundOn;
      sfxGagner.muted = !soundOn;
    }


    window.toggleSound = toggleSound;

/* ======================
    BOUCLE PRINCIPALE
====================== */
function gameLoop() {
  if (!gameStarted || gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPet();
  drawBall();
  drawInfo();
  movePet();
  moveBall();

  animationId = requestAnimationFrame(gameLoop);
}