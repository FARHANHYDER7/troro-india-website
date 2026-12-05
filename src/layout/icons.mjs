// The icon sprite, included once per page. Use an icon with <svg><use href="#name"/></svg>.
import { raw } from '../lib/html.mjs';

export const icons = () => raw(`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="go" viewBox="0 0 16 16"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
  <symbol id="chev" viewBox="0 0 12 12"><path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="down" viewBox="0 0 10 10"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></symbol>
  <symbol id="x" viewBox="0 0 12 12"><path d="M1 1l10 10M11 1 1 11" fill="none" stroke="currentColor" stroke-width="1.4"/></symbol>
  <symbol id="pinico" viewBox="0 0 16 16"><path d="M8 15s5-4.4 5-8.3A5 5 0 0 0 3 6.7C3 10.6 8 15 8 15Z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="6.7" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/></symbol>
  <symbol id="playico" viewBox="0 0 18 18"><rect x="1.5" y="3.5" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="m12.5 7.5 4-2.5v8l-4-2.5" fill="none" stroke="currentColor" stroke-width="1.3"/></symbol>
  <symbol id="drop" viewBox="0 0 18 18"><path d="M9 2S4 7.6 4 11a5 5 0 0 0 10 0c0-3.4-5-9-5-9Z" fill="none" stroke="currentColor" stroke-width="1.3"/></symbol>
  <symbol id="stretch" viewBox="0 0 18 18"><path d="M2 9h14M5 6 2 9l3 3M13 6l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.3"/></symbol>
  <symbol id="sun" viewBox="0 0 18 18"><g fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="9" cy="9" r="3.2"/><path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.7 3.7l1.4 1.4M12.9 12.9l1.4 1.4M3.7 14.3l1.4-1.4M12.9 5.1l1.4-1.4"/></g></symbol>
  <symbol id="i-map" viewBox="0 0 20 20"><path d="M2.5 5.4 7.3 3.3l5.4 2.1 4.8-2.1v11.3l-4.8 2.1-5.4-2.1-4.8 2.1ZM7.3 3.3v11.3M12.7 5.4v11.3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
  <symbol id="i-ig" viewBox="0 0 20 20"><rect x="3" y="3" width="14" height="14" rx="4.2" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="10" cy="10" r="3.3" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="14.1" cy="5.9" r="1" fill="currentColor"/></symbol>
  <symbol id="i-yt" viewBox="0 0 20 20"><rect x="2" y="4.6" width="16" height="10.8" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8.4 7.6v4.8l4.1-2.4Z" fill="currentColor"/></symbol>
  <symbol id="i-star" viewBox="0 0 20 20"><path d="m10 2.6 2.3 4.7 5.1.7-3.7 3.6.9 5.1L10 14.3l-4.6 2.4.9-5.1-3.7-3.6 5.1-.7Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
  <symbol id="i-fb" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M10.9 17.6v-6h1.9l.3-2.1h-2.2V8.3c0-.6.2-1 1-1h1.2V5.4a14 14 0 0 0-1.7-.1c-1.7 0-2.8 1-2.8 2.8v1.4H6.8v2.1h1.8v6Z" fill="currentColor"/></symbol>
  <symbol id="i-wa" viewBox="0 0 20 20"><path d="m3.3 16.7.95-3.3a7 7 0 1 1 2.5 2.4Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M7.7 6.7c.3-.3.7-.3.9.1l.6 1.3c.1.3.1.5-.1.7l-.5.5c.5 1 1.3 1.8 2.3 2.3l.5-.5c.2-.2.4-.2.7-.1l1.3.6c.4.2.4.6.1.9-.6.6-1.5.8-2.4.4a8 8 0 0 1-3.9-3.9c-.4-.9-.2-1.8.5-2.3Z" fill="currentColor"/></symbol>
  <symbol id="i-call" viewBox="0 0 20 20"><path d="M5.6 2.8h2.2l1.1 3.4-1.6 1.1a9.3 9.3 0 0 0 5.4 5.4l1.1-1.6 3.4 1.1v2.2a1.7 1.7 0 0 1-1.8 1.7C9 15.6 4.4 11 3.9 4.6a1.7 1.7 0 0 1 1.7-1.8Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
  <symbol id="i-web" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 10h15M10 2.5c2 2 3.1 4.6 3.1 7.5s-1.1 5.5-3.1 7.5C8 15.5 6.9 12.9 6.9 10S8 4.5 10 2.5Z" fill="none" stroke="currentColor" stroke-width="1.4"/></symbol>
</svg>`);
