// Hent eksisterende resultater fra localStorage (eller sett initiale verdier om ingen er funnet)
let storedResults = JSON.parse(localStorage.getItem('partyResults')) || {
    "Høyre": 0,
    "Arbeiderpartiet (AP)": 0,
    "Fremskrittspartiet (FrP)": 0,
    "Senterpartiet (SP)": 0,
    "Rødt": 0,
    "Miljøparti (MDG)": 0,
    "Venstre": 0,
    "Sosialistisk Venstreparti (SV)": 0,
    "Kristelig Folkeparti (KrF)": 0
};

// Hent valgt parti fra localStorage
const selectedParty = localStorage.getItem('selectedParty');

// Øk stemmetallet for det valgte partiet og oppdater localStorage
if (selectedParty && storedResults[selectedParty] !== undefined) {
  storedResults[selectedParty] += 1;
  localStorage.setItem('partyResults', JSON.stringify(storedResults)); 
}

// Hent partinavn og stemmetall for diagrammet
const partyNames = Object.keys(storedResults);
const voteCounts = Object.values(storedResults);

// Lag diagrammet
const ctx = document.getElementById('voteChart').getContext('2d');
const voteChart = new Chart(ctx, {
  type: 'bar', 
  data: {
    labels: partyNames,
    datasets: [{
      label: 'Antall Stemmer',
      data: voteCounts,
      backgroundColor: '#ffabab',
      borderColor: '#ff0000',
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false, 
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          font: {
            size: 14,
            family: 'Arial, sans-serif',
            weight: 'bold'
          }
        }
      },
      x: {
        ticks: {
          font: {
            size: 14,
            family: 'Arial, sans-serif',
            weight: 'bold'
          },
          maxRotation: 90,
          minRotation: 45
        }
      }
    },
    plugins: {
      legend: {
        display: false 
      },
      tooltip: {
        enabled: true,
        callbacks: {
          label: function(tooltipItem) {
            return tooltipItem.raw + ' stemmer'; 
          }
        }
      }
    }
  }
});

// Funksjon for å gå tilbake til stemmesiden
function goBack() {
  window.location.href = "Stem-Her.html";
}

// Funksjon for å tilbakestille resultatene
function resetResults() {
  localStorage.removeItem('partyResults'); 

  const initialResults = {
    "Høyre": 0,
    "Arbeiderpartiet (AP)": 0,
    "Fremskrittspartiet (FrP)": 0,
    "Senterpartiet (SP)": 0,
    "Rødt": 0,
    "Miljøparti (MDG)": 0,
    "Venstre": 0,
    "Sosialistisk Venstreparti (SV)": 0,
    "Kristelig Folkeparti (KrF)": 0
  };

  const updatedPartyNames = Object.keys(initialResults);
  const updatedVoteCounts = Object.values(initialResults);

  voteChart.data.labels = updatedPartyNames;
  voteChart.data.datasets[0].data = updatedVoteCounts;
  voteChart.update();

  alert('Alle resultater er tilbakestilt!');
}
