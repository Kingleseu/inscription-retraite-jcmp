/* ═══════════════════════════════════════════
   RECAP GENERATION
═══════════════════════════════════════════ */

function generateRecap() {
  const roleValue = val('role') === 'Autre' ? val('roleAutre') : val('role');
  const sexeLabel = val('sexe') === 'M' ? 'Masculin' : val('sexe') === 'F' ? 'Féminin' : '';

  /* Calculate age */
  let ageStr = '';
  const dob = new Date(val('dateNaissance'));
  if (!isNaN(dob.getTime())) {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    ageStr = age + ' ans';
  }

  const sections = [
    {
      title: 'Identité',
      icon: 'bi-person',
      editStep: 0,
      rows: [
        ['Nom complet', `${val('nom')} ${val('postnom')} ${val('prenom')}`],
        ['Sexe', sexeLabel],
        ['Date de naissance', val('dateNaissance') ? formatDate(val('dateNaissance')) + (ageStr ? ` (${ageStr})` : '') : '—'],
        ['Rôle', roleValue || '—'],
        ['Photo', App.photoDataURL ? '__photo__' : 'Non fournie'],
      ]
    },
    {
      title: 'Coordonnées',
      icon: 'bi-telephone',
      editStep: 1,
      rows: [
        ['Téléphone', val('indicatif') + ' ' + val('telephone')],
        ['Tél. urgence', val('telUrgence') || '—'],
        ['Email', val('email')],
        ['Adresse', [val('adresse'), val('commune'), val('ville')].filter(Boolean).join(', ') || '—'],
      ]
    },
    {
      title: 'Participation',
      icon: 'bi-building',
      editStep: 2,
      rows: [
        ['Église', val('eglise')],
        ['Département', val('departement') || '—'],
        ['Hébergement', getHebergementValue() || '—'],
        ['Observations', val('observations') || '—'],
      ]
    },
    {
      title: 'Paiement',
      icon: 'bi-credit-card',
      editStep: 3,
      rows: [
        ['Preuve de paiement', App.proofFile ? App.proofFile.name : '—'],
      ]
    }
  ];

  const container = document.getElementById('recapContent');
  container.innerHTML = '';

  sections.forEach(section => {
    const el = document.createElement('div');
    el.className = 'recap-section';
    el.innerHTML = `
      <div class="recap-section-header">
        <div class="recap-section-title"><i class="bi ${section.icon}"></i> ${section.title}</div>
        <button type="button" class="recap-edit-btn" onclick="goToEditStep(${section.editStep})">
          <i class="bi bi-pencil"></i> Modifier
        </button>
      </div>
      ${section.rows.map(([label, value]) => {
        if (value === '__photo__') {
          return `<div class="recap-row"><span class="recap-label">${label}</span><span class="recap-value"><img src="${App.photoDataURL}" class="recap-photo-thumb" alt="Photo"></span></div>`;
        }
        return `<div class="recap-row"><span class="recap-label">${label}</span><span class="recap-value">${escapeHtml(value)}</span></div>`;
      }).join('')}
    `;
    container.appendChild(el);
  });

  /* Reset confirm checkbox */
  document.getElementById('confirmCheck').checked = false;
  document.getElementById('submitBtn').disabled = true;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
