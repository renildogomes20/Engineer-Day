const eventDate = new Date('2026-12-21T14:00:00+00:00');
const countdownFields = {
  days: document.querySelector('#days'),
  hours: document.querySelector('#hours'),
  minutes: document.querySelector('#minutes'),
  seconds: document.querySelector('#seconds')
};

function updateCountdown() {
  const remaining = eventDate.getTime() - Date.now();
  const label = document.querySelector('#countdownLabel');
  const message = document.querySelector('#countdownMessage');
  const progress = document.querySelector('#countdownProgress');

  if (remaining <= 0) {
    Object.values(countdownFields).forEach(field => { field.textContent = '00'; });
    label.textContent = 'A PALESTRA JÁ COMEÇOU';
    message.textContent = 'O evento está marcado para 21 de dezembro de 2026 às 14:00.';
    progress.style.width = '100%';
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  countdownFields.days.textContent = String(Math.floor(totalSeconds / 86400)).padStart(2, '0');
  countdownFields.hours.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, '0');
  countdownFields.minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  countdownFields.seconds.textContent = String(totalSeconds % 60).padStart(2, '0');
  message.textContent = 'Tempo restante até ao início da palestra.';
  const totalWindow = 30 * 24 * 60 * 60 * 1000;
  progress.style.width = `${Math.max(4, Math.min(100, 100 - remaining / totalWindow * 100))}%`;
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

document.querySelectorAll('.topic-card').forEach(card => {
  card.addEventListener('click', () => {
    const opening = card.getAttribute('aria-expanded') !== 'true';
    card.setAttribute('aria-expanded', String(opening));
  });
});

document.querySelector('#calendarButton').addEventListener('click', () => {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Um Dia//Engenharia Informatica//PT',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:um-dia-eng-informatico-20261221T140000@local',
    'DTSTAMP:20261209T120000Z',
    'DTSTART:20261221T140000',
    'SUMMARY:Palestra presencial — O dia a dia de um Engenheiro Informático',
    'LOCATION:Sala 301, Universidade Portucalense',
    'DESCRIPTION:Bastidores da profissão, rotina real, desafios e ferramentas.\nA engenharia informática dá-te independência para resolver problemas reais e criar o futuro.',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  const file = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const downloadLink = document.createElement('a');
  downloadLink.href = URL.createObjectURL(file);
  downloadLink.download = 'palestra-engenharia-informatica.ics';
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  URL.revokeObjectURL(downloadLink.href);
  document.querySelector('#calendarFeedback').textContent = 'Ficheiro de calendário descarregado. Abre-o para guardar a palestra.';
});
