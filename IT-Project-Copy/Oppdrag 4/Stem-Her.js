// Hent alle partivalgknapper
const buttons = document.querySelectorAll('.party-button');
let selectedParty = null;

// Legg til event listener for hvert valgknapp
buttons.forEach(button => {
  button.addEventListener('click', () => {
    // Fjern tidligere valg
    buttons.forEach(btn => btn.classList.remove('selected'));
    // Merk den nåværende knappen som valgt
    button.classList.add('selected');
    selectedParty = button.textContent;
    
    // Lagre det valgte partiet i localStorage
    localStorage.setItem('selectedParty', selectedParty);
  });
});

// Funksjon for å bekrefte stemmen
function confirmVote() {
  if (selectedParty) {
    window.location.href = "result.html"; // Gå til resultatsiden
  } else {
    alert("Vennligst velg et parti før du bekrefter."); // Hvis ingen parti er valgt
  }
}
