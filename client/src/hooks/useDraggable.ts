import { useCallback, useEffect, useRef, useState } from "react";
import type { Vec2 } from "@/types";

/** Drag hook for Window titlebar (transform-based; no layout shifts). */
export function useDraggable(params: {
  initial: Vec2;
  disabled?: boolean;
  onChange?: (pos: Vec2) => void;
}) {
  const { initial, disabled, onChange } = params;

  const [position, setPosition] = useState<Vec2>(initial);
  const draggingRef = useRef(false);
  const originRef = useRef<{ pointer: Vec2; start: Vec2 } | null>(null);

  useEffect(() => {
    // Don't sync from props while dragging - would reset the drag!
    if (draggingRef.current) return;
    setPosition(initial);
  }, [initial.x, initial.y]);

  /** Start drag. */
  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (disabled) return;
      e.stopPropagation();
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      draggingRef.current = true;
      originRef.current = {
        pointer: { x: e.clientX, y: e.clientY },
        start: position,
      };
    },
    [disabled, position],
  );

  /** Drag move. */
  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!draggingRef.current || !originRef.current) return;
      e.preventDefault();
      e.stopPropagation();
      const dx = e.clientX - originRef.current.pointer.x;
      const dy = e.clientY - originRef.current.pointer.y;
      const next = { x: originRef.current.start.x + dx, y: originRef.current.start.y + dy };
      setPosition(next);
      onChange?.(next);
    },
    [onChange],
  );

  /** End drag. */
  const onPointerUp = useCallback((e: React.PointerEvent) => {
    if (draggingRef.current) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }
    draggingRef.current = false;
    originRef.current = null;
  }, []);

  return { position, setPosition, dragging: draggingRef, handlers: { onPointerDown, onPointerMove, onPointerUp } };
}
