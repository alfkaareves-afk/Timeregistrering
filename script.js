// Variabler for å lagre tidsstempler
let startTime = null;
let endTime = null;

// Henter elementene fra HTML
const currentTimeDisplay = document.getElementById('current-time');
const startTimeDisplay = document.getElementById('start-time');
const endTimeDisplay = document.getElementById('end-time');
const totalTimeDisplay = document.getElementById('total-time');
const startButton = document.getElementById('start-btn');
const stopButton = document.getElementById('stop-btn');

/**
 * Funksjon for å formatere en dato (Date-objekt) til HH:MM:SS format
 * @param {Date} date - Datoobjektet som skal formateres
 * @returns {string} Den formaterte klokkeslett-strengen
 */
function formatTime(date) {
    // Sørger for at tidskomponentene har to sifre (f.eks. 09 i stedet for 9)
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
}

/**
 * Oppdaterer visningen av gjeldende klokkeslett hvert sekund.
 */
function updateCurrentTime() {
    const now = new Date();
    currentTimeDisplay.textContent = 'Gjeldende tid: ' + formatTime(now);
}

// Kaller funksjonen umiddelbart, og deretter hvert sekund
updateCurrentTime();
setInterval(updateCurrentTime, 1000);

/**
 * Starter tidtakingen.
 */
startButton.addEventListener('click', () => {
    // Registrerer tidspunktet for innklokking
    startTime = new Date();
    endTime = null; // Tilbakestiller sluttiden
    
    // Oppdaterer visningene
    startTimeDisplay.textContent = formatTime(startTime);
    endTimeDisplay.textContent = '--:--:--';
    totalTimeDisplay.textContent = '0t 0m 0s';

    // Deaktiverer START og aktiverer STOPP
    startButton.disabled = true;
    stopButton.disabled = false;
});

/**
 * Stopper tidtakingen og beregner total tid.
 */
stopButton.addEventListener('click', () => {
    if (!startTime) return; // Ikke gjør noe hvis starttiden ikke er satt

    // Registrerer tidspunktet for utklokking
    endTime = new Date();

    // Oppdaterer sluttiden i visningen
    endTimeDisplay.textContent = formatTime(endTime);

    // Deaktiverer STOPP og aktiverer START
    stopButton.disabled = true;
    startButton.disabled = false;

    // --- Kalkulasjon av total tid ---
    
    // Forskjellen i millisekunder
    const timeDiff = endTime.getTime() - startTime.getTime(); 

    // Konverterer millisekunder til timer, minutter og sekunder
    const totalSeconds = Math.floor(timeDiff / 1000);
    
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    // Oppdaterer total tid i visningen
    totalTimeDisplay.textContent = `${hours}t ${minutes}m ${seconds}s`;
});