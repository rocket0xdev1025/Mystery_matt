function x(r, t, e) {
  return Math.max(r, Math.min(t, e));
}
class Y {
  advance(t) {
    if (!this.isRunning) return;
    let e = !1;
    if (this.lerp)
      (this.value =
        ((i = this.value),
        (s = this.to),
        (o = 60 * this.lerp),
        (h = t),
        (function (l, n, c) {
          return (1 - c) * l + c * n;
        })(i, s, 1 - Math.exp(-o * h)))),
        Math.round(this.value) === this.to &&
          ((this.value = this.to), (e = !0));
    else {
      this.currentTime += t;
      const l = x(0, this.currentTime / this.duration, 1);
      e = l >= 1;
      const n = e ? 1 : this.easing(l);
      this.value = this.from + (this.to - this.from) * n;
    }
    var i, s, o, h;
    this.onUpdate?.(this.value, e), e && this.stop();
  }
  stop() {
    this.isRunning = !1;
  }
  fromTo(
    t,
    e,
    {
      lerp: i = 0.1,
      duration: s = 1,
      easing: o = (n) => n,
      onStart: h,
      onUpdate: l,
    }
  ) {
    (this.from = this.value = t),
      (this.to = e),
      (this.lerp = i),
      (this.duration = s),
      (this.easing = o),
      (this.currentTime = 0),
      (this.isRunning = !0),
      h?.(),
      (this.onUpdate = l);
  }
}
class q {
  constructor({
    wrapper: t,
    content: e,
    autoResize: i = !0,
    debounce: s = 250,
  } = {}) {
    (this.wrapper = t),
      (this.content = e),
      i &&
        ((this.debouncedResize = (function (o, h) {
          let l;
          return function () {
            let n = arguments,
              c = this;
            clearTimeout(l),
              (l = setTimeout(function () {
                o.apply(c, n);
              }, h));
          };
        })(this.resize, s)),
        this.wrapper === window
          ? window.addEventListener("resize", this.debouncedResize, !1)
          : ((this.wrapperResizeObserver = new ResizeObserver(
              this.debouncedResize
            )),
            this.wrapperResizeObserver.observe(this.wrapper)),
        (this.contentResizeObserver = new ResizeObserver(this.debouncedResize)),
        this.contentResizeObserver.observe(this.content)),
      this.resize();
  }
  destroy() {
    this.wrapperResizeObserver?.disconnect(),
      this.contentResizeObserver?.disconnect(),
      window.removeEventListener("resize", this.debouncedResize, !1);
  }
  resize = () => {
    this.onWrapperResize(), this.onContentResize();
  };
  onWrapperResize = () => {
    this.wrapper === window
      ? ((this.width = window.innerWidth), (this.height = window.innerHeight))
      : ((this.width = this.wrapper.clientWidth),
        (this.height = this.wrapper.clientHeight));
  };
  onContentResize = () => {
    this.wrapper === window
      ? ((this.scrollHeight = this.content.scrollHeight),
        (this.scrollWidth = this.content.scrollWidth))
      : ((this.scrollHeight = this.wrapper.scrollHeight),
        (this.scrollWidth = this.wrapper.scrollWidth));
  };
  get limit() {
    return {
      x: this.scrollWidth - this.width,
      y: this.scrollHeight - this.height,
    };
  }
}
class H {
  constructor() {
    this.events = {};
  }
  emit(t, ...e) {
    let i = this.events[t] || [];
    for (let s = 0, o = i.length; s < o; s++) i[s](...e);
  }
  on(t, e) {
    return (
      this.events[t]?.push(e) || (this.events[t] = [e]),
      () => {
        this.events[t] = this.events[t]?.filter((i) => e !== i);
      }
    );
  }
  off(t, e) {
    this.events[t] = this.events[t]?.filter((i) => e !== i);
  }
  destroy() {
    this.events = {};
  }
}
const N = 100 / 6;
class F {
  constructor(t, { wheelMultiplier: e = 1, touchMultiplier: i = 1 }) {
    (this.element = t),
      (this.wheelMultiplier = e),
      (this.touchMultiplier = i),
      (this.touchStart = { x: null, y: null }),
      (this.emitter = new H()),
      window.addEventListener("resize", this.onWindowResize, !1),
      this.onWindowResize(),
      this.element.addEventListener("wheel", this.onWheel, { passive: !1 }),
      this.element.addEventListener("touchstart", this.onTouchStart, {
        passive: !1,
      }),
      this.element.addEventListener("touchmove", this.onTouchMove, {
        passive: !1,
      }),
      this.element.addEventListener("touchend", this.onTouchEnd, {
        passive: !1,
      });
  }
  on(t, e) {
    return this.emitter.on(t, e);
  }
  destroy() {
    this.emitter.destroy(),
      window.removeEventListener("resize", this.onWindowResize, !1),
      this.element.removeEventListener("wheel", this.onWheel, { passive: !1 }),
      this.element.removeEventListener("touchstart", this.onTouchStart, {
        passive: !1,
      }),
      this.element.removeEventListener("touchmove", this.onTouchMove, {
        passive: !1,
      }),
      this.element.removeEventListener("touchend", this.onTouchEnd, {
        passive: !1,
      });
  }
  onTouchStart = (t) => {
    const { clientX: e, clientY: i } = t.targetTouches ? t.targetTouches[0] : t;
    (this.touchStart.x = e),
      (this.touchStart.y = i),
      (this.lastDelta = { x: 0, y: 0 }),
      this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: t });
  };
  onTouchMove = (t) => {
    const { clientX: e, clientY: i } = t.targetTouches ? t.targetTouches[0] : t,
      s = -(e - this.touchStart.x) * this.touchMultiplier,
      o = -(i - this.touchStart.y) * this.touchMultiplier;
    (this.touchStart.x = e),
      (this.touchStart.y = i),
      (this.lastDelta = { x: s, y: o }),
      this.emitter.emit("scroll", { deltaX: s, deltaY: o, event: t });
  };
  onTouchEnd = (t) => {
    this.emitter.emit("scroll", {
      deltaX: this.lastDelta.x,
      deltaY: this.lastDelta.y,
      event: t,
    });
  };
  onWheel = (t) => {
    let { deltaX: e, deltaY: i, deltaMode: s } = t;
    (e *= s === 1 ? N : s === 2 ? this.windowWidth : 1),
      (i *= s === 1 ? N : s === 2 ? this.windowHeight : 1),
      (e *= this.wheelMultiplier),
      (i *= this.wheelMultiplier),
      this.emitter.emit("scroll", { deltaX: e, deltaY: i, event: t });
  };
  onWindowResize = () => {
    (this.windowWidth = window.innerWidth),
      (this.windowHeight = window.innerHeight);
  };
}
class U {
  constructor({
    wrapper: t = window,
    content: e = document.documentElement,
    wheelEventsTarget: i = t,
    eventsTarget: s = i,
    smoothWheel: o = !0,
    syncTouch: h = !1,
    syncTouchLerp: l = 0.075,
    touchInertiaMultiplier: n = 35,
    duration: c,
    easing: v = (u) => Math.min(1, 1.001 - Math.pow(2, -10 * u)),
    lerp: a = !c && 0.1,
    infinite: m = !1,
    orientation: S = "vertical",
    gestureOrientation: O = "vertical",
    touchMultiplier: b = 1,
    wheelMultiplier: M = 1,
    autoResize: R = !0,
    __experimental__naiveDimensions: C = !1,
  } = {}) {
    (this.__isSmooth = !1),
      (this.__isScrolling = !1),
      (this.__isStopped = !1),
      (this.__isLocked = !1),
      (this.onVirtualScroll = ({ deltaX: u, deltaY: g, event: d }) => {
        if (d.ctrlKey) return;
        const f = d.type.includes("touch"),
          W = d.type.includes("wheel");
        if (
          this.options.syncTouch &&
          f &&
          d.type === "touchstart" &&
          !this.isStopped &&
          !this.isLocked
        )
          return void this.reset();
        const D = u === 0 && g === 0,
          A =
            (this.options.gestureOrientation === "vertical" && g === 0) ||
            (this.options.gestureOrientation === "horizontal" && u === 0);
        if (D || A) return;
        let _ = d.composedPath();
        if (
          ((_ = _.slice(0, _.indexOf(this.rootElement))),
          _.find((p) => {
            var z, y, L, E, T;
            return (
              ((z = p.hasAttribute) === null || z === void 0
                ? void 0
                : z.call(p, "data-lenis-prevent")) ||
              (f &&
                ((y = p.hasAttribute) === null || y === void 0
                  ? void 0
                  : y.call(p, "data-lenis-prevent-touch"))) ||
              (W &&
                ((L = p.hasAttribute) === null || L === void 0
                  ? void 0
                  : L.call(p, "data-lenis-prevent-wheel"))) ||
              (((E = p.classList) === null || E === void 0
                ? void 0
                : E.contains("lenis")) &&
                !(
                  !((T = p.classList) === null || T === void 0) &&
                  T.contains("lenis-stopped")
                ))
            );
          }))
        )
          return;
        if (this.isStopped || this.isLocked) return void d.preventDefault();
        if (
          ((this.isSmooth =
            (this.options.syncTouch && f) || (this.options.smoothWheel && W)),
          !this.isSmooth)
        )
          return (this.isScrolling = !1), void this.animate.stop();
        d.preventDefault();
        let w = g;
        this.options.gestureOrientation === "both"
          ? (w = Math.abs(g) > Math.abs(u) ? g : u)
          : this.options.gestureOrientation === "horizontal" && (w = u);
        const X = f && this.options.syncTouch,
          k = f && d.type === "touchend" && Math.abs(w) > 5;
        k && (w = this.velocity * this.options.touchInertiaMultiplier),
          this.scrollTo(
            this.targetScroll + w,
            Object.assign(
              { programmatic: !1 },
              X
                ? { lerp: k ? this.options.syncTouchLerp : 1 }
                : {
                    lerp: this.options.lerp,
                    duration: this.options.duration,
                    easing: this.options.easing,
                  }
            )
          );
      }),
      (this.onNativeScroll = () => {
        if (!this.__preventNextScrollEvent && !this.isScrolling) {
          const u = this.animatedScroll;
          (this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.velocity = 0),
            (this.direction = Math.sign(this.animatedScroll - u)),
            this.emit();
        }
      }),
      (window.lenisVersion = "1.0.42"),
      (t !== document.documentElement && t !== document.body) || (t = window),
      (this.options = {
        wrapper: t,
        content: e,
        wheelEventsTarget: i,
        eventsTarget: s,
        smoothWheel: o,
        syncTouch: h,
        syncTouchLerp: l,
        touchInertiaMultiplier: n,
        duration: c,
        easing: v,
        lerp: a,
        infinite: m,
        gestureOrientation: O,
        orientation: S,
        touchMultiplier: b,
        wheelMultiplier: M,
        autoResize: R,
        __experimental__naiveDimensions: C,
      }),
      (this.animate = new Y()),
      (this.emitter = new H()),
      (this.dimensions = new q({ wrapper: t, content: e, autoResize: R })),
      this.toggleClassName("lenis", !0),
      (this.velocity = 0),
      (this.isLocked = !1),
      (this.isStopped = !1),
      (this.isSmooth = h || o),
      (this.isScrolling = !1),
      (this.targetScroll = this.animatedScroll = this.actualScroll),
      this.options.wrapper.addEventListener("scroll", this.onNativeScroll, !1),
      (this.virtualScroll = new F(s, {
        touchMultiplier: b,
        wheelMultiplier: M,
      })),
      this.virtualScroll.on("scroll", this.onVirtualScroll);
  }
  destroy() {
    this.emitter.destroy(),
      this.options.wrapper.removeEventListener(
        "scroll",
        this.onNativeScroll,
        !1
      ),
      this.virtualScroll.destroy(),
      this.dimensions.destroy(),
      this.toggleClassName("lenis", !1),
      this.toggleClassName("lenis-smooth", !1),
      this.toggleClassName("lenis-scrolling", !1),
      this.toggleClassName("lenis-stopped", !1),
      this.toggleClassName("lenis-locked", !1);
  }
  on(t, e) {
    return this.emitter.on(t, e);
  }
  off(t, e) {
    return this.emitter.off(t, e);
  }
  setScroll(t) {
    this.isHorizontal
      ? (this.rootElement.scrollLeft = t)
      : (this.rootElement.scrollTop = t);
  }
  resize() {
    this.dimensions.resize();
  }
  emit() {
    this.emitter.emit("scroll", this);
  }
  reset() {
    (this.isLocked = !1),
      (this.isScrolling = !1),
      (this.animatedScroll = this.targetScroll = this.actualScroll),
      (this.velocity = 0),
      this.animate.stop();
  }
  start() {
    this.isStopped && ((this.isStopped = !1), this.reset());
  }
  stop() {
    this.isStopped ||
      ((this.isStopped = !0), this.animate.stop(), this.reset());
  }
  raf(t) {
    const e = t - (this.time || t);
    (this.time = t), this.animate.advance(0.001 * e);
  }
  scrollTo(
    t,
    {
      offset: e = 0,
      immediate: i = !1,
      lock: s = !1,
      duration: o = this.options.duration,
      easing: h = this.options.easing,
      lerp: l = !o && this.options.lerp,
      onComplete: n,
      force: c = !1,
      programmatic: v = !0,
    } = {}
  ) {
    if ((!this.isStopped && !this.isLocked) || c) {
      if (["top", "left", "start"].includes(t)) t = 0;
      else if (["bottom", "right", "end"].includes(t)) t = this.limit;
      else {
        let a;
        if (
          (typeof t == "string"
            ? (a = document.querySelector(t))
            : t?.nodeType && (a = t),
          a)
        ) {
          if (this.options.wrapper !== window) {
            const S = this.options.wrapper.getBoundingClientRect();
            e -= this.isHorizontal ? S.left : S.top;
          }
          const m = a.getBoundingClientRect();
          t = (this.isHorizontal ? m.left : m.top) + this.animatedScroll;
        }
      }
      if (typeof t == "number") {
        if (
          ((t += e),
          (t = Math.round(t)),
          this.options.infinite
            ? v && (this.targetScroll = this.animatedScroll = this.scroll)
            : (t = x(0, t, this.limit)),
          i)
        )
          return (
            (this.animatedScroll = this.targetScroll = t),
            this.setScroll(this.scroll),
            this.reset(),
            void (n == null || n(this))
          );
        if (!v) {
          if (t === this.targetScroll) return;
          this.targetScroll = t;
        }
        this.animate.fromTo(this.animatedScroll, t, {
          duration: o,
          easing: h,
          lerp: l,
          onStart: () => {
            s && (this.isLocked = !0), (this.isScrolling = !0);
          },
          onUpdate: (a, m) => {
            (this.isScrolling = !0),
              (this.velocity = a - this.animatedScroll),
              (this.direction = Math.sign(this.velocity)),
              (this.animatedScroll = a),
              this.setScroll(this.scroll),
              v && (this.targetScroll = a),
              m || this.emit(),
              m &&
                (this.reset(),
                this.emit(),
                n?.(this),
                (this.__preventNextScrollEvent = !0),
                requestAnimationFrame(() => {
                  delete this.__preventNextScrollEvent;
                }));
          },
        });
      }
    }
  }
  get rootElement() {
    return this.options.wrapper === window
      ? document.documentElement
      : this.options.wrapper;
  }
  get limit() {
    return this.options.__experimental__naiveDimensions
      ? this.isHorizontal
        ? this.rootElement.scrollWidth - this.rootElement.clientWidth
        : this.rootElement.scrollHeight - this.rootElement.clientHeight
      : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
  }
  get isHorizontal() {
    return this.options.orientation === "horizontal";
  }
  get actualScroll() {
    return this.isHorizontal
      ? this.rootElement.scrollLeft
      : this.rootElement.scrollTop;
  }
  get scroll() {
    return this.options.infinite
      ? ((t = this.animatedScroll), (e = this.limit), ((t % e) + e) % e)
      : this.animatedScroll;
    var t, e;
  }
  get progress() {
    return this.limit === 0 ? 1 : this.scroll / this.limit;
  }
  get isSmooth() {
    return this.__isSmooth;
  }
  set isSmooth(t) {
    this.__isSmooth !== t &&
      ((this.__isSmooth = t), this.toggleClassName("lenis-smooth", t));
  }
  get isScrolling() {
    return this.__isScrolling;
  }
  set isScrolling(t) {
    this.__isScrolling !== t &&
      ((this.__isScrolling = t), this.toggleClassName("lenis-scrolling", t));
  }
  get isStopped() {
    return this.__isStopped;
  }
  set isStopped(t) {
    this.__isStopped !== t &&
      ((this.__isStopped = t), this.toggleClassName("lenis-stopped", t));
  }
  get isLocked() {
    return this.__isLocked;
  }
  set isLocked(t) {
    this.__isLocked !== t &&
      ((this.__isLocked = t), this.toggleClassName("lenis-locked", t));
  }
  get className() {
    let t = "lenis";
    return (
      this.isStopped && (t += " lenis-stopped"),
      this.isLocked && (t += " lenis-locked"),
      this.isScrolling && (t += " lenis-scrolling"),
      this.isSmooth && (t += " lenis-smooth"),
      t
    );
  }
  toggleClassName(t, e) {
    this.rootElement.classList.toggle(t, e),
      this.emitter.emit("className change", this);
  }
}
function V() {
  const r = new U({
    duration: 0.6,
    easing: (s) => 1 - Math.pow(1 - s, 3),
    smooth: !0,
  });
  function t(s) {
    r.raf(s), requestAnimationFrame(t);
  }
  requestAnimationFrame(t);
  function e() {
    document.documentElement.hasAttribute("data-fls-scrolllock")
      ? r.stop()
      : r.start();
  }
  return (
    e(),
    new MutationObserver((s) => {
      s.some((o) => o.attributeName === "data-fls-scrolllock") && e();
    }).observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-fls-scrolllock"],
    }),
    r
  );
}
export { V as i };
