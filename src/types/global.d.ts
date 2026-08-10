declare global {
  interface SplitTextInstance {
    lines: HTMLElement[];
    split(options?: { type?: string }): void;
  }

  type SplitTextConstructor = new (
    target: Element | string,
    options?: { type?: string }
  ) => SplitTextInstance;

  interface Window {
    gsap?: typeof import("gsap");
    SplitText?: SplitTextConstructor;
    ScrollTrigger?: unknown;
  }
}

export {};
