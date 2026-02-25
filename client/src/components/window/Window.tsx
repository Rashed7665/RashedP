import React, { useCallback, useEffect, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Minus, X, Maximize2, Minimize2, GripHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDraggable } from "@/hooks/useDraggable";
import { useResizable } from "@/hooks/useResizable";

export interface WindowProps {
  id: string;
  title: string;
  icon: LucideIcon;
  iconColor: string;
  isOpen: boolean;
  isMinimized: boolean;
  isFocused: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  isMaximized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onMove: (pos: { x: number; y: number }) => void;
  onResize: (size: { width: number; height: number }) => void;
  children: React.ReactNode;
}

/** Core draggable/resizable window with focus + open/close animations. */
export const Window = React.memo(function Window(props: WindowProps) {
  const {
    title,
    icon: Icon,
    iconColor,
    isOpen,
    isMinimized,
    isFocused,
    position,
    size,
    isMaximized,
    zIndex,
    onClose,
    onMinimize,
    onMaximize,
    onFocus,
    onMove,
    onResize,
    children,
  } = props;

  const [closing, setClosing] = useState(false);
  const [glitchIn, setGlitchIn] = useState(false);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      setGlitchIn(true);
      const t = setTimeout(() => setGlitchIn(false), 320);
      return () => clearTimeout(t);
    }
    return;
  }, [isOpen, isMinimized]);

  const disabledDragResize = useMemo(() => !isOpen || isMinimized || isMaximized, [isOpen, isMinimized, isMaximized]);

  const drag = useDraggable({
    initial: position,
    disabled: disabledDragResize,
    onChange: onMove,
  });

  const resize = useResizable({
    initial: size,
    disabled: disabledDragResize,
    min: { width: 320, height: 240 },
    onChange: onResize,
  });

  useEffect(() => {
    // Only sync position when NOT dragging and NOT disabled
    if (disabledDragResize || drag.dragging.current) return;
    drag.setPosition(position);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [position.x, position.y, disabledDragResize]);

  useEffect(() => {
    // Don't sync size while resizing
    if (!disabledDragResize && !resize.resizing.current) {
      resize.setSize(size);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width, size.height, disabledDragResize]);

  /** Close with animation. */
  const handleClose = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 200);
  }, [onClose]);

  const handleMinimize = useCallback(() => {
    onMinimize();
  }, [onMinimize]);

  const handleMaximize = useCallback(() => {
    onMaximize();
  }, [onMaximize]);

  const handleMouseDown = useCallback(() => {
    if (!isOpen) return;
    onFocus();
  }, [isOpen, onFocus]);

  if (!isOpen) return null;
  if (isMinimized) return null;

  const style: React.CSSProperties = {
    zIndex,
    transform: `translate3d(${drag.position.x}px, ${drag.position.y}px, 0)`,
    width: `${resize.size.width}px`,
    height: `${resize.size.height}px`,
    willChange: "transform",
  };

  return (
    <div
      className={cn(
        "absolute select-none pointer-events-auto",
        closing ? "animate-window-out" : "animate-window-in",
      )}
      style={style}
      onMouseDown={handleMouseDown}
    >
      <div
        className={cn(
          "noise-overlay relative h-full w-full overflow-hidden rounded-[var(--window-radius)]",
          "border",
          isFocused ? "border-[hsl(var(--neon-cyan))] shadow-[var(--glow-cyan)]" : "border-[hsl(var(--border-inactive))]",
        )}
        style={{
          background: "rgba(13,13,26,0.92)",
          backdropFilter: "blur(16px) saturate(180%)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px #1E1E3A",
        }}
      >
        {/* Title bar */}
        <div
          className={cn(
            "flex h-9 items-center gap-2 border-b px-3",
            glitchIn ? "animate-glitch-flicker" : "",
          )}
          style={{
            background: "linear-gradient(to right, #0D0D1A, #12121F)",
            borderBottomColor: "hsl(var(--border-dim))",
            cursor: disabledDragResize ? "default" : drag.dragging.current ? "grabbing" : "grab",
            userSelect: "none",
            touchAction: "none",
          }}
          onPointerDown={(e) => {
            // Don't start drag if clicking on buttons
            if ((e.target as HTMLElement).tagName === 'BUTTON') return;
            drag.handlers.onPointerDown(e);
          }}
          onPointerMove={drag.handlers.onPointerMove}
          onPointerUp={drag.handlers.onPointerUp}
        >
          {/* traffic lights */}
          <div className="flex items-center gap-2" style={{ pointerEvents: 'auto' }}>
            <button
              type="button"
              aria-label="Close"
              onPointerDown={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleClose();
              }}
              className="h-3 w-3 rounded-full transition-[filter,box-shadow,transform] duration-200 ease-out hover:brightness-125 active:scale-90 cursor-pointer"
              style={{
                background: "#FF006E",
                boxShadow: isFocused ? "0 0 14px rgba(255,0,110,0.35)" : "none",
              }}
            />
            <button
              type="button"
              aria-label="Minimize"
              onPointerDown={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleMinimize();
              }}
              className="h-3 w-3 rounded-full transition-[filter,box-shadow,transform] duration-200 ease-out hover:brightness-125 active:scale-90 cursor-pointer"
              style={{
                background: "#FFD60A",
                boxShadow: isFocused ? "0 0 14px rgba(255,214,10,0.28)" : "none",
              }}
            />
            <button
              type="button"
              aria-label="Maximize"
              onPointerDown={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleMaximize();
              }}
              className="h-3 w-3 rounded-full transition-[filter,box-shadow,transform] duration-200 ease-out hover:brightness-125 active:scale-90 cursor-pointer"
              style={{
                background: "#00FF41",
                boxShadow: isFocused ? "0 0 14px rgba(0,255,65,0.22)" : "none",
              }}
            />
          </div>

          {/* center title */}
          <div className="flex min-w-0 flex-1 items-center justify-center gap-2">
            <Icon className="h-4 w-4 shrink-0" style={{ color: iconColor }} />
            <div className="min-w-0 truncate font-os text-[13px] tracking-wide text-[hsl(var(--text-primary))]">
              {title}
            </div>
          </div>

          {/* right (status) */}
          <div className="flex items-center gap-1 text-[hsl(var(--text-secondary))]">
            {isMaximized ? <Minimize2 className="h-4 w-4 opacity-70" /> : <Maximize2 className="h-4 w-4 opacity-70" />}
            <Minus className="h-4 w-4 opacity-40" />
            <X className="h-4 w-4 opacity-40" />
          </div>
        </div>

        {/* Content area */}
        <div
          className="h-[calc(100%-36px)] overflow-auto"
          style={{
            scrollbarColor: "rgba(0,255,255,0.40) #0A0A0F",
          }}
        >
          {children}
        </div>

        {/* Resize handle */}
        {!isMaximized && (
          <div
            className="absolute bottom-2 right-2 flex h-4 w-4 items-center justify-center"
            onPointerDown={resize.handlers.onPointerDown}
            onPointerMove={resize.handlers.onPointerMove}
            onPointerUp={resize.handlers.onPointerUp}
          >
            <GripHorizontal className="h-4 w-4" style={{ color: "rgba(0,255,255,0.30)" }} />
          </div>
        )}
      </div>
    </div>
  );
});
