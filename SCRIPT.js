function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  if (input.value.trim() === "") return;

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.innerText = input.value;
  chatBox.appendChild(userMsg);

  // Temporary AI reply (placeholder)
  const aiMsg = document.createElement("div");
  aiMsg.className = "message ai";
  aiMsg.innerText = "AI is thinking... 🤔";
  chatBox.appendChild(aiMsg);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}
