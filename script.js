// Menú hamburguesa para navbar en móviles
document.addEventListener('DOMContentLoaded', function() {
	const menuIcon = document.getElementById('menu-icon');
	const navbarUl = document.querySelector('.navbar ul');
	if (menuIcon && navbarUl) {
		menuIcon.addEventListener('click', function() {
			navbarUl.classList.toggle('active');
		});
		// Cerrar menú al hacer click en un enlace SOLO si está activo
		navbarUl.addEventListener('click', function(e) {
			if (e.target.tagName === 'A' && navbarUl.classList.contains('active')) {
				navbarUl.classList.remove('active');
			}
		});
	}
});

// Descargar vCard al hacer clic en 'Save Contact'
document.addEventListener('DOMContentLoaded', function() {
	const saveContactBtn = document.querySelector('.btn-sci .btn');
	if (saveContactBtn) {
		saveContactBtn.addEventListener('click', function(e) {
			e.preventDefault();
			const vcardData = `BEGIN:VCARD\nVERSION:3.0\nFN:Sebastian Sanchez\nORG:Sistemas NFC\nTEL;TYPE=WORK,VOICE:311 6111687\nEMAIL:\nURL:https://www.sistemasnfc.com\nEND:VCARD`;
			const whatsappMessage = 'Hola, estoy interesado en cotizar una tarjeta';
			const whatsappUrl = `https://wa.me/573116111687?text=${encodeURIComponent(whatsappMessage)}`;
			const blob = new Blob([vcardData], { type: 'text/vcard' });
			const url = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = 'sebastian_sanchez.vcf';
			document.body.appendChild(a);
			a.click();
			setTimeout(() => {
				document.body.removeChild(a);
				URL.revokeObjectURL(url);
				window.location.href = whatsappUrl; // Redirige a WhatsApp tras guardar el contacto
			}, 100);
		});
	}
});


 window.emailjs.init('B3VB0AHI54MnMTeCL'); // Reemplaza por tu User ID público de EmailJS

  // URL del Google Apps Script Web App (reemplaza con tu URL después de desplegar)
  const GOOGLE_SCRIPT_URL = 'TU_URL_DE_GOOGLE_APPS_SCRIPT_AQUI';

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();
      
      const formData = new FormData(contactForm);
      const data = {
        nombre: formData.get('name'),
        telefono: formData.get('phone'),
        correo: formData.get('email'),
        empresa: formData.get('company'),
        fecha: new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' })
      };

      // Deshabilitar el botón mientras se envía
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })
      .then(function() {
        alert('¡Información enviada exitosamente! Nos pondremos en contacto pronto.\n\nInformation sent successfully! We will contact you soon.');
        contactForm.reset();
      })
      .catch(function(error) {
        console.error('Error:', error);
        alert('Error al enviar la información. Por favor intenta de nuevo.\n\nFailed to send information. Please try again.');
      })
      .finally(function() {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      });
    });
  }