// Global variables
let currentUser = "";
let encryptionKey = "";
let messages = [];
let currentMethod = "caesar";
let messageCounter = 0;

// Add to console (simplified)
function addToConsole(message, encrypted, method, sender) {
  const console = document.getElementById("consolePanel");

  const line = document.createElement("div");
  line.className = "console-line";

  line.innerHTML = `
                <div><strong>${sender}</strong> sent: "${message}"</div>
                <div>Encrypted with <span class="method-label">${method}</span>:</div>
                <div class="encrypted-text">${encrypted}</div>
            `;

  console.appendChild(line);
  console.scrollTop = console.scrollHeight;
}

// Encryption method descriptions
const methodDescriptions = {
  caesar:
    "<strong>Caesar Cipher:</strong> Shifts each letter by a fixed number of positions in the alphabet.",
  substitution:
    "<strong>Substitution Cipher:</strong> Replaces each letter with another letter using a substitution table.",
  xor: "<strong>XOR Cipher:</strong> Uses bitwise XOR operation with a key to encrypt/decrypt messages.",
  vigenere:
    "<strong>Vigenère Cipher:</strong> Uses a keyword to create multiple Caesar ciphers for stronger encryption.",
};

// Initialize the app
function init() {
  // Generate encryption parameters based on method
  generateEncryptionParams();

  // Add event listeners
  document
    .getElementById("usernameInput")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        setUsername();
      }
    });

  document
    .getElementById("messageInput")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        sendMessage();
      }
    });
}

// Select encryption method
function selectMethod(method) {
  currentMethod = method;

  // Update UI
  document
    .querySelectorAll(".method-btn")
    .forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  // Update description
  document.getElementById("methodDescription").innerHTML =
    methodDescriptions[method];

  // Generate new encryption parameters
  generateEncryptionParams();
}

// Generate encryption parameters based on selected method
function generateEncryptionParams() {
  switch (currentMethod) {
    case "caesar":
      encryptionKey = Math.floor(Math.random() * 25) + 1; // Shift 1-25
      break;
    case "substitution":
      encryptionKey = generateSubstitutionKey();
      break;
    case "xor":
      encryptionKey = generateXORKey();
      break;
    case "vigenere":
      encryptionKey = generateVigenereKey();
      break;
  }
}

// Generate substitution cipher key
function generateSubstitutionKey() {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const shuffled = alphabet
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
  return shuffled;
}

// Generate XOR key
function generateXORKey() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let key = "";
  for (let i = 0; i < 16; i++) {
    key += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return key;
}

// Generate Vigenère key
function generateVigenereKey() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let key = "";
  const length = Math.floor(Math.random() * 8) + 5; // Key length 5-12
  for (let i = 0; i < length; i++) {
    key += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return key;
}

// Caesar Cipher encryption
function caesarEncrypt(text, shift) {
  return text
    .split("")
    .map((char) => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const base = code >= 65 && code <= 90 ? 65 : 97;
        return String.fromCharCode(((code - base + shift) % 26) + base);
      }
      return char;
    })
    .join("");
}

// Caesar Cipher decryption
function caesarDecrypt(text, shift) {
  return caesarEncrypt(text, 26 - shift);
}

// Substitution Cipher encryption
function substitutionEncrypt(text, key) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return text
    .toUpperCase()
    .split("")
    .map((char) => {
      const index = alphabet.indexOf(char);
      return index !== -1 ? key[index] : char;
    })
    .join("");
}

// Substitution Cipher decryption
function substitutionDecrypt(text, key) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return text
    .split("")
    .map((char) => {
      const index = key.indexOf(char);
      return index !== -1 ? alphabet[index] : char;
    })
    .join("");
}

// XOR Cipher encryption/decryption (same operation)
function xorCrypt(text, key) {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    const textChar = text.charCodeAt(i);
    const keyChar = key.charCodeAt(i % key.length);
    result += String.fromCharCode(textChar ^ keyChar);
  }
  return btoa(result); // Base64 encode for display
}

