//HORLOGE--------------------------

const clockDisplay = document.getElementById("heure-display");
function showtime(){
    const time = new Date().toLocaleTimeString();
    clockDisplay.textContent = time;
};

setInterval(showtime, 1000);


//TACHES DU JOUR--------------------------

const tacheDisplay = document.getElementById("tache-display");
const tacheInput = document.getElementById("tache-input");
const addBtn = document.getElementById("sauvegarder-btn");
const nouvTache = localStorage.getItem("tache");

if (localStorage.length > 0) { 
    tacheDisplay.textContent = nouvTache;
    }else {
        tacheDisplay.textContent = "Aucune tâche enregistrée";
};


addBtn.addEventListener("click", () => {
    tache = tacheInput.value;
    localStorage.setItem("tache", tache);
    tacheDisplay.textContent = tache;
});

//METEO DU JOUR--------------------------

const meteoDisplay = document.getElementById("meteo-display");

const getMeteo = async () => {
    return await fetch("https://prevision-meteo.ch/services/json/toulouse")
    .then(response => {
        return response.json();
    });
};

getMeteo().then(response => {
    meteoDisplay.innerText = 
    `Température actuelle : ${response.current_condition.tmp}°c
    Vitesse du vent : ${response.current_condition.wnd_spd}km/h
    Conditions actuelles : ${response.current_condition.condition}`
});