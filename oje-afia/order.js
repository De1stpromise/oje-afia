// ===== ORDER PAGE: PICKER + FORM DISPLAY + WHATSAPP LOGIC =====
document.addEventListener('DOMContentLoaded', function () {

  const WHATSAPP_NUMBER = '2347063158283'; // no + or spaces, used for wa.me links

  const pickerCards = document.querySelectorAll('.picker-card');
  const noServiceMessage = document.getElementById('no-service-message');
  const dispatchForm = document.getElementById('dispatch-form');
  const groceryForm = document.getElementById('grocery-form');

  // ---- SERVICE PICKER ----
  pickerCards.forEach(function (card) {
    card.addEventListener('click', function () {
      pickerCards.forEach(function (c) { c.classList.remove('active'); });
      card.classList.add('active');

      const selectedService = card.getAttribute('data-service');
      noServiceMessage.style.display = 'none';

      if (selectedService === 'dispatch') {
        dispatchForm.style.display = 'block';
        groceryForm.style.display = 'none';
      } else if (selectedService === 'grocery') {
        groceryForm.style.display = 'block';
        dispatchForm.style.display = 'none';
      }
    });
  });

  // ---- DISPATCH FORM SUBMIT ----
  dispatchForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = document.getElementById('dispatch-name').value.trim();
    const phoneNumber = document.getElementById('dispatch-phone').value.trim();
    const whatsappNumber = document.getElementById('dispatch-whatsapp').value.trim();
    const pickupAddress = document.getElementById('dispatch-pickup').value.trim();
    const deliveryAddress = document.getElementById('dispatch-delivery').value.trim();
    const receiverPhone = document.getElementById('dispatch-receiver-phone').value.trim();
    const itemDescription = document.getElementById('dispatch-item').value.trim();
    const sizeWeight = document.getElementById('dispatch-size').value.trim();
    const pickupTime = document.getElementById('dispatch-time').value.trim();
    const additionalNotes = document.getElementById('dispatch-notes').value.trim();

    let message = 'MESSENGER DISPATCH REQUEST\n';
    message += '----------------------------\n';
    message += 'Full Name: ' + fullName + '\n';
    message += 'Phone Number: ' + phoneNumber + '\n';
    message += 'WhatsApp Number: ' + (whatsappNumber || 'Same as phone') + '\n';
    message += 'Pickup Address: ' + pickupAddress + '\n';
    message += 'Delivery Address: ' + deliveryAddress + '\n';
    message += 'Receiver’s Phone: ' + receiverPhone + '\n';
    message += 'Item Description: ' + itemDescription + '\n';    message += 'Approx. Size/Weight: ' + (sizeWeight || 'Not specified') + '\n';
    message += 'Preferred Pickup Time: ' + (pickupTime || 'Not specified') + '\n';
    message += 'Additional Notes: ' + (additionalNotes || 'None') + '\n';

    sendToWhatsApp(message);
  });

  // ---- GROCERY FORM SUBMIT ----
  groceryForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = document.getElementById('grocery-name').value.trim();
    const phoneNumber = document.getElementById('grocery-phone').value.trim();
    const whatsappNumber = document.getElementById('grocery-whatsapp').value.trim();
    const deliveryAddress = document.getElementById('grocery-address').value.trim();
    const deliveryTime = document.getElementById('grocery-time').value.trim();
    const additionalNotes = document.getElementById('grocery-notes').value.trim();
    const otherItem = document.getElementById('grocery-other-item').value.trim();

    // Collect checked grocery items with their quantities
    const checkedItems = document.querySelectorAll('.item-check:checked');
    let itemLines = '';

    checkedItems.forEach(function (checkbox) {
      const itemName = checkbox.getAttribute('data-item');
      const row = checkbox.closest('tr');
      const qtyInput = row.querySelector('.qty-input');
      const qty = qtyInput ? qtyInput.value : '1';
      itemLines += '- ' + itemName + ' x' + qty + '\n';
    });

    if (otherItem) {
      itemLines += '- ' + otherItem + ' (custom item)\n';
    }

    if (itemLines === '') {
      alert('Please select at least one grocery item before submitting.');
      return;
    }

    let message = 'GROCERY DELIVERY REQUEST\n';
    message += '----------------------------\n';
    message += 'Full Name: ' + fullName + '\n';
    message += 'Phone Number: ' + phoneNumber + '\n';
    message += 'WhatsApp Number: ' + (whatsappNumber || 'Same as phone') + '\n';
    message += 'Delivery Address: ' + deliveryAddress + '\n';
    message += 'Preferred Delivery Time: ' + (deliveryTime || 'Not specified') + '\n';
    message += 'Additional Notes: ' + (additionalNotes || 'None') + '\n';
    message += '\nItems Requested:\n' + itemLines;

    sendToWhatsApp(message);
  });

  // ---- SHARED: BUILD WHATSAPP LINK AND OPEN IT ----
  function sendToWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodedMessage;
    window.open(whatsappURL, '_blank');
  }

});