/* ═══════════════════════════════════════════
   STEPPER NAVIGATION
═══════════════════════════════════════════ */

function goToStep(n) {
  if (n < 0 || n >= App.totalSteps) return;

  const steps = document.querySelectorAll('.step');
  const currentEl = steps[App.currentStep];
  currentEl.style.opacity = '0';
  currentEl.style.transform = 'translateY(-12px)';

  setTimeout(() => {
    currentEl.classList.remove('active');
    currentEl.style.opacity = '';
    currentEl.style.transform = '';

    App.currentStep = n;
    steps[App.currentStep].classList.add('active');
    updateStepper();
    saveState();

    /* Scroll to top of content on mobile */
    const target = window.innerWidth <= 900
      ? document.getElementById('stepperMobile')
      : document.querySelector('.content-area');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 200);
}

function nextStep() {
  if (!validateStep(App.currentStep)) return;
  if (App.currentStep === 4) return; /* Use submit button instead */
  goToStep(App.currentStep + 1);

  /* Generate recap when entering step 5 */
  if (App.currentStep === 4) generateRecap();
}

function prevStep() {
  goToStep(App.currentStep - 1);
}

/* Go to specific step (used by recap edit buttons) */
function goToEditStep(n) {
  goToStep(n);
}

/* ─── UPDATE STEPPER UI ─── */
function updateStepper() {
  const stepperItems = document.querySelectorAll('.stepper-item');
  const mobileDots = document.querySelectorAll('.stepper-dot');

  /* Desktop stepper */
  stepperItems.forEach((item, i) => {
    item.classList.remove('active', 'completed');
    if (i === App.currentStep) item.classList.add('active');
    else if (i < App.currentStep) item.classList.add('completed');
    const circle = item.querySelector('.stepper-circle');
    circle.innerHTML = i < App.currentStep
      ? '<i class="bi bi-check"></i>'
      : (i + 1);
  });

  /* Mobile stepper */
  const mobileLabel = document.getElementById('mobileStepLabel');
  const mobileCount = document.getElementById('mobileStepCount');
  const mobileProgress = document.getElementById('mobileProgress');

  mobileLabel.textContent = App.stepLabels[App.currentStep];
  mobileCount.textContent = `Étape ${App.currentStep + 1}/${App.totalSteps}`;
  mobileProgress.style.width = `${((App.currentStep + 1) / App.totalSteps) * 100}%`;
  mobileDots.forEach((dot, i) => {
    dot.classList.remove('active', 'completed');
    if (i === App.currentStep) dot.classList.add('active');
    else if (i < App.currentStep) dot.classList.add('completed');
  });
}
