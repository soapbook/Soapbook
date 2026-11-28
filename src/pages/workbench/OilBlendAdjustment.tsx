import { useRef } from "react";
import type { Recipe } from "../../domain/schema";
import { reallocateOilPair } from "../../domain/blend";
import { oilById } from "../../data/oils";
import { fmt } from "../../domain/model";

export default function OilBlendHandles({
  oils,
  onPreview,
  onCommit,
  onCancel,
  onInspect,
}: {
  oils: Recipe["oils"];
  onPreview: (oils: Recipe["oils"], index: number) => void;
  onCommit: (oils: Recipe["oils"]) => void;
  onCancel: () => void;
  onInspect: (index: number) => void;
}) {
  const drag = useRef<{
    index: number;
    pointerId: number;
    x: number;
    width: number;
    oils: Recipe["oils"];
    next: Recipe["oils"];
  } | null>(null);
  const total = oils.reduce((sum, oil) => sum + oil.grams, 0);
  return (
    <div className="blend-handles">
      {oils.slice(0, -1).map((oil, i) => {
        const pair = oil.grams + oils[i + 1].grams;
        const min = Math.max(0, pair - 100000),
          max = Math.min(100000, pair);
        return (
          <div
            key={i}
            className="blend-boundary"
            role="slider"
            tabIndex={0}
            aria-label={`Blend boundary ${i + 1}: ${oilById(oil.id).name} / ${oilById(oils[i + 1].id).name}`}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={oil.grams}
            aria-valuetext={`${oilById(oil.id).name} ${fmt(oil.grams)} g; ${oilById(oils[i + 1].id).name} ${fmt(oils[i + 1].grams)} g`}
            aria-orientation="horizontal"
            onFocus={() => onInspect(i)}
            style={{
              left: `${(oils.slice(0, i + 1).reduce((sum, o) => sum + o.grams, 0) / total) * 100}%`,
            }}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return;
              e.preventDefault();
              e.currentTarget.focus();
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = {
                index: i,
                pointerId: e.pointerId,
                x: e.clientX,
                width:
                  e.currentTarget.parentElement!.getBoundingClientRect().width,
                oils,
                next: oils,
              };
              onPreview(oils, i);
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d || d.index !== i || d.pointerId !== e.pointerId) return;
              const mass = d.oils.reduce((sum, o) => sum + o.grams, 0);
              d.next = reallocateOilPair(
                d.oils,
                i,
                Math.round(
                  (d.oils[i].grams + ((e.clientX - d.x) / d.width) * mass) * 10,
                ) / 10,
              );
              onPreview(d.next, i);
            }}
            onPointerUp={(e) => {
              if (drag.current?.pointerId === e.pointerId) {
                const next = drag.current.next;
                drag.current = null;
                onCommit(next);
              }
            }}
            onPointerCancel={(e) => {
              if (drag.current?.pointerId !== e.pointerId) return;
              drag.current = null;
              onCancel();
            }}
            onLostPointerCapture={(e) => {
              if (drag.current?.pointerId === e.pointerId) {
                drag.current = null;
                onCancel();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                drag.current = null;
                onCancel();
                e.preventDefault();
                return;
              }
              const step = e.shiftKey ? 1 : 0.1;
              const next =
                e.key === "ArrowRight" || e.key === "ArrowUp"
                  ? oil.grams + step
                  : e.key === "ArrowLeft" || e.key === "ArrowDown"
                    ? oil.grams - step
                    : e.key === "Home"
                      ? min
                      : e.key === "End"
                        ? max
                        : null;
              if (next !== null) {
                e.preventDefault();
                onCommit(reallocateOilPair(oils, i, Number(next.toFixed(10))));
              }
            }}
          >
            <span aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
}
