/* ═══════════════════════════════════════════
   FORM VALIDATION
═══════════════════════════════════════════ */

function validateStep(step) {
  const steps = document.querySelectorAll('.step');
  const section = steps[step];
  const requiredFields = section.querySelectorAll('[data-required]');
  let valid = true;

  requiredFields.forEach(field => {
    clearFieldError(field);
    if (!field.value || !field.value.trim()) {
      showFieldError(field);
      valid = false;
      return;
    }
    /* Email validation */
    if (field.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value.trim())) {
        showFieldError(field);
        valid = false;
        return;
      }
    }
    markFieldValid(field);
  });

  /* Special: step 3 (payment) - check proof upload */
  if (step === 3 && !App.proofFile) {
    const proofError = document.getElementById('proofError');
    if (proofError) proofError.classList.add('visible');
    valid = false;
  }

  /* Special: step 0 - check roleAutre if role=Autre */
  if (step === 0 && val('role') === 'Autre') {
    const roleAutreInput = document.getElementById('roleAutre');
    if (!roleAutreInput.value.trim()) {
      showFieldError(roleAutreInput);
      valid = false;
    }
  }

  if (!valid) {
    const firstError = section.querySelector('.is-error');
    if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  return valid;
}

function showFieldError(field) {
  field.classList.add('is-error');
  field.classList.remove('is-valid');
  const error = field.closest('.field')
    ? field.closest('.field').querySelector('.field-error')
    : field.parentElement.parentElement.querySelector('.field-error');
  if (error) error.classList.add('visible');
}

function clearFieldError(field) {
  field.classList.remove('is-error');
  const error = field.closest('.field')
    ? field.closest('.field').querySelector('.field-error')
    : field.parentElement.parentElement.querySelector('.field-error');
  if (error) error.classList.remove('visible');
}

function markFieldValid(field) {
  field.classList.remove('is-error');
  field.classList.add('is-valid');
  const error = field.closest('.field')
    ? field.closest('.field').querySelector('.field-error')
    : field.parentElement.parentElement.querySelector('.field-error');
  if (error) error.classList.remove('visible');
}
