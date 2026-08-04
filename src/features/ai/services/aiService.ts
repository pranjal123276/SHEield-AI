export async function askAI(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        `You asked: "${prompt}"\n\nThis is a temporary AI response. Later we will connect Gemini AI.`
      );
    }, 1500);
  });
}