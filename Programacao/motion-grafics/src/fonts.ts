import '@fontsource-variable/unbounded/wght.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/600.css';
import {continueRender, delayRender} from 'remotion';

const faces = [
  "400 80px 'Unbounded Variable'",
  "700 80px 'Unbounded Variable'",
  "800 80px 'Unbounded Variable'",
  "900 80px 'Unbounded Variable'",
  "500 80px 'Space Grotesk'",
  "700 80px 'Space Grotesk'",
  "400 80px 'Instrument Serif'",
  "italic 400 80px 'Instrument Serif'",
  "400 80px 'JetBrains Mono'",
  "600 80px 'JetBrains Mono'",
];

const handle = delayRender('Loading fonts');
export const fontsReady: Promise<void> = Promise.all(faces.map((f) => document.fonts.load(f, 'AÁÇÍÓÃÊ09%')))
  .catch((err) => console.error('Font loading failed', err))
  .then(() => continueRender(handle));
