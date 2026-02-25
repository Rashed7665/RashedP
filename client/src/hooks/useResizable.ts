import { useCallback, useEffect, useRef, useState } from "react";
import type { WindowSize } from "@/types";

/** Resize hook for Window bottom-right handle. */
export function useResizable(params: {
  initial: WindowSize;
  disabled?: boolean;
  min?: WindowSize;
  onChange?: (size: WindowSize) => void;
}) {
  const { initial, disabled, min, onChange } = params;

  const [size, setSize] = useState<WindowSize>(initial);
  const resizingRef = useRef(false);
  const originRef = useRef<{ pointer: { x: number; y: number }; start: WindowSize } | null>(null);

  useEffect(() => {
    setSize(initial);
  }, [initial.width, initial.height]);

  /** Start resize. */
  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (disabled) return;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      resizingRef.current = true;
      originRef.current = { pointer: { x: e.clientX, y: e.clientY }, start: size };
      e.stopPropagation();
    },
    [disabled, size],
  );

  /** Resize move. */
  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!resizingRef.current || !originRef.current) return;
      const dx = e.clientX - originRef.current.pointer.x;
      const dy = e.clientY - originRef.current.pointer.y;
      const next = {
        width: Math.max(min?.width ?? 320, originRef.current.start.width + dx),
        height: Math.max(min?.height ?? 240, originRef.current.start.height + dy),
      };
      setSize(next);
      onChange?.(next);
    },
    [min?.height, min?.width, onChange],
  );

  /** End resize. */
  const onPointerUp = useCallback(() => {
    resizingRef.current = false;
    originRef.current = null;
  }, []);

  return { size, setSize, resizing: resizingRef, handlers: { onPointerDown, onPointerMove, onPointerUp } };
}
