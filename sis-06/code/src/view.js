// User-facing output: turns a result into words, and puts them on the page as text.
export function messageFor(result) {
  const n = result.remaining;
  switch (result.reason) {
    case 'invalid_event': return 'Choose an event from the list.';
    case 'invalid_student': return 'Student ID must be 3 to 12 letters or digits.';
    case 'invalid_seats': return 'Choose 1 to 4 seats.';
    case 'duplicate': return 'You already have a reservation for this event.';
    case 'full': return n === 0 ? 'This event is full.' : `Only ${n} ${n === 1 ? 'seat' : 'seats'} left for this event.`;
    case 'accepted': return `Reserved ${result.seats} ${result.seats === 1 ? 'seat' : 'seats'}. ${n} left.`;
    default: return 'Something went wrong. Try again.';
  }
}

export function renderResult(box, result) {
  box.textContent = messageFor(result);
  box.hidden = false;
  box.dataset.reason = result.reason;
  box.className = result.accepted ? 'result ok' : 'result no';
}

export function renderRemaining(list, store) {
  list.textContent = '';
  for (const [id, ev] of Object.entries(store.events)) {
    const li = document.createElement('li');
    li.textContent = `${id} ${ev.name}: ${store.remaining[id]} of ${ev.capacity} seats left`;
    list.appendChild(li);
  }
}