// XOR Cipher decryption
function xorDecrypt(encryptedText, key) {
  try {
    const decoded = atob(encryptedText);
    let result = "";
    for (let i = 0; i < decoded.length; i++) {
      const textChar = decoded.charCodeAt(i);
      const keyChar = key.charCodeAt(i % key.length);
      result += String.fromCharCode(textChar ^ keyChar);
    }
    return result;
  } catch (e) {
    return "[Decryption Failed]";
  }
}

// Vigenère Cipher encryption
function vigenereEncrypt(text, key) {
  let result = "";
  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char.match(/[a-z]/i)) {
      const isUpperCase = char === char.toUpperCase();
      const charCode = char.toUpperCase().charCodeAt(0) - 65;
      const keyCode = key[keyIndex % key.length].charCodeAt(0) - 65;
      const encryptedCode = (charCode + keyCode) % 26;
      const encryptedChar = String.fromCharCode(encryptedCode + 65);
      result += isUpperCase ? encryptedChar : encryptedChar.toLowerCase();
      keyIndex++;
    } else {
      result += char;
    }
  }
  return result;
}

// Vigenère Cipher decryption
function vigenereDecrypt(text, key) {
  let result = "";
  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char.match(/[a-z]/i)) {
      const isUpperCase = char === char.toUpperCase();
      const charCode = char.toUpperCase().charCodeAt(0) - 65;
      const keyCode = key[keyIndex % key.length].charCodeAt(0) - 65;
      const decryptedCode = (charCode - keyCode + 26) % 26;
      const decryptedChar = String.fromCharCode(decryptedCode + 65);
      result += isUpperCase ? decryptedChar : decryptedChar.toLowerCase();
      keyIndex++;
    } else {
      result += char;
    }
  }
  return result;
}

// Main encryption function
function encrypt(text, key, method) {
  switch (method) {
    case "caesar":
      return caesarEncrypt(text, key);
    case "substitution":
      return substitutionEncrypt(text, key);
    case "xor":
      return xorCrypt(text, key);
    case "vigenere":
      return vigenereEncrypt(text, key);
    default:
      return text;
  }
}

// Main decryption function
function decrypt(encryptedText, key, method) {
  try {
    switch (method) {
      case "caesar":
        return caesarDecrypt(encryptedText, key);
      case "substitution":
        return substitutionDecrypt(encryptedText, key);
      case "xor":
        return xorDecrypt(encryptedText, key);
      case "vigenere":
        return vigenereDecrypt(encryptedText, key);
      default:
        return encryptedText;
    }
  } catch (e) {
    return "[Decryption Failed]";
  }
}

// Set username and show chat
function setUsername() {
  const username = document.getElementById("usernameInput").value.trim();
  if (username) {
    currentUser = username;
    document.querySelector(".user-setup").style.display = "none";
    document.getElementById("mainContent").style.display = "flex";
    document.getElementById("consoleHeader").style.display = "block";
    document.getElementById("consolePanel").style.display = "block";
    document.getElementById("backButton").style.display = "block"; // Show back button

    // Update sender name
    document.getElementById("senderName").textContent = username;

    document.getElementById("messageInput").focus();

    // Start with just one simple demo message
    setTimeout(() => {
      simulateOneMessage();
    }, 2000);
  }
}

// Go back to home page
function goBackToHome() {
  // Reset everything
  currentUser = "";
  messages = [];
  messageCounter = 0;

  // Clear message panels
  document.getElementById("senderMessages").innerHTML = `
                <div class="welcome-message">
                    <h3>📤 Sender Interface</h3>
                    <p>Your messages will be encrypted and sent to the receiver.</p>
                    <p>Check the console below to see the encrypted data!</p>
                </div>
            `;

  document.getElementById("receiverMessages").innerHTML = `
                <div class="welcome-message">
                    <h3>📥 Receiver Interface</h3>
                    <p>Encrypted messages are received and decrypted here.</p>
                    <p>Only with the correct key can messages be read!</p>
                </div>
            `;

  // Clear console
  document.getElementById("consolePanel").innerHTML = `
                <div style="text-align: center; color: #6c757d; font-style: italic;">
                    Console ready! Send a message to see encryption in action.
                </div>
            `;

  // Clear input fields
  document.getElementById("usernameInput").value = "";
  document.getElementById("messageInput").value = "";
  document.getElementById("receiverInput").value = "";

  // Generate new encryption key
  generateEncryptionParams();

  // Show setup screen, hide chat
  document.querySelector(".user-setup").style.display = "block";
  document.getElementById("mainContent").style.display = "none";
  document.getElementById("consoleHeader").style.display = "none";
  document.getElementById("consolePanel").style.display = "none";
  document.getElementById("backButton").style.display = "none";

  // Focus on username input
  document.getElementById("usernameInput").focus();
}

