import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";

const holdDelay = 160;
const slideThreshold = 6;
// Letting go this far above or below the list cancels, so a slide can be undone.
const cancelDistance = 72;

type SlideOptions = {
    listRef: RefObject<HTMLUListElement | null>;
    indicatorRef: RefObject<HTMLSpanElement | null>;
    onSelect: (index: number) => void;
};

/**
 * Press and hold, or slide sideways, to drag the highlight along a list; release
 * to select the item beneath it. Plain taps are left to the items themselves.
 */
export function useSlideToSelect({ listRef, indicatorRef, onSelect }: SlideOptions) {
    const [sliding, setSliding] = useState(false);
    const [slideIndex, setSlideIndex] = useState<number | null>(null);
    const gesture = useRef<{ pointerId: number; startX: number; x: number; y: number; active: boolean } | null>(null);
    const holdTimer = useRef(0);
    const suppressClick = useRef(false);

    useEffect(() => () => window.clearTimeout(holdTimer.current), []);

    /** Moves the highlight under the finger and returns the item it covers. */
    function follow(x: number, y: number) {
        const list = listRef.current;
        const indicator = indicatorRef.current;
        if (!list || !indicator) return null;

        const bounds = list.getBoundingClientRect();
        if (y < bounds.top - cancelDistance || y > bounds.bottom + cancelDistance) return null;

        // The bar is scaled while pressed, so convert back to layout pixels.
        const localX = (x - bounds.left) * (list.offsetWidth / bounds.width);
        const items = Array.from(list.children) as HTMLElement[];
        const found = items.findIndex((item) => localX < item.offsetLeft + item.offsetWidth);
        const index = found === -1 ? items.length - 1 : found;
        const width = items[index].offsetWidth;
        const left = Math.min(Math.max(localX - width / 2, 0), list.offsetWidth - width);

        indicator.style.width = `${width}px`;
        indicator.style.translate = `${left}px 0px`;
        return index;
    }

    function startSliding() {
        const current = gesture.current;
        if (!current || current.active) return;
        window.clearTimeout(holdTimer.current);
        current.active = true;
        suppressClick.current = true;
        listRef.current?.setPointerCapture(current.pointerId);
        setSliding(true);
        setSlideIndex(follow(current.x, current.y));
    }

    function finish(event: PointerEvent, select: boolean) {
        const current = gesture.current;
        if (!current || current.pointerId !== event.pointerId) return;
        window.clearTimeout(holdTimer.current);
        gesture.current = null;
        if (!current.active) return;

        const index = select ? follow(event.clientX, event.clientY) : null;
        setSliding(false);
        setSlideIndex(null);
        if (index !== null) onSelect(index);
    }

    const handlers = {
        onPointerDown(event: PointerEvent) {
            if (!event.isPrimary || event.button !== 0) return;
            suppressClick.current = false;
            gesture.current = { pointerId: event.pointerId, startX: event.clientX, x: event.clientX, y: event.clientY, active: false };
            window.clearTimeout(holdTimer.current);
            holdTimer.current = window.setTimeout(startSliding, holdDelay);
        },
        onPointerMove(event: PointerEvent) {
            const current = gesture.current;
            if (!current || current.pointerId !== event.pointerId) return;
            current.x = event.clientX;
            current.y = event.clientY;
            if (current.active) setSlideIndex(follow(current.x, current.y));
            else if (Math.abs(current.x - current.startX) > slideThreshold) startSliding();
        },
        onPointerUp: (event: PointerEvent) => finish(event, true),
        onPointerCancel: (event: PointerEvent) => finish(event, false),
        onClickCapture(event: MouseEvent) {
            // Drop the browser's own click after a slide; keyboard (detail 0) and
            // scripted clicks still go through.
            if (!suppressClick.current || !event.nativeEvent.isTrusted || event.detail === 0) return;
            suppressClick.current = false;
            event.preventDefault();
            event.stopPropagation();
        },
        onContextMenu(event: MouseEvent) {
            // A long press would otherwise open the browser's link menu.
            if (gesture.current) event.preventDefault();
        },
    };

    return { sliding, slideIndex, handlers };
}
