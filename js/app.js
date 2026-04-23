/* ═══════════════════════════════════════════
   APP BOOTSTRAP
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  /* Live clear errors on input */
  document.querySelectorAll('.field-input').forEach(input => {
    input.addEventListener('input', () => clearFieldError(input));
    input.addEventListener('change', () => clearFieldError(input));
  });

  /* Role "Autre" toggle */
  const roleSelect = document.getElementById('role');
  const roleAutreField = document.getElementById('roleAutreField');
  const roleAutreInput = document.getElementById('roleAutre');

  if (roleSelect && roleAutreField && roleAutreInput) {
    roleSelect.addEventListener('change', () => {
      if (roleSelect.value === 'Autre') {
        roleAutreField.classList.remove('hidden');
        roleAutreInput.setAttribute('data-required', '');
      } else {
        roleAutreField.classList.add('hidden');
        roleAutreInput.removeAttribute('data-required');
        roleAutreInput.value = '';
        clearFieldError(roleAutreInput);
      }
    });
  }

  /* Confirmation checkbox */
  const confirmCheck = document.getElementById('confirmCheck');
  const submitBtn = document.getElementById('submitBtn');
  if (confirmCheck && submitBtn) {
    confirmCheck.addEventListener('change', () => {
      submitBtn.disabled = !confirmCheck.checked;
    });
  }

  /* "Aucun département" checkbox toggle */
  const noDeptCheck = document.getElementById('noDepartement');
  const deptInput = document.getElementById('departement');
  if (noDeptCheck && deptInput) {
    noDeptCheck.addEventListener('change', () => {
      if (noDeptCheck.checked) {
        deptInput.value = '';
        deptInput.disabled = true;
        deptInput.placeholder = 'Aucun département / cellule';
      } else {
        deptInput.disabled = false;
        deptInput.placeholder = 'Ex: Cellule Amour';
      }
    });
  }

  /* Init modules */
  initFlatpickr();
  initDateFallback();
  initPhotoUpload();
  initProofUpload();
  restoreState();
  updateStepper();
});
