import SkillBar from "./SkillBar";

export default function ScoreSummary({ data }) {
  const { overallScore, skills } = data;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">Summary of Scores</h2>

      {/* Overall Score */}
      <div className="flex items-end gap-2">
        <span className="text-5xl font-bold text-indigo-600">
          {overallScore}
        </span>
        <span className="text-gray-500 text-lg">/ 9</span>
      </div>

      {/* Skill Bars */}
      <div className="space-y-4">
        {Object.entries(skills).map(([skill, value]) => (
          <SkillBar key={skill} label={skill} value={value} />
        ))}
      </div>
    </div>
  );
}
