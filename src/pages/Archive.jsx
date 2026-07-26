import { useState } from "react";
import { Link } from "react-router-dom";
export default function Archive() {
  const [mode, setMode] = useState("grid");
  const [corrupt, setCorrupt] = useState(false);
  return (
    <div className="page">
      <p className="eyebrow">THE LOST ARCHIVE</p>
      <h1 className="page-title">
        THINGS ENDED.
        <br />
        THE FILES SURVIVED.
      </h1>
      <div className="archive-controls">
        <button onClick={() => setMode("grid")}>GRID</button>
        <button onClick={() => setMode("list")}>LIST</button>
        <button onClick={() => setCorrupt(!corrupt)}>CORRUPTED FILE</button>
      </div>
      {corrupt && (
        <div className="corrupt">NOT EVERYTHING NEEDS TO BE DOCUMENTED.</div>
      )}
      <div className={`archive-records ${mode}`}>
        <Link to="/projects/vol-01">
          <b>LS–001</b>
          <span>Lost Saturday Vol. 01</span>
          <em>COMPLETED · DOCUMENTATION AVAILABLE</em>
        </Link>
        <Link to="/projects/vol-02">
          <b>LS–002</b>
          <span>Run Sunday Morning</span>
          <em>UPCOMING · DOCUMENTATION NOT YET AVAILABLE</em>
        </Link>
      </div>
    </div>
  );
}
