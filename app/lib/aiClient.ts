export async function getExplanation(topic: string) {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // 2 sec delay

  return `${topic} is explained in simple terms for students. This explanation helps understand the concept easily.`;
}