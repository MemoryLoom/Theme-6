/** Tiny event bus: scenes subscribe to the moment the guest steps past the intro screen. */
const EVENT = 'invitation:entered';
let entered = false;

export function emitEntered() {
  entered = true;
  window.dispatchEvent(new Event(EVENT));
}

export function onEntered(cb: () => void) {
  if (entered) {
    cb();
    return () => {};
  }
  window.addEventListener(EVENT, cb, { once: true });
  return () => window.removeEventListener(EVENT, cb);
}
