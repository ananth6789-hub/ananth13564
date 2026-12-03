(() => {
  'use strict';
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id], header[id]');
  const revealItems = document.querySelectorAll('.reveal');

  const closeMenu = () => {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    navItems.forEach((item) => item.addEventListener('click', closeMenu));
  }

  const setActiveLink = (id) => navItems.forEach((item) => {
    const isActive = item.getAttribute('href') === `#${id}`;
    item.classList.toggle('active', isActive);
    if (isActive) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActiveLink(entry.target.id);
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  const projectModal = document.querySelector('#project-modal');
  const projectImageTrigger = document.querySelector('.project-image-trigger');
  const modalCloseButtons = document.querySelectorAll('[data-modal-close]');
  let lastFocusedElement = null;

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement) lastFocusedElement.focus();
  };

  if (projectModal && projectImageTrigger) {
    projectImageTrigger.addEventListener('click', () => {
      lastFocusedElement = document.activeElement;
      projectModal.hidden = false;
      document.body.classList.add('modal-open');
      projectModal.querySelector('.project-modal-close').focus();
    });
    modalCloseButtons.forEach((button) => button.addEventListener('click', closeProjectModal));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !projectModal.hidden) closeProjectModal();
    });
  }

  const certificateModal = document.querySelector('#certificate-modal');
  const certificateModalBody = document.querySelector('#certificate-modal-body');
  const certificateTriggers = document.querySelectorAll('.certificate-modal-trigger');
  const certificateModalCloseButtons = document.querySelectorAll('[data-certificate-modal-close]');
  let lastCertificateFocus = null;

  const closeCertificateModal = () => {
    if (!certificateModal) return;
    certificateModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastCertificateFocus) lastCertificateFocus.focus();
  };

  if (certificateModal && certificateModalBody) {
    certificateTriggers.forEach((trigger) => trigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      lastCertificateFocus = document.activeElement;
      const source = trigger.dataset.certificateSrc;
      const type = trigger.dataset.certificateType;
      const title = trigger.dataset.certificateTitle || 'Certificate';
      document.querySelector('#certificate-modal-title').textContent = title;
      certificateModalBody.innerHTML = type === 'pdf'
        ? `<iframe src="${source}#toolbar=0&navpanes=0&scrollbar=0" title="${title} preview"></iframe>`
        : `<img src="${source}" alt="${title} preview">`;
      certificateModal.hidden = false;
      document.body.classList.add('modal-open');
      certificateModal.querySelector('.project-modal-close').focus();
    }));
    certificateModalCloseButtons.forEach((button) => button.addEventListener('click', closeCertificateModal));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !certificateModal.hidden) closeCertificateModal();
    });
  }

  const riddleModal = document.querySelector('#riddle-modal');
  const riddleTriggers = document.querySelectorAll('.riddle-trigger');
  const riddleCloseButtons = document.querySelectorAll('[data-riddle-close]');
  const riddleQuestion = document.querySelector('.riddle-question');
  const riddleAnswer = document.querySelector('.riddle-answer p');
  const anotherRiddleButton = document.querySelector('.riddle-another');
  const riddles = [
    { question: 'I can rise and fall, but I never move. I can be bullish or bearish, yet I am not an animal. What am I?', answer: 'The market.' },
    { question: 'I am the reward for lending money, but I am not a thank-you note. What am I?', answer: 'Interest.' },
    { question: 'I spread risk across many places, but I am not a wide net. What am I?', answer: 'Diversification.' }
  ];
  let lastRiddleFocus = null;

  const showRiddle = () => {
    const riddle = riddles[Math.floor(Math.random() * riddles.length)];
    if (riddleQuestion) riddleQuestion.textContent = riddle.question;
    if (riddleAnswer) riddleAnswer.textContent = riddle.answer;
    const answerDetails = document.querySelector('.riddle-answer');
    if (answerDetails) answerDetails.open = false;
  };

  const closeRiddle = () => {
    if (!riddleModal) return;
    riddleModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastRiddleFocus) lastRiddleFocus.focus();
  };

  if (riddleModal) {
    riddleTriggers.forEach((trigger) => trigger.addEventListener('click', () => {
      lastRiddleFocus = document.activeElement;
      showRiddle();
      riddleModal.hidden = false;
      document.body.classList.add('modal-open');
      riddleModal.querySelector('.project-modal-close').focus();
    }));
    riddleCloseButtons.forEach((button) => button.addEventListener('click', closeRiddle));
    if (anotherRiddleButton) anotherRiddleButton.addEventListener('click', showRiddle);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !riddleModal.hidden) closeRiddle();
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
