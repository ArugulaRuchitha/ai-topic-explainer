type Props = {
  topic: string;
  setTopic: (value: string) => void;
};

export default function TopicInput({ topic, setTopic }: Props) {
  return (
    <input
      type="text"
      value={topic}
      onChange={(e) => setTopic(e.target.value)}
      placeholder="Enter topic"
      className="border p-2 rounded"
    />
  );
}