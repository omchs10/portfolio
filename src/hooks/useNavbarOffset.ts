import { useEffect, useRef, useState } from "react";

export function useNavbarOffset(extraGapPx = 16) {
  const headerRef = useRef<HTMLElement | null>(null);
  const [navOffsetPx, setNavOffsetPx] = useState<number>(96);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const updateOffset = () => {
      const rect = headerEl.getBoundingClientRect();
      const computedHeight = Math.ceil(rect.height);
      const nextOffset = Math.max(computedHeight + extraGapPx, 64);

      setNavOffsetPx((prev) => {
        if (prev !== nextOffset) {
          console.debug("[NavbarOffset] Updated spacing", {
            headerHeight: computedHeight,
            extraGapPx,
            navOffsetPx: nextOffset,
            viewportWidth: window.innerWidth,
          });
        }
        return nextOffset;
      });

      // Keep anchor jumps aligned below the fixed header at any zoom level
      document.documentElement.style.scrollPaddingTop = `${nextOffset}px`;
      document.documentElement.style.setProperty("--nav-offset", `${nextOffset}px`);
    };

    updateOffset();

    const resizeObserver = new ResizeObserver(() => {
      updateOffset();
    });
    resizeObserver.observe(headerEl);

    window.addEventListener("resize", updateOffset);
    window.addEventListener("orientationchange", updateOffset);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateOffset).catch(() => {});
    }

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateOffset);
      window.removeEventListener("orientationchange", updateOffset);
    };
  }, [extraGapPx]);

  return { headerRef, navOffsetPx };
}