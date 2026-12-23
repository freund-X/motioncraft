// Smooothy (MIT) infinite slider with velocity-coupled parallax & drag-vs-click link safety
import Core, { damp } from "smooothy";
import gsap from "gsap";

export class ParallaxSpeedSlider extends Core {
  constructor(wrapper, config = {}) {
    super(wrapper, {
      infinite: true,
      snap: true,
      lerpFactor: 0.28,
      dragSensitivity: 0.005,
      snapStrength: 0.12,
      ...config,
    });
    this.parallaxEls = [...wrapper.querySelectorAll("[data-p]")];
    this.lerpedSpeed = 0;
    this.pointerStart = { x: 0, y: 0, t: 0 };

    // Prevent accidental <a> navigation when user drags the slider
    this._onPointerDown = (e) => {
      this.pointerStart = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    this._onClickCapture = (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      const dist = Math.hypot(e.clientX - this.pointerStart.x, e.clientY - this.pointerStart.y);
      const elapsed = performance.now() - this.pointerStart.t;
      if (dist > 8 || elapsed > 240) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    wrapper.addEventListener("pointerdown", this._onPointerDown, { passive: true });
    wrapper.addEventListener("click", this._onClickCapture, true);

    this._tick = () => this.update();
    gsap.ticker.add(this._tick);
  }

  onUpdate({ speed, deltaTime, parallaxValues }) {
    this.lerpedSpeed = damp(this.lerpedSpeed, speed, 5, deltaTime);
    this.parallaxEls.forEach((el, i) => {
      const base = (parallaxValues[i] ?? 0) * 14;
      const velocityLag = this.lerpedSpeed * 12;
      el.style.transform = `translate3d(${base + velocityLag}%, 0, 0) scale(1.15)`;
    });
  }

  destroy() {
    gsap.ticker.remove(this._tick);
    this.wrapper.removeEventListener("pointerdown", this._onPointerDown);
    this.wrapper.removeEventListener("click", this._onClickCapture, true);
    super.destroy();
  }
}
