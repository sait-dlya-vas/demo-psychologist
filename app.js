const dialog = document.querySelector('dialog');
const form = document.querySelector('#booking');
const format = document.querySelector('#format');
const status = form.querySelector('[role="status"]');

if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-book]').forEach((trigger) => {
    trigger.hidden = false;
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      form.reset();
      status.textContent = '';
      dialog.showModal();
    });
  });

  format.addEventListener('change', () => {
    status.textContent = '';
  });

  form.addEventListener('submit', (event) => {
    if (event.submitter?.value === 'close') return;
    event.preventDefault();
    status.textContent = 'Формат выбран: «' + format.value + '». Это демо, запись не отправлена.';
  });
}
