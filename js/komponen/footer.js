
/* Gaya: css/footer.css */
(function ()  {
  'use strict';

  var wadah = document.querySelector('[data-komponen="footer"]');
  if (!wadah) return;

  // ISI kontak di SINI saja, otomatis berlaku di semua halaman.
  var KONTAK = {
    whatsappLink: 'https://wa.me/6285732444518',
    whatsappTeks: '[+62 857-3244-4518]',
    emailLink: 'mailto:ukm.robotika@polije.ac.id',
    emailTeks: 'ukm.robotika@polije.ac.id',
    instagram: 'https://www.instagram.com/ir64.polije?igsh=MXVicXVndjIxNWNucg%3D%3D',
    youtube: 'https://www.youtube.com/',
  };

  wadah.innerHTML =
    '<h2>Apakah ada pertanyaan?</h2>' +
    '<p>Jika anda bingung segera hubungi kontak kami</p>' +
    '<p><a href="pendaftaran.html#kontak">Hubungi kami</a></p>' +

    '<nav aria-label="Navigasi footer"><ul>' +
      '<li><a href="modul.html">Modul</a></li>' +
      '<li><a href="prestasi.html">Prestasi</a></li>' +
      '<li><a href="tentang-kami.html">Tentang kami</a></li>' +
      '<li><a href="pendaftaran.html#kontak">Kontak kami</a></li>' +
    '</ul></nav>' +

    '<address>' +
      '<p><strong>WhatsApp</strong><br>' +
      '<a href="' + KONTAK.whatsappLink + '">' +
      KONTAK.whatsappTeks + '</a></p>' +

      '<p><strong>Email</strong><br>' +
      '<a href="' + KONTAK.emailLink + '">' +
      KONTAK.emailTeks + '</a></p>' +
    '</address>' +

    '<div class="footer-social">' +
      '<img src="assets/images/Logo Footer.png" ' +
      'alt="Logo SIROBOT" class="footer-logo">' +

      '<div class="social-section">' +
        '<p class="social-title">Akun media sosial kami</p>' +

        '<div class="social-links">' +

          /* YOUTUBE */
          '<a href="' + KONTAK.youtube + '" ' +
          'target="_blank" rel="noopener noreferrer" ' +
          'aria-label="YouTube" class="social-icon youtube">' +
          '<svg viewBox="0 0 24 24" fill="currentColor">' +
          '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/>' +
          '</svg>' +
          '</a>' +

          /* INSTAGRAM */
          '<a href="' + KONTAK.instagram + '" ' +
          'target="_blank" rel="noopener noreferrer" ' +
          'aria-label="Instagram" class="social-icon instagram">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
          '<rect x="3" y="3" width="18" height="18" rx="5"/>' +
          '<circle cx="12" cy="12" r="4"/>' +
          '<circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>' +
          '</svg>' +
          '</a>' +

          /* EMAIL */
          '<a href="' + KONTAK.emailLink + '" ' +
          'aria-label="Email" class="social-icon email">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="3" y="5" width="18" height="14" rx="2"/>' +
          '<path d="m3 7 9 6 9-6"/>' +
          '</svg>' +
          '</a>' +

          /* WHATSAPP */
          '<a href="' + KONTAK.whatsappLink + '" ' +
          'target="_blank" rel="noopener noreferrer" ' +
          'aria-label="WhatsApp" class="social-icon whatsapp">' +
          '<svg viewBox="0 0 24 24" fill="currentColor">' +
          '<path d="M20.5 3.5A11.8 11.8 0 0 0 12 .1 11.9 11.9 0 0 0 1.7 18.1L.1 23.9l6-1.6A11.9 11.9 0 0 0 12 23.5h.1a11.8 11.8 0 0 0 8.4-20ZM12 21.4h-.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.6 1 1-3.5-.2-.4A9.8 9.8 0 1 1 12 21.4Zm5.4-7.3c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2.1-.3 0-.5-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.8 4.3.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.3-.1-.2-.3-.2-.5-.3Z"/>' +
          '</svg>' +
          '</a>' +

        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="footer-bottom">' +

  '<div class="footer-copyright">' +
    '<small>&copy; 2026 UKM Robotika IR64 POLIJE</small>' +
  '</div>' +

  '<div class="footer-creator">' +
    '<span class="creator-label">Created by</span>' +
    '<img src="assets/images/logotim.svg" ' +
    'alt="Sagittarius Project" class="sagittarius-logo">' +
  '</div>' +

'</div>';
})();
