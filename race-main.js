// Entry for the built server. The desktop app imports it, Node can run it.
import { raceServer } from "./race-server";
export { raceServer };
if (/race-server\.cjs$/.test(process.argv[1] || ""))
  raceServer({ host: process.env.HOST || "0.0.0.0", port: +(process.env.PORT || 47800) }).then((s) =>
    console.log("Race server on port " + s.port),
  );
