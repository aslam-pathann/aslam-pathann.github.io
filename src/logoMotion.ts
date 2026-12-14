import "./logoMotion.css";

const targets = ".profile-card,.call-sign,.hunt-links a,.cert-pic,.letter-preview,header a[href$='#home'],.site-footer a[href$='#home'],#contact a,.glass-card,.honor";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let frame = 0;
function track(event: PointerEvent) {
  if (reduced.matches || !(event.target instanceof Element)) return;
  const host = event.target.closest<HTMLElement>(targets);
  if (!host) return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const box = host.getBoundingClientRect();
    const x = (event.clientX-box.left)/box.width;
    const y = (event.clientY-box.top)/box.height;
    host.style.setProperty("--logo-pitch",((.5-y)*26).toFixed(1)+"deg");
    host.style.setProperty("--logo-yaw",((x-.5)*32).toFixed(1)+"deg");
  });
}
document.addEventListener("pointermove",track,{passive:true});
document.addEventListener("pointerdown",track,{passive:true});
