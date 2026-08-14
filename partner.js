document.addEventListener('DOMContentLoaded', function () {

  const WHATSAPP_NUMBER = '2347063158283';

  const pickerCards = document.querySelectorAll('.picker-card');
  const noPartnerMessage = document.getElementById('no-partner-message');
  const riderForm = document.getElementById('rider-form');
  const vendorForm = document.getElementById('vendor-form');
  const corporateForm = document.getElementById('corporate-form');

  // Show the correct form when a card is clicked
  pickerCards.forEach(function (card) {
    card.addEventListener('click', function () {
      pickerCards.forEach(function (c) { c.classList.remove('active'); });
      card.classList.add('active');

      const type = card.getAttribute('data-partner');
      noPartnerMessage.style.display = 'none';

      riderForm.style.display = 'none';
      vendorForm.style.display = 'none';
      corporateForm.style.display = 'none';

      if (type === 'rider') riderForm.style.display = 'block';
      if (type === 'vendor') vendorForm.style.display = 'block';
      if (type === 'corporate') corporateForm.style.display = 'block';
    });
  });

  // Rider form
  riderForm.addEventListener('submit', function (e) {
    e.preventDefault();

    let message = 'RIDER APPLICATION\n';
    message += '----------------------------\n';
    message += 'Full Name: ' + document.getElementById('rider-name').value + '\n';
    message += 'Phone: ' + document.getElementById('rider-phone').value + '\n';
    message += 'WhatsApp: ' + (document.getElementById('rider-whatsapp').value || 'Same as phone') + '\n';
    message += 'Area: ' + document.getElementById('rider-area').value + '\n';
    message += 'Owns Vehicle: ' + document.getElementById('rider-vehicle').value + '\n';
    message += 'Experience: ' + document.getElementById('rider-experience').value + '\n';
    message += 'Has Licence: ' + document.getElementById('rider-licence').value + '\n';
    message += 'Availability: ' + document.getElementById('rider-availability').value + '\n';
    message += 'Notes: ' + (document.getElementById('rider-notes').value || 'None') + '\n';

    sendToWhatsApp(message);
  });

  // Vendor form
  vendorForm.addEventListener('submit', function (e) {
    e.preventDefault();

    let message = 'VENDOR / MARKET PARTNER APPLICATION\n';
    message += '----------------------------\n';
    message += 'Contact Name: ' + document.getElementById('vendor-name').value + '\n';
    message += 'Phone: ' + document.getElementById('vendor-phone').value + '\n';
    message += 'Business Name: ' + document.getElementById('vendor-business').value + '\n';
    message += 'Location: ' + document.getElementById('vendor-location').value + '\n';
    message += 'Goods: ' + document.getElementById('vendor-goods').value + '\n';
    message += 'Notes: ' + (document.getElementById('vendor-notes').value || 'None') + '\n';

    sendToWhatsApp(message);
  });

  // Corporate form
  corporateForm.addEventListener('submit', function (e) {
    e.preventDefault();

    let message = 'CORPORATE AFFAIRS ENQUIRY\n';
    message += '----------------------------\n';
    message += 'Company: ' + document.getElementById('corp-company').value + '\n';
    message += 'Contact Person: ' + document.getElementById('corp-contact').value + '\n';
    message += 'Phone: ' + document.getElementById('corp-phone').value + '\n';
    message += 'Email: ' + (document.getElementById('corp-email').value || 'Not provided') + '\n';
    message += 'Needs: ' + document.getElementById('corp-needs').value + '\n';
    message += 'Details: ' + (document.getElementById('corp-notes').value || 'None') + '\n';

    sendToWhatsApp(message);
  });

  function sendToWhatsApp(message) {
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank');
  }

});