"use strict";

const periods = [...document.querySelectorAll(".period-nav a")].map(link => ({
  link,
  node: document.getElementById(link.hash.slice(1)),
}));
let pending = false;

function markReadingPeriod() {
  pending = false;
  const threshold = Math.min(innerHeight / 3, 180);
  let current = periods[0];
  for (const period of periods) {
    if (period.node.getBoundingClientRect().top > threshold) break;
    current = period;
  }
  for (const period of periods) {
    if (period === current) period.link.setAttribute("aria-current", "location");
    else period.link.removeAttribute("aria-current");
  }
}

function onViewportChange() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(markReadingPeriod);
}

addEventListener("scroll", onViewportChange, {passive: true});
addEventListener("resize", onViewportChange);
addEventListener("pageshow", onViewportChange);
markReadingPeriod();
