/* ═══════════════════════════════════════════
   BADGE & SUBMIT
═══════════════════════════════════════════ */

function submitForm() {
  const confirmCheck = document.getElementById('confirmCheck');
  if (!confirmCheck.checked) return;

  /* Generate badge data */
  const roleValue = val('role') === 'Autre' ? val('roleAutre') : val('role');
  document.getElementById('badgeName').textContent =
    `${val('prenom')} ${val('nom')} ${val('postnom')}`.trim() || '—';
  document.getElementById('badgeRole').textContent = roleValue || 'PARTICIPANT';
  document.getElementById('badgeEglise').textContent = val('eglise') || '—';
  document.getElementById('badgeHebergement').textContent = getHebergementValue() || '—';
  document.getElementById('badgeVille').textContent = val('ville') || '—';

  if (App.photoDataURL) {
    document.getElementById('badgePhoto').src = App.photoDataURL;
    document.getElementById('badgePhoto').style.display = 'block';
    document.getElementById('badgePhotoFrame').querySelector('i').style.display = 'none';
  }

  goToStep(5);
}

async function downloadBadge() {
  const badgeEl = document.getElementById('badgeCard');
  const btn = document.getElementById('downloadBadgeBtn');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Génération...';
  btn.disabled = true;

  try {
    if (typeof html2canvas === 'undefined') {
      alert('Le module de téléchargement n\'est pas encore disponible. Veuillez réessayer.');
      return;
    }
    const canvas = await html2canvas(badgeEl, {
      scale: 2,
      backgroundColor: null,
      useCORS: true,
      logging: false,
    });
    const link = document.createElement('a');
    const name = `${val('prenom')}_${val('nom')}`.replace(/\s+/g, '_') || 'badge';
    link.download = `badge_retraite_${name}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (err) {
    alert('Erreur lors de la génération. Essayez de faire une capture d\'écran du badge.');
  } finally {
    btn.innerHTML = originalText;
    btn.disabled = false;
  }
}
