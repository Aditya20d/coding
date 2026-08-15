export function generateReply(userMessage) {
  const replies = [
    "Hi there!",
    "How are you?",
    "I'm good, thanks!",
    "Tell me more 😊",
    "That sounds interesting!",
    "Can you explain more?",
    "Okay 👍",
    "Got it!",
  ];

  // pick random reply
  const randomIndex = Math.floor(Math.random() * replies.length);

  return replies[randomIndex];
}