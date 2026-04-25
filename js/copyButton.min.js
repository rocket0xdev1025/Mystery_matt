function l() {
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-copy-button]");
    if (!t) return;
    const a = t.dataset.copyTarget || "#copyValue",
      o = document.querySelector(a)?.textContent?.trim();
    if (o)
      try {
        navigator.clipboard && window.isSecureContext
          ? await navigator.clipboard.writeText(o)
          : n(o),
          alert("Copied successfully");
      } catch (r) {
        console.error("Error copying address:", r),
          alert("Failed to copy. Please try again.");
      }
  });
}
function n(e) {
  const t = document.createElement("textarea");
  (t.value = e),
    t.setAttribute("readonly", ""),
    (t.style.position = "absolute"),
    (t.style.left = "-9999px"),
    document.body.appendChild(t),
    t.select(),
    document.execCommand("copy"),
    document.body.removeChild(t);
}
export { l as i };
