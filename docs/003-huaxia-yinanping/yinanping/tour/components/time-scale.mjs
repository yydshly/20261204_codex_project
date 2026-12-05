export function timeScale(host, module) {
  host.replaceChildren();
  host.className = "tour-module tour-time-scale";
  const duration = document.createElement("strong");
  duration.textContent = module.span;
  const ticks = document.createElement("ol");
  module.ticks.forEach(item => {
    const tick = document.createElement("li");
    const when = document.createElement("time");
    when.textContent = item.label;
    const description = document.createElement("span");
    description.textContent = item.event;
    tick.style.setProperty("--at", item.position + "%");
    tick.append(when, description);
    ticks.append(tick);
  });
  host.append(duration, ticks);
}
