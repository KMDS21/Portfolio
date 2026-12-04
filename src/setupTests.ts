// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// jsdom has no 2D canvas: getContext() returns null and logs a "Not implemented" error on
// every call. Stub it once so components that draw (the December snow) stay quiet.
if (typeof HTMLCanvasElement !== 'undefined') {
  (HTMLCanvasElement.prototype as unknown as { getContext: () => null }).getContext = () =>
    null;
}

// jsdom does not implement IntersectionObserver, which framer-motion's
// `whileInView` uses. Provide a minimal stub so components can render.
if (!('IntersectionObserver' in globalThis)) {
  class IntersectionObserverStub implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = '0px';
    readonly thresholds: readonly number[] = [];

    constructor(private readonly callback: IntersectionObserverCallback) {}

    observe(target: Element): void {
      // Immediately report the element as visible so `whileInView` resolves.
      this.callback(
        [
          {
            target,
            isIntersecting: true,
            intersectionRatio: 1,
            time: 0,
            boundingClientRect: target.getBoundingClientRect(),
            intersectionRect: target.getBoundingClientRect(),
            rootBounds: target.getBoundingClientRect(),
          } as IntersectionObserverEntry,
        ],
        this
      );
    }

    unobserve(): void {}
    disconnect(): void {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).IntersectionObserver = IntersectionObserverStub;
}
