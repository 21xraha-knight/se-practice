// Wiring only: reads the form, calls the logic, hands the result to the view.
import { EVENTS } from './events.js';
import { createStore, reserve } from './logic.js';
import { renderResult, renderRemaining } from './view.js';

const store = createStore(EVENTS);
const form = document.getElementById('form');
const box = document.getElementById('result');
const list = document.getElementById('remaining');
const select = document.getElementById('eventId');

for (const [id, ev] of Object.entries(EVENTS)) {
  const o = document.createElement('option');
  o.value = id;
  o.textContent = `${id} - ${ev.name}`;
  select.appendChild(o);
}
renderRemaining(list, store);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const result = reserve(store, {
    eventId: select.value,
    studentId: document.getElementById('studentId').value,
    seats: document.getElementById('seats').value,
  });
  renderResult(box, result);
  renderRemaining(list, store);
});
