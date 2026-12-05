import { clamp } from "../timeline.mjs";

export function inkTransition(host, file, asset, phase) {
  host.hidden = !file || phase < .65 || phase >= 1;
  if (host.hidden) return;
  const t = clamp((phase - .65) / .35);
  host.style.maskImage = 'url("' + asset(file) + '")';
  host.style.opacity = .66 * Math.sin(Math.PI * t);
  host.style.transform = 'scale(' + (1 + t * .32) + ')';
}
