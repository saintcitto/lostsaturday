import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="notfound">
      <p>PAGE: UNKNOWN · STATUS: MISSING · SATURDAY MODE: STILL ON</p>
      <h1>YOU’RE LOST.</h1>
      <h2>Honestly, that tracks.</h2>
      <Link className="button acid" to="/">
        FIND YOUR WAY BACK
      </Link>
    </div>
  );
}
