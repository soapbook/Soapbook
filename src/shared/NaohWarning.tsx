import { naohExposureGuidance } from "../data/ingredientUseResearch";
import EvidenceLinks from "./EvidenceLinks";
import { External, Note } from "./ui";

export default function NaohWarning() {
  return (
    <Note tone="warning">
      <strong>Sodium hydroxide is corrosive.</strong> It releases heat in water
      and can burn skin and eyes. Before handling it, read the supplier’s safety
      data sheet. Use the specified eye and skin protection and appropriate
      ventilation. Avoid breathing dust or mist. Add NaOH slowly to water while
      stirring. Never pour water onto solid NaOH. Avoid aluminum, tin and zinc.
      Keep running water immediately available. This summary covers only basic
      precautions.
      <p>
        <strong>For skin contact with dry NaOH,</strong> immediately brush off
        the solid while protecting the eyes. Quickly remove contaminated
        clothing and flush skin with plenty of water. For lye solution on skin,
        flush immediately while removing contaminated clothing. Get medical help
        promptly.
      </p>
      <p>
        <strong>For eye contact,</strong> irrigate immediately with water and
        seek emergency care. If swallowed, seek emergency care immediately and
        do not induce vomiting.
      </p>
      <EvidenceLinks ids={["nioshnaoh"]} />{" "}
      <External href={naohExposureGuidance}>ATSDR exposure guidance</External>
    </Note>
  );
}
