import { ArrowRight, Droplet, Plus } from "lucide-react";

/** Original vector symbols; editable geometry is in assets/identity/soap-reaction.svg. */
function ReactionSymbol({ kind }: { kind: "oils" | "lye" | "soap" }) {
  return (
    <svg
      className={`reaction-symbol reaction-symbol-${kind}`}
      viewBox={kind === "soap" ? "0 0 96 64" : "0 0 64 64"}
      width={kind === "soap" ? 96 : 64}
      height={64}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "oils" && (
        <>
          <path
            className="reaction-tint"
            d="M24 8C19 18 7 29 7 39a17 17 0 0 0 34 0C41 29 29 18 24 8Z"
          />
          <path
            className="reaction-shade"
            d="M8 35q8-4 16 0t16 0a16.5 16.5 0 1 1-32 0Z"
          />
          <path d="M14 39a10 10 0 0 0 10 10M41 54q8-6 9-22" />
          <path
            className="reaction-tint"
            d="M50 32q-11-5-9-16 11 4 9 16Zm-3 14q1-12 13-14-1 12-13 14Z"
          />
          <path d="m50 29-4-6m4 20 5-5" strokeWidth="1.6" />
        </>
      )}
      {kind === "lye" && (
        <>
          <path
            className="reaction-tint"
            d="M22 17v5l-6 5q-2 2-2 5v17a6 6 0 0 0 6 6h24a6 6 0 0 0 6-6V32q0-3-2-5l-6-5v-5Z"
          />
          <path
            className="reaction-shade"
            d="M42 22l6 5q2 2 2 5v17a6 6 0 0 1-6 6H20q-5 0-6-5h22q8 0 8-8V32q0-6-2-10Z"
          />
          <rect
            className="reaction-tint"
            x="19"
            y="8"
            width="26"
            height="9"
            rx="2"
          />
          <path d="M24.5 11v3m5-3v3m5-3v3m5-3v3M22 22h20" />
          <rect x="21" y="30" width="22" height="17" rx="3" />
          <g fill="currentColor" stroke="none">
            <circle cx="28" cy="36" r="2" />
            <circle cx="36" cy="36" r="2" />
            <circle cx="32" cy="41" r="2" />
          </g>
        </>
      )}
      {kind === "soap" && (
        <>
          <g className="reaction-soap">
            <path
              fill="currentColor"
              fillOpacity=".21"
              d="M4 33v10q0 4 5 5l28 7q4 1 7-1l14-8q2-1 2-4V31Z"
            />
            <path
              className="reaction-tint"
              d="m7 29 13-7q3-2 8-1l27 6q10 2 2 7l-13 8q-3 2-7 1L9 36q-9-2-2-7Z"
            />
            <path d="M40 47v5M21 35l20-6m-12 4-5-5m10 3-1-5m-4 7 6 4m0-6 7 2" />
            <circle className="reaction-tint" cx="11" cy="15" r="5" />
            <circle className="reaction-tint" cx="25" cy="10" r="3" />
            <circle className="reaction-tint" cx="40" cy="14" r="2.5" />
          </g>
          <g className="reaction-glycerol">
            <path
              className="reaction-tint"
              d="M80 18C76 26 67 34 67 42a13 13 0 0 0 26 0c0-8-9-16-13-24Z"
            />
            <path
              className="reaction-shade"
              d="M68 39q6-3 12 0t12 0a12.4 12.4 0 1 1-24 0Z"
            />
            <path d="M73 42a7 7 0 0 0 7 7" />
          </g>
        </>
      )}
    </svg>
  );
}

export default function SoapReaction() {
  return (
    <figure className="learning-reaction">
      <div className="reaction-flow">
        <div className="reaction-stage">
          <ReactionSymbol kind="oils" />
          <strong>Fats &amp; oils</strong>
          <small>Your oil blend</small>
        </div>
        <Plus className="reaction-plus" size={18} aria-hidden="true" />
        <div className="reaction-stage">
          <ReactionSymbol kind="lye" />
          <strong>Lye</strong>
          <small>Sodium hydroxide</small>
        </div>
        <ArrowRight className="reaction-arrow" size={24} aria-hidden="true" />
        <div className="reaction-stage reaction-result">
          <ReactionSymbol kind="soap" />
          <strong>Soap + glycerol</strong>
          <small>Glycerol stays in the bar</small>
        </div>
      </div>
      <figcaption>
        <Droplet size={16} aria-hidden="true" />
        Water helps mix the lye; some leaves as the bar dries.
      </figcaption>
    </figure>
  );
}
