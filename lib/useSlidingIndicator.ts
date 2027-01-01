import { useLayoutEffect, type RefObject } from "react";

type IndicatorOptions = {
    listRef: RefObject<HTMLUListElement | null>;
    indicatorRef: RefObject<HTMLSpanElement | null>;
    index: number | null;
    /** Leaves the highlight alone while something else, such as a drag, moves it. */
    paused?: boolean;
};

/** Moves a highlight behind one item of a list, or fades it out when index is null. */
export function useSlidingIndicator({ listRef, indicatorRef, index, paused = false }: IndicatorOptions) {
    useLayoutEffect(() => {
        if (paused) return;
        const list = listRef.current;
        const indicator = indicatorRef.current;
        if (!list || !indicator) return;

        function updateIndicator() {
            const item = index === null ? null : list?.children[index];
            if (!indicator) return;
            if (!(item instanceof HTMLElement) || !item.offsetWidth) {
                indicator.style.opacity = "0";
                return;
            }

            // Appear in place the first time instead of sliding in from the corner.
            const firstPlacement = !indicator.style.width;
            if (firstPlacement) indicator.style.transition = "none";
            indicator.style.width = `${item.offsetWidth}px`;
            indicator.style.height = `${item.offsetHeight}px`;
            // Not transform: a CSS scale on the highlight would multiply the offset.
            indicator.style.translate = `${item.offsetLeft}px ${item.offsetTop}px`;
            indicator.style.opacity = "1";
            if (firstPlacement) {
                indicator.getBoundingClientRect();
                indicator.style.transition = "";
            }
        }

        updateIndicator();
        const observer = new ResizeObserver(updateIndicator);
        observer.observe(list);
        return () => observer.disconnect();
    }, [listRef, indicatorRef, index, paused]);
}
