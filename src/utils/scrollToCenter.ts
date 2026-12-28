/** Centers an item in its scrolling list. Unlike scrollIntoView, the page itself stays put. */
export function scrollToCenter(item: HTMLElement | null, list: HTMLElement | null) {
  if (!item || !list) return;
  const itemBox = item.getBoundingClientRect();
  const listBox = list.getBoundingClientRect();
  list.scrollTo({
    top: list.scrollTop + itemBox.top - listBox.top - (listBox.height - itemBox.height) / 2,
    behavior: "instant",
  });
}
