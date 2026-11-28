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
            d="M27 9C21 19 12 29 12 37a15 15 0 0 0 30 0C42 29 33 19 27 9Z"
          />
          <path d="M19 37a8 8 0 0 0 8 8M41 51l13-19" />
          <path
            className="reaction-tint"
            d="M45 43c-2-9 2-15 9-15 1 7-2 12-9 15Z"
          />
        </>
      )}
      {kind === "lye" && (
        <>
          <path
            className="reaction-tint"
            d="M23 18v5l-7 7v17a8 8 0 0 0 8 8h16a8 8 0 0 0 8-8V30l-7-7v-5"
          />
          <rect
            className="reaction-tint"
            x="21"
            y="10"
            width="22"
            height="8"
            rx="2"
          />
          <rect x="23" y="31" width="18" height="15" rx="3" />
          <circle cx="28" cy="36" r="1" />
          <circle cx="36" cy="36" r="1" />
          <circle cx="32" cy="41" r="1" />
        </>
      )}
      {kind === "soap" && (
        <>
          <g className="reaction-soap">
            <rect
              className="reaction-tint"
              x="8"
              y="27"
              width="48"
              height="25"
              rx="10"
            />
            <path d="M17 35h19M17 43h11" />
            <circle cx="22" cy="15" r="4" />
            <circle cx="35" cy="10" r="2.5" />
            <circle cx="42" cy="18" r="2" />
          </g>
          <g className="reaction-glycerol">
            <path
              className="reaction-tint"
              d="M78 21c-5 7-11 14-11 21a11 11 0 0 0 22 0c0-7-6-14-11-21Z"
            />
            <path d="M73 43q0 6 5 6" />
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