// Add system message
function addSystemMessage(text) {
  const messagesContainer = document.getElementById("messages");
  const messageDiv = document.createElement("div");
  messageDiv.className = "key-info";
  messageDiv.innerHTML = `🔐 ${text}`;
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Send message from sender
function sendMessage() {
  const messageInput = document.getElementById("messageInput");
  const messageText = messageInput.value.trim();

  if (messageText && currentUser) {
    const encryptedMessage = encrypt(messageText, encryptionKey, currentMethod);

    const message = {
      id: Date.now(),
      sender: currentUser,
      content: messageText,
      encrypted: encryptedMessage,
      timestamp: new Date().toLocaleTimeString(),
      type: "sent",
      method: currentMethod,
    };

    // Display in sender panel
    displaySenderMessage(message);

    // Add to console
    addToConsole(messageText, encryptedMessage, currentMethod, currentUser);

    // Show in receiver panel after short delay
    setTimeout(() => {
      displayReceiverMessage(message);
    }, 300);

    messageInput.value = "";
  }
}

// Send message from receiver
function sendReceiverMessage() {
  const messageInput = document.getElementById("receiverInput");
  const messageText = messageInput.value.trim();

  if (messageText) {
    const encryptedMessage = encrypt(messageText, encryptionKey, currentMethod);

    const message = {
      id: Date.now() + 1,
      sender: "Alice",
      content: messageText,
      encrypted: encryptedMessage,
      timestamp: new Date().toLocaleTimeString(),
      type: "received",
      method: currentMethod,
    };

    // Display in receiver panel
    displayReceiverMessage(message, true);

    // Add to console
    addToConsole(messageText, encryptedMessage, currentMethod, "Alice");

    // Show in sender panel after short delay
    setTimeout(() => {
      displaySenderMessage({ ...message, type: "received" });
    }, 300);

    messageInput.value = "";
  }
}

// Display message in sender panel
function displaySenderMessage(message) {
  const messagesContainer = document.getElementById("senderMessages");
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${message.type}`;

  messageDiv.innerHTML = `
                <div class="message-header">
                    <span>${message.sender}</span>
                    <span>${
                      message.timestamp
                    } • ${message.method.toUpperCase()}</span>
                </div>
                <div class="message-content">${message.content}</div>
            `;

  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Display message in receiver panel
function displayReceiverMessage(message, sent = false) {
  const messagesContainer = document.getElementById("receiverMessages");
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sent ? "sent" : "received"}`;

  messageDiv.innerHTML = `
                <div class="message-header">
                    <span>${message.sender}</span>
                    <span>${
                      message.timestamp
                    } • ${message.method.toUpperCase()}</span>
                </div>
                <div class="message-content">${message.content}</div>
            `;

  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Simple demo message (just one)
function simulateOneMessage() {
  const welcomeText = "Hi! Try sending me a message to see encryption!";
  const encryptedText = encrypt(welcomeText, encryptionKey, currentMethod);

  const message = {
    id: Date.now(),
    sender: "Alice",
    content: welcomeText,
    encrypted: encryptedText,
    timestamp: new Date().toLocaleTimeString(),
    type: "received",
    method: currentMethod,
  };

  displaySenderMessage(message);
  displayReceiverMessage(message, true);
  addToConsole(welcomeText, encryptedText, currentMethod, "Alice");
}

// Add event listeners for receiver input
function addReceiverListeners() {
  document
    .getElementById("receiverInput")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        sendReceiverMessage();
      }
    });
}

// Initialize the app when page loads
window.addEventListener("load", () => {
  init();
  addReceiverListeners();
});
