export default function SkillBar({ label, value }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-medium text-gray-700">
        <span>{label.charAt(0).toUpperCase() + label.slice(1)}</span>
        <span>{value}/9</span>
      </div>

      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 rounded-full transition-all duration-500"
          style={{ width: `${(value / 9) * 100}%` }}
        />
      </div>
    </div>
  );
}
