/* ═══════════════════════════════════════════
   SESSION STORAGE
═══════════════════════════════════════════ */

function saveState() {
  const fields = [
    'nom', 'postnom', 'prenom', 'sexe', 'dateNaissance', 'role', 'roleAutre',
    'indicatif', 'telephone', 'telUrgence', 'email', 'adresse', 'commune', 'ville',
    'eglise', 'departement', 'observations'
  ];
  const data = {};
  fields.forEach(id => { data[id] = val(id); });
  data.hebergement = getHebergementValue();
  const noDeptCheck = document.getElementById('noDepartement');
  data.noDepartement = noDeptCheck ? noDeptCheck.checked : false;
  data._step = App.currentStep;
  try {
    sessionStorage.setItem('retraite_inscription', JSON.stringify(data));
  } catch (e) { /* ignore */ }
}

function restoreState() {
  try {
    const raw = sessionStorage.getItem('retraite_inscription');
    if (!raw) return;
    const data = JSON.parse(raw);
    Object.keys(data).forEach(id => {
      if (id === '_step' || id === 'hebergement' || id === 'noDepartement') return;
      const el = document.getElementById(id);
      if (el) el.value = data[id] || '';
    });
    /* Restore hébergement radio */
    if (data.hebergement) {
      const hebergementSelect = document.getElementById('hebergement');
      if (hebergementSelect) {
        hebergementSelect.value = data.hebergement;
      } else {
        const radio = document.querySelector(`input[name="hebergement"][value="${data.hebergement}"]`);
        if (radio) radio.checked = true;
      }
    }
    /* Restore noDepartement checkbox */
    if (data.noDepartement) {
      const noDeptCheck = document.getElementById('noDepartement');
      if (noDeptCheck) {
        noDeptCheck.checked = true;
        noDeptCheck.dispatchEvent(new Event('change'));
      }
    }
    /* Trigger role change if needed */
    if (data.role === 'Autre') {
      const roleEl = document.getElementById('role');
      if (roleEl) roleEl.dispatchEvent(new Event('change'));
    }
    /* Trigger age calculation */
    if (data.dateNaissance) {
      document.getElementById('dateNaissance').dispatchEvent(new Event('change'));
    }
    /* Restore step (but not badge step) */
    if (data._step && data._step < 5) {
      const steps = document.querySelectorAll('.step');
      steps[0].classList.remove('active');
      App.currentStep = data._step;
      steps[App.currentStep].classList.add('active');
      updateStepper();
    }
  } catch (e) { /* ignore */ }
}
