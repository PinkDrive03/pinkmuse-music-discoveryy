const startButton = document.getElementById('startJourneyBtn');
if (startButton) {
  startButton.addEventListener('click', () => {
    window.location.href = './survey.html';
  });
}
