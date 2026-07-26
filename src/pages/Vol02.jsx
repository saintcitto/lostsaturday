import { Countdown, Placeholder } from "../components/UI";
import { events } from "../data/site";
export default function Vol02() {
  const e = events[1];
  return (
    <div className="page vol2">
      <p className="eyebrow">UP NEXT · LS–002 · 23.08.26 · MORNING MODE</p>
      <h1 className="page-title">RUN SUNDAY MORNING</h1>
      <p className="tagline">RUN. CONNECT. RECOVER.</p>
      <h2 className="statement">
        WE STAYED UP LATE FOR VOL. 01.
        <br />
        NOW WE’RE WAKING UP EARLY FOR VOL. 02.
      </h2>
      <Countdown target={e.countdownTarget} />
      <div className="journey">
        {[
          "ARRIVE",
          "CHECK IN",
          "WARM UP",
          "RUN",
          "FINISH",
          "RECOVER",
          "COFFEE",
          "STAY A LITTLE LONGER",
        ].map((x, i) => (
          <div key={x}>
            <span>0{i + 1}</span>
            {x}
          </div>
        ))}
      </div>
      <section className="route-placeholder">
        <Placeholder text="RUNNING ROUTE / EDITABLE PLACEHOLDER" />
        <p>
          Concept visuals only. Documentation will not appear until the event
          has happened and real media is available.
        </p>
      </section>
      <button className="button black">REGISTRATION INFO COMING SOON</button>
    </div>
  );
}
