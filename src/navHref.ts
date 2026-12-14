export function navHref(hash: string) {
  if (["#hall-of-fame", "#certificates", "#appreciation-letters"].includes(hash)) {
    return "/" + hash.slice(1) + ".html";
  }
  return location.pathname === "/" ? hash : "/" + hash;
}
