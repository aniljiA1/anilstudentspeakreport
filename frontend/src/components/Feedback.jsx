const getFeedback = (score) => {
  if (score >= 8) {
    return "Excellent performance with strong control.";
  } else if (score >= 6) {
    return "Good performance with minor inaccuracies.";
  } else {
    return "Needs improvement. Focus on clarity and accuracy.";
  }
};

export default function Feedback({ score }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-3">
        Descriptive Feedback
      </h2>

      <p className="text-gray-600 leading-relaxed">{getFeedback(score)}</p>
    </div>
  );
}
