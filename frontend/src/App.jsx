import { useEffect, useState } from "react";
import { fetchReport } from "./api";
import ScoreSummary from "./components/ScoreSummary";
import Feedback from "./components/Feedback";
import "./index.css";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchReport().then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <h1
        className="text-center text-4xl md:text-5xl font-extrabold mb-10 
                   bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 
                   text-transparent bg-clip-text"
      >
        Speaking Assessment Report
      </h1>

      <div className="max-w-3xl mx-auto space-y-6 px-4">
        <ScoreSummary data={data} />
        <Feedback score={data.overallScore} />
      </div>
    </div>
  );
}

export default App;
