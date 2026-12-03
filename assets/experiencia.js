(() => {
  'use strict';

  const section = document.getElementById('experiencia');
  if (!section) return;

  const navigation = section.querySelector('.xp-navigation');
  const tabs = [...navigation.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const compactNavigation = window.matchMedia('(max-width: 760px)');

  function selectPanel(selectedIndex) {
    tabs.forEach((tab, index) => {
      const selected = index === selectedIndex;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    });
  }

  function setOrientation() {
    navigation.setAttribute('aria-orientation', compactNavigation.matches ? 'horizontal' : 'vertical');
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => selectPanel(index));
    tab.addEventListener('keydown', event => {
      const previous = compactNavigation.matches ? 'ArrowLeft' : 'ArrowUp';
      const next = compactNavigation.matches ? 'ArrowRight' : 'ArrowDown';
      let target;
      switch (event.key) {
        case previous: target = (index + tabs.length - 1) % tabs.length; break;
        case next: target = (index + 1) % tabs.length; break;
        case 'Home': target = 0; break;
        case 'End': target = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      selectPanel(target);
      tabs[target].focus();
    });
  });
  setOrientation();
  compactNavigation.addEventListener('change', setOrientation);

  const delivery = section.querySelector('.xp-delivery');
  delivery.addEventListener('toggle', () => {
    delivery.querySelector('.xp-disclosure').textContent = delivery.open ? 'Cerrar entrega' : 'Ver entrega';
  });

  const ticketButton = section.querySelector('#xp-ticket-button');
  ticketButton.addEventListener('click', () => {
    section.querySelector('#xp-ticket-feedback').textContent =
      'Ticket de ejemplo AY-024 abierto. Consulta sobre quién autoriza los adicionales, vinculada al prototipo y asignada al equipo de diseño.';
    ticketButton.textContent = 'Consulta registrada';
    ticketButton.setAttribute('aria-disabled', 'true');
  }, { once: true });

  const swapButton = section.querySelector('#xp-swap-button');
  const keepButton = section.querySelector('#xp-keep-button');
  const swapFeedback = section.querySelector('#xp-swap-feedback');
  const reviewDate = section.querySelector('#xp-review-date');
  const initialDate = reviewDate.textContent;

  swapButton.addEventListener('click', () => {
    if (swapButton.getAttribute('aria-disabled') === 'true') return;
    swapButton.setAttribute('aria-disabled', 'true');
    swapButton.textContent = 'Sustitución confirmada';
    keepButton.textContent = 'Restablecer el ejemplo';
    reviewDate.textContent = '13 de agosto';
    swapFeedback.textContent =
      'En esta fase se construirá la aprobación de adicionales. El reporte queda fuera de la fase. El presupuesto se mantiene y la nueva revisión figura en Mi proyecto.';
  });
  keepButton.addEventListener('click', () => {
    swapButton.removeAttribute('aria-disabled');
    swapButton.textContent = 'Confirmar sustitución';
    keepButton.textContent = 'Conservar el reporte';
    reviewDate.textContent = initialDate;
    swapFeedback.textContent =
      'La fase conserva el reporte semanal, el presupuesto acordado y la revisión del 12 de agosto.';
  });

  const practiceButton = section.querySelector('#xp-practice-button');
  const resetButton = section.querySelector('#xp-reset-button');
  const practiceState = section.querySelector('#xp-practice-state');
  const practiceFeedback = section.querySelector('#xp-practice-feedback');
  const initialPracticeState = practiceState.textContent;

  practiceButton.addEventListener('click', () => {
    if (practiceButton.getAttribute('aria-disabled') === 'true') return;
    practiceState.textContent = 'Visita programada';
    practiceState.classList.add('is-scheduled');
    practiceFeedback.textContent = 'La visita quedó programada en la copia. La orden de referencia sigue por programar.';
    practiceButton.setAttribute('aria-disabled', 'true');
    resetButton.disabled = false;
  });
  resetButton.addEventListener('click', () => {
    practiceState.textContent = initialPracticeState;
    practiceState.classList.remove('is-scheduled');
    practiceFeedback.textContent = 'La copia de práctica ha vuelto a su estado inicial.';
    practiceButton.removeAttribute('aria-disabled');
    practiceButton.focus();
    resetButton.disabled = true;
  });

  selectPanel(0);
  navigation.hidden = false;
  section.querySelectorAll('.xp-tools').forEach(toolbar => { toolbar.hidden = false; });
})();
