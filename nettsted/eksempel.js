// Fram til salongene er på plass: knappene i eksemplene åpner en liten forklaring på hva
// knappen kommer til å gjøre. Når salongene er ekte, byttes knappene med vanlige lenker,
// og denne filen og dialogen i HTML-en fjernes.
(function () {
  var dialog = document.querySelector('.forklaring');
  if (!dialog || typeof dialog.showModal !== 'function') {
    return;
  }

  var tittel = dialog.querySelector('.forklaring-tittel');
  var tekst = dialog.querySelector('.forklaring-tekst');

  function forklaring(knapp) {
    var navn = knapp.getAttribute('data-navn');
    // Navnet på salongen står i overskriften på kortet, eller øverst på salongens egen side
    var kort = knapp.closest('.salong, .salongside');
    var overskrift = kort && kort.querySelector('h1, h3');
    var salong = overskrift ? overskrift.textContent.trim() : '';
    switch (knapp.getAttribute('data-forklaring')) {
      case 'bestilling':
        return [
          salong ? 'Bestill time hos ' + salong : 'Bestill time',
          'Denne knappen tar deg rett til salongens egen side for timebestilling.'
        ];
      case 'profil':
        return [navn, 'Denne knappen tar deg til salongens profil på ' + navn + '.'];
      default:
        return null;
    }
  }

  document.addEventListener('click', function (hendelse) {
    var knapp = hendelse.target.closest('[data-forklaring]');
    if (!knapp) {
      return;
    }
    var innhold = forklaring(knapp);
    if (!innhold) {
      return;
    }
    tittel.textContent = innhold[0];
    tekst.textContent = innhold[1];
    dialog.showModal();
  });

  dialog.querySelector('.forklaring-lukk').addEventListener('click', function () {
    dialog.close();
  });

  // Et trykk utenfor selve ruten lukker den
  dialog.addEventListener('click', function (hendelse) {
    if (hendelse.target === dialog) {
      dialog.close();
    }
  });
})();
