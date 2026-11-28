import { fmt } from "../../domain/model";
import type { Point } from "../../domain/model";

export default function MassAccounting({
  current,
  baseline,
  currentName = "Current recipe",
  baselineName = "Baseline",
}: {
  current: Point;
  baseline: Point | null;
  currentName?: string;
  baselineName?: string;
}) {
  return (
    <div className="mass-accounting">
      <h3>Where the mass goes</h3>
      <p className="caption">
        Each bar starts with the full batch: some water leaves, and the rest
        remains.
      </p>
      {[
        { point: current, name: currentName },
        ...(baseline ? [{ point: baseline, name: baselineName }] : []),
      ].map(({ point, name }, index) => {
        const total = point.mass + point.evaporated;
        const retained = total ? (point.mass / total) * 100 : 0;
        return (
          <div className="mass-accounting-row" key={index}>
            <strong>{name}</strong>
            <div className="mass-accounting-bar" aria-hidden="true">
              <span style={{ width: `${retained}%` }} />
              {point.evaporated > 0 && (
                <span style={{ width: `${100 - retained}%` }} />
              )}
            </div>
            <div className="mass-accounting-labels">
              <span>
                <i className="dot green" />
                Retained: {fmt(point.mass)} g ({fmt(retained)}%)
              </span>
              <span>
                <i className="dot tan" />
                Evaporated water: {fmt(point.evaporated)} g (
                {fmt(100 - retained)}%)
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
