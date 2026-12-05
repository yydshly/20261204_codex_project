import { clamp } from "../timeline.mjs";

export function silhouette(host, layers, asset, phase) {
  host.hidden = !layers?.length;
  if (host.hidden) return;
  const values = [.82, .95, 1.04];
  const key=layers.join("/");
  if (host.dataset.images !== key) {
    host.dataset.images=key;
    host.replaceChildren();
    layers.forEach((file, index) => {
      const img = document.createElement("img");
      img.alt = "";
      img.src = asset(file);
      img.style.setProperty("--layer-scale", values[index]);
      host.append(img);
    });
  }
  [...host.children].forEach((img,index)=>img.style.setProperty("--layer-shift",((phase-.5)*(index+1)*9)+"px"));
  host.style.opacity = 1 - clamp((phase - .71) / .29);
}
