document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

/* ─── Contact form validation & submit ─── */
function initContactForm() {
  const DEST_EMAIL   = 'contacto@municholchol.cl';
  const REQUIRED_IDS = ['nombre', 'apellido', 'email', 'motivo'];

  function setError(fieldId, errorId, msg) {
    const field = document.getElementById(fieldId);
    const err   = document.getElementById(errorId);
    if (!field || !err) return;
    if (msg) {
      field.classList.add('input-error');
      err.textContent   = msg;
      err.style.display = 'block';
    } else {
      field.classList.remove('input-error');
      err.textContent   = '';
      err.style.display = 'none';
    }
  }

  function clearErrors() {
    REQUIRED_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('input-error');
      const err = document.getElementById('err-' + id);
      if (err) { err.textContent = ''; err.style.display = 'none'; }
    });
    const out = document.getElementById('formMsg');
    if (out) out.innerHTML = '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  /* Live clear on input */
  REQUIRED_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      el.classList.remove('input-error');
      const errEl = document.getElementById('err-' + id);
      if (errEl) { errEl.textContent = ''; errEl.style.display = 'none'; }
    });
  });

  /* Submit */
  const form = document.getElementById('formContacto');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const nombre   = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const email    = document.getElementById('email').value.trim();
    const motivo   = document.getElementById('motivo').value;
    const telefono = document.getElementById('telefono').value.trim();
    const mensaje  = document.getElementById('mensaje').value.trim();
    const out      = document.getElementById('formMsg');

    let valid = true;

    if (!nombre || nombre.length < 2) {
      setError('nombre', 'err-nombre', !nombre ? 'El nombre es obligatorio.' : 'Mínimo 2 caracteres.');
      valid = false;
    }

    if (!apellido || apellido.length < 2) {
      setError('apellido', 'err-apellido', !apellido ? 'El apellido es obligatorio.' : 'Mínimo 2 caracteres.');
      valid = false;
    }

    if (!email) {
      setError('email', 'err-email', 'El correo es obligatorio.');
      valid = false;
    } else if (!isValidEmail(email)) {
      setError('email', 'err-email', 'Ingresa un correo válido (ej: nombre@dominio.cl).');
      valid = false;
    }

    if (!motivo) {
      setError('motivo', 'err-motivo', 'Selecciona un motivo de contacto.');
      valid = false;
    }

    if (!valid) {
      out.innerHTML = '<span class="msg-error"><i class="bi bi-exclamation-triangle-fill me-1"></i>Corrige los errores antes de enviar.</span>';
      document.querySelector('.input-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const subject = encodeURIComponent('[' + motivo + '] Contacto web - ' + nombre + ' ' + apellido);
    const body    = encodeURIComponent(
      'Nombre: ' + nombre + ' ' + apellido + '\n' +
      'Correo: ' + email + '\n' +
      (telefono ? 'Telefono: ' + telefono + '\n' : '') +
      'Motivo: ' + motivo + '\n\n' +
      (mensaje ? 'Mensaje:\n' + mensaje : '(Sin mensaje adicional)')
    );

    window.location.href = 'mailto:' + DEST_EMAIL + '?subject=' + subject + '&body=' + body;

    out.innerHTML =
      '<span class="msg-success">' +
      '<i class="bi bi-check-circle-fill me-1"></i>' +
      'Mensaje preparado. Se abrira tu cliente de correo para enviarlo a <strong>' + DEST_EMAIL + '</strong>.' +
      '</span>';

    setTimeout(() => { form.reset(); out.innerHTML = ''; }, 8000);
  });
}
