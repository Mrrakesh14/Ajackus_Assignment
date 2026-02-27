export default function AISuggestions({ suggestions }) {
  if (!suggestions) return null;

  return (
    <div style={{ border: "1px dashed green", padding: 10, marginTop: 10 }}>
      <h4>AI Suggestions</h4>
      <pre>{suggestions}</pre>
    </div>
  );
}
