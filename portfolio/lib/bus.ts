// Lets any section ask the console to open a system.
const NAME = "open-system";

export const openSystem = (id: string) => window.dispatchEvent(new CustomEvent(NAME, { detail: id }));

export function onOpenSystem(fn: (id: string) => void) {
  const h = (e: Event) => fn((e as CustomEvent<string>).detail);
  window.addEventListener(NAME, h);
  return () => window.removeEventListener(NAME, h);
}
