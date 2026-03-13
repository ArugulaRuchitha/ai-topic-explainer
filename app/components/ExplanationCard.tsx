type Props = {
  topic: string;
  explanation: string;
};

export default function ExplanationCard({ topic, explanation }: Props) {
  return (
    <div className="border p-4 mt-4 rounded">
      <h2 className="font-bold">Explanation</h2>

      <p>
        <strong>Topic:</strong> {topic}
      </p>

      <p>{explanation}</p>
    </div>
  );
}