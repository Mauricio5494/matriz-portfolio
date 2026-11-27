/* ============================================================
   CONTACTO — Envío de formulario vía Formspree (sin recargar)
   ============================================================ */

(function() {
  var form = document.getElementById('form-contacto');
  var mensajeOk = document.getElementById('contacto-mensaje-ok');
  var mensajeError = document.getElementById('contacto-mensaje-error');
  var btn = form ? form.querySelector('button[type="submit"]') : null;
  var btnReintentar = document.getElementById('btn-reintentar-contacto');
  var inputs = form ? form.querySelectorAll('input, textarea') : [];
  var subtituloDirecto = document.querySelector('h3[data-i18n="contacto.directo"]');

  if (!form) return;

  function restaurarEstado() {
    btn.disabled = false;
    btn.textContent = 'Enviar mensaje';
    btnReintentar.classList.remove('visible');
    mensajeOk.style.display = 'none';
    mensajeError.style.display = 'none';
    mensajeError.classList.remove('parpadeando');
    inputs.forEach(function(input) {
      input.disabled = false;
    });
    if (subtituloDirecto) {
      subtituloDirecto.classList.remove('contacto--error-highlight');
    }
  }

  function bloquearFormulario() {
    btn.disabled = true;
    btn.textContent = 'Formulario agotado';
    btnReintentar.classList.add('visible');
    inputs.forEach(function(input) {
      input.disabled = true;
    });
    mensajeOk.style.display = 'none';
    mensajeError.style.display = 'block';
    mensajeError.classList.add('parpadeando');
    if (subtituloDirecto) {
      subtituloDirecto.classList.add('contacto--error-highlight');
    }
  }

  btnReintentar.addEventListener('click', function() {
    restaurarEstado();
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    btn.disabled = true;
    btn.textContent = 'Enviando…';
    btnReintentar.classList.remove('visible');
    mensajeOk.style.display = 'none';
    mensajeError.style.display = 'none';
    mensajeError.classList.remove('parpadeando');

    fetch(form.action, {
      method: form.method,
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function(response) {
      if (!response.ok) {
        // Formspree rechazó el envío (límite alcanzado, error del servidor, etc.)
        bloquearFormulario();
        return;
      }
      btn.textContent = '¡Enviado!';
      form.reset();
      mensajeOk.textContent = 'Mensaje enviado. Gracias por escribirme.';
      mensajeOk.style.display = 'block';
      setTimeout(function() {
        restaurarEstado();
      }, 4000);
    }).catch(function() {
      bloquearFormulario();
    });
  });
})();
