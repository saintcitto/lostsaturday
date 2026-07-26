import { Link } from "react-router-dom";
export default function Projects() {
  return (
    <div className="page">
      <p className="eyebrow">THE LOST INDEX</p>
      <h1 className="page-title">
        EVERY PROJECT GETS A NUMBER.
        <br />
        NONE OF THEM HAPPEN THE SAME WAY.
      </h1>
      <div className="project-list">
        <Link to="/projects/vol-01" className="project-card v1">
          <span>LS–001 · COMPLETED</span>
          <h2>LOST SATURDAY VOL. 01</h2>
          <p>27.06.26 · RIVERSIDE</p>
        </Link>
        <Link to="/projects/vol-02" className="project-card v2">
          <span>LS–002 · UPCOMING</span>
          <h2>RUN SUNDAY MORNING</h2>
          <p>23.08.26 · PERBAUNGAN</p>
        </Link>
      </div>
    </div>
  );
}
