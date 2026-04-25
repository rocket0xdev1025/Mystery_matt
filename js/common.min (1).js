import { i as p } from "./lenis.min.js";
import { i as v } from "./copyButton.min.js";
const h = 767.98;
function b() {
  const e = navigator.userAgent;
  return (
    /Safari/i.test(e) &&
    !/Chrome/i.test(e) &&
    !/Chromium/i.test(e) &&
    !/Android/i.test(e)
  );
}
const r = {
  isTouch: "ontouchstart" in window || navigator.maxTouchPoints > 0,
  hasHover: window.matchMedia("(hover: hover)").matches,
  isMobileWidth: window.matchMedia(`(max-width: ${h}px)`).matches,
  isSafari: b(),
};
function u() {
  const e = document.documentElement;
  r.isTouch
    ? e.setAttribute("data-fls-touch", "")
    : e.removeAttribute("data-fls-touch"),
    r.hasHover
      ? e.setAttribute("data-fls-has-hover", "")
      : e.removeAttribute("data-fls-has-hover"),
    r.isMobileWidth
      ? e.setAttribute("data-fls-mobile-width", "")
      : e.removeAttribute("data-fls-mobile-width"),
    r.isSafari
      ? e.setAttribute("data-fls-safari", "")
      : e.removeAttribute("data-fls-safari");
}
function w() {
  const e = window.matchMedia(`(max-width: ${h}px)`),
    o = window.matchMedia("(hover: hover)");
  function t() {
    (r.isMobileWidth = e.matches), (r.hasHover = o.matches), u();
  }
  u(), e.addEventListener("change", t), o.addEventListener("change", t);
}
function A() {
  document.documentElement.hasAttribute("data-fls-preloader-loading") ||
    window.addEventListener("load", function () {
      setTimeout(function () {
        document.documentElement.setAttribute("data-fls-loaded", "");
      }, 0);
    });
}
function k() {
  if (location.hash) return location.hash.replace("#", "");
}
let E = (e, o = 500, t = 0) => {
    e.classList.contains("--slide") ||
      (e.classList.add("--slide"),
      (e.style.transitionProperty = "height, margin, padding"),
      (e.style.transitionDuration = o + "ms"),
      (e.style.height = `${e.offsetHeight}px`),
      e.offsetHeight,
      (e.style.overflow = "hidden"),
      (e.style.height = t ? `${t}px` : "0px"),
      (e.style.paddingTop = 0),
      (e.style.paddingBottom = 0),
      (e.style.marginTop = 0),
      (e.style.marginBottom = 0),
      window.setTimeout(() => {
        (e.hidden = !t),
          t || e.style.removeProperty("height"),
          e.style.removeProperty("padding-top"),
          e.style.removeProperty("padding-bottom"),
          e.style.removeProperty("margin-top"),
          e.style.removeProperty("margin-bottom"),
          t || e.style.removeProperty("overflow"),
          e.style.removeProperty("transition-duration"),
          e.style.removeProperty("transition-property"),
          e.classList.remove("--slide"),
          document.dispatchEvent(
            new CustomEvent("slideUpDone", { detail: { target: e } })
          );
      }, o));
  },
  P = (e, o = 500, t = 0) => {
    if (!e.classList.contains("--slide")) {
      e.classList.add("--slide"),
        (e.hidden = e.hidden ? !1 : null),
        t && e.style.removeProperty("height");
      let d = e.offsetHeight;
      (e.style.overflow = "hidden"),
        (e.style.height = t ? `${t}px` : "0px"),
        (e.style.paddingTop = 0),
        (e.style.paddingBottom = 0),
        (e.style.marginTop = 0),
        (e.style.marginBottom = 0),
        e.offsetHeight,
        (e.style.transitionProperty = "height, margin, padding"),
        (e.style.transitionDuration = o + "ms"),
        (e.style.height = d + "px"),
        e.style.removeProperty("padding-top"),
        e.style.removeProperty("padding-bottom"),
        e.style.removeProperty("margin-top"),
        e.style.removeProperty("margin-bottom"),
        window.setTimeout(() => {
          e.style.removeProperty("height"),
            e.style.removeProperty("overflow"),
            e.style.removeProperty("transition-duration"),
            e.style.removeProperty("transition-property"),
            e.classList.remove("--slide"),
            document.dispatchEvent(
              new CustomEvent("slideDownDone", { detail: { target: e } })
            );
        }, o);
    }
  },
  B = (e, o = 500) => (e.hidden ? P(e, o) : E(e, o)),
  a = !0,
  M = (e = 500) => {
    document.documentElement.hasAttribute("data-fls-scrolllock") ? y(e) : L(e);
  },
  y = (e = 500) => {
    if (a) {
      const o = document.querySelectorAll("[data-fls-lp]");
      setTimeout(() => {
        o.forEach((t) => {
          t.style.paddingRight = "";
        }),
          (document.body.style.paddingRight = ""),
          document.documentElement.removeAttribute("data-fls-scrolllock");
      }, e),
        (a = !1),
        setTimeout(function () {
          a = !0;
        }, e);
    }
  },
  L = (e = 500) => {
    if (a) {
      const o = document.querySelectorAll("[data-fls-lp]"),
        t = window.innerWidth - document.body.offsetWidth + "px";
      o.forEach((d) => {
        d.style.paddingRight = t;
      }),
        (document.body.style.paddingRight = t),
        document.documentElement.setAttribute("data-fls-scrolllock", ""),
        (a = !1),
        setTimeout(function () {
          a = !0;
        }, e);
    }
  };
function H(e) {
  return e.filter((o, t, d) => d.indexOf(o) === t);
}
function S(e, o) {
  const t = Array.from(e)
    .filter((i) => i.dataset[o])
    .map((i) => {
      const [s, n = "max"] = i.dataset[o].split(",");
      return { value: s, type: n, item: i };
    });
  if (t.length === 0) return [];
  const d = t.map(({ value: i, type: s }) => `(${s}-width: ${i}px),${i},${s}`);
  return [...new Set(d)].map((i) => {
    const [s, n, l] = i.split(","),
      f = window.matchMedia(s);
    return {
      itemsArray: t.filter((m) => m.value === n && m.type === l),
      matchMedia: f,
    };
  });
}
const D = (e, o = !1, t = 500, d = 0) => {
  const c = document.querySelector(e);
  if (c) {
    let i = "",
      s = 0;
    if (o) {
      i = "header.header";
      const l = document.querySelector(i);
      l.classList.contains("--header-scroll")
        ? (s = l.offsetHeight)
        : ((l.style.cssText = "transition-duration: 0s;"),
          l.classList.add("--header-scroll"),
          (s = l.offsetHeight),
          l.classList.remove("--header-scroll"),
          setTimeout(() => {
            l.style.cssText = "";
          }, 0));
    }
    document.documentElement.hasAttribute("data-fls-menu-open") &&
      (y(), document.documentElement.removeAttribute("data-fls-menu-open"));
    let n = c.getBoundingClientRect().top + scrollY;
    (n = s ? n - s : n),
      (n = d ? n - d : n),
      window.scrollTo({ top: n, behavior: "smooth" });
  }
};
A();
document.addEventListener("DOMContentLoaded", () => {
  w(), p(), v();
});
export {
  E as a,
  M as b,
  a as c,
  S as d,
  y as e,
  k as f,
  D as g,
  B as s,
  H as u,
};
