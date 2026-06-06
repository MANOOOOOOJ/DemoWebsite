// TriumphHelpBot - Modular AI Chat Assistant Widget
(function() {
  // Wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    if (document.body) {
      initChatbot();
    } else {
      document.addEventListener('DOMContentLoaded', initChatbot);
    }
  }

  // Specifications reference for the offline keyword matching engine
  const botSpecs = {
    "speed 400": { price: "₹ 2.34 Lakh", engine: "398.15 cc single", power: "40 PS", torque: "37.5 Nm", weight: "176 kg", height: "790 mm" },
    "speed t4": { price: "₹ 1.93 Lakh", engine: "398.15 cc single", power: "31 PS", torque: "36 Nm", weight: "178 kg", height: "806 mm" },
    "scrambler 400 x": { price: "₹ 2.59 Lakh", engine: "398.15 cc single", power: "40 PS", torque: "37.5 Nm", weight: "179 kg", height: "835 mm" },
    "trident 660": { price: "₹ 8.99 Lakh", engine: "660 cc triple", power: "81 PS", torque: "64 Nm", weight: "189 kg", height: "805 mm" },
    "daytona 660": { price: "₹ 9.88 Lakh", engine: "660 cc triple", power: "95 PS", torque: "69 Nm", weight: "201 kg", height: "810 mm" },
    "street triple 765": { price: "₹ 12.10 Lakh", engine: "765 cc triple", power: "130 PS", torque: "80 Nm", weight: "188 kg", height: "836 mm" },
    "tiger 1200": { price: "₹ 19.19 Lakh", engine: "1160 cc triple", power: "150 PS", torque: "130 Nm", weight: "245 kg", height: "875-895 mm" },
    "bonneville bobber": { price: "₹ 13.52 Lakh", engine: "1200 cc twin", power: "78 PS", torque: "106 Nm", weight: "251 kg", height: "690 mm" },
    "rocket 3": { price: "₹ 24.03 Lakh", engine: "2458 cc triple", power: "182 PS", torque: "225 Nm", weight: "317 kg", height: "773 mm" },
    "tf 250": { price: "₹ 7.50 Lakh", engine: "249.5 cc single", power: "48 PS", torque: "30 Nm", weight: "104 kg", height: "960 mm" }
  };

  function initChatbot() {
    // 1. Inject chatbot HTML container dynamically
    const chatHTML = `
      <!-- Floating Bubble Button -->
      <div id="helpbot-bubble" style="position: fixed; bottom: 30px; right: 30px; width: 60px; height: 60px; border-radius: 50%; background: var(--color-gold, #c5a880); display: flex; justify-content: center; align-items: center; cursor: pointer; z-index: 99999; box-shadow: 0 10px 25px rgba(0,0,0,0.5); transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </div>

      <!-- Chat Pane Window (Hidden by default) -->
      <div id="helpbot-panel" style="position: fixed; bottom: 100px; right: 30px; width: 360px; height: 500px; background: rgba(13, 13, 15, 0.95); backdrop-filter: blur(25px); -webkit-backdrop-filter: blur(25px); border: 1px solid rgba(197, 168, 128, 0.25); border-radius: 20px; display: none; flex-direction: column; z-index: 99999; box-shadow: 0 15px 40px rgba(0,0,0,0.6); overflow: hidden; font-family: sans-serif; color: #fff;">
        <!-- Chat Header -->
        <div style="background: rgba(197, 168, 128, 0.1); border-bottom: 1px solid rgba(197, 168, 128, 0.2); padding: 16px 20px; display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 8px; height: 8px; border-radius: 50%; background: #2ecc71;"></div>
            <span style="font-weight: 600; letter-spacing: 0.5px; font-size: 0.9rem;">TriumphHelpBot</span>
          </div>
          <div style="display: flex; gap: 12px; align-items: center;">
            <svg id="helpbot-settings-btn" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="2" style="cursor: pointer;"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            <span id="helpbot-close-btn" style="cursor: pointer; font-size: 1.2rem; font-weight: 300; opacity: 0.7;">&times;</span>
          </div>
        </div>

        <!-- API Settings Drawer (Hidden) -->
        <div id="helpbot-api-settings" style="display: none; background: rgba(0,0,0,0.4); border-bottom: 1px solid rgba(255,255,255,0.06); padding: 12px 20px;">
          <label style="font-size: 0.7rem; color: var(--color-gold, #c5a880); text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 6px;">Live Gemini API Key</label>
          <div style="display: flex; gap: 8px;">
            <input type="password" id="helpbot-api-input" placeholder="Paste AI Key for real responses..." style="flex: 1; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; padding: 6px 10px; color: #fff; font-size: 0.8rem; outline: none;">
            <button id="helpbot-api-save" style="background: var(--color-gold, #c5a880); border: none; color: #000; padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; cursor: pointer;">Save</button>
          </div>
        </div>

        <!-- Messages Area -->
        <div id="helpbot-messages" style="flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 15px; font-size: 0.85rem; line-height: 1.4;">
          <!-- Welcome bubble -->
          <div style="align-self: flex-start; background: rgba(255,255,255,0.05); padding: 10px 14px; border-radius: 14px 14px 14px 0px; max-width: 80%; border: 1px solid rgba(255,255,255,0.03);">
            Greetings! I am <strong>TriumphHelpBot</strong>, your digital Triumph assistant. Ask me about specifications, models, prices, or how to locate a dealership!
          </div>
        </div>

        <!-- Input Box Form -->
        <form id="helpbot-form" style="border-top: 1px solid rgba(255,255,255,0.06); padding: 12px 15px; display: flex; gap: 10px; background: rgba(0,0,0,0.2);">
          <input type="text" id="helpbot-input" placeholder="Ask a question..." required style="flex: 1; background: transparent; border: none; padding: 8px 5px; color: #fff; outline: none; font-size: 0.85rem;">
          <button type="submit" style="background: transparent; border: none; color: var(--color-gold, #c5a880); cursor: pointer; display: flex; align-items: center; padding: 0 5px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </form>
      </div>
    `;

    // Create wrapper div
    const div = document.createElement('div');
    div.id = 'helpbot-wrapper';
    div.style.position = 'relative';
    div.style.zIndex = '999999';
    div.innerHTML = chatHTML;
    document.body.appendChild(div);

    // Grab elements
    const bubble = document.getElementById('helpbot-bubble');
    const panel = document.getElementById('helpbot-panel');
    const closeBtn = document.getElementById('helpbot-close-btn');
    const settingsBtn = document.getElementById('helpbot-settings-btn');
    const settingsDrawer = document.getElementById('helpbot-api-settings');
    const apiInput = document.getElementById('helpbot-api-input');
    const apiSave = document.getElementById('helpbot-api-save');
    const messagesArea = document.getElementById('helpbot-messages');
    const form = document.getElementById('helpbot-form');
    const input = document.getElementById('helpbot-input');

    // Load API key from storage
    const storedKey = localStorage.getItem('geminiAPIKey');
    if (storedKey) {
      apiInput.value = storedKey;
    }

    // Toggle Chat Window
    bubble.addEventListener('click', () => {
      const isVisible = panel.style.display === 'flex';
      panel.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        input.focus();
        scrollToBottom();
      }
    });

    closeBtn.addEventListener('click', () => {
      panel.style.display = 'none';
    });

    // Toggle Settings
    settingsBtn.addEventListener('click', () => {
      const isVisible = settingsDrawer.style.display === 'block';
      settingsDrawer.style.display = isVisible ? 'none' : 'block';
    });

    apiSave.addEventListener('click', () => {
      const key = apiInput.value.trim();
      if (key) {
        localStorage.setItem('geminiAPIKey', key);
        alert('Gemini Live API key saved successfully.');
      } else {
        localStorage.removeItem('geminiAPIKey');
        alert('API key cleared. Reverting to offline matching.');
      }
      settingsDrawer.style.display = 'none';
    });

    // Handle message submit
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;

      appendMessage(text, 'user');
      input.value = '';

      // Append Typing dots
      const typingIndicator = appendTypingIndicator();
      scrollToBottom();

      // Get Response
      const responseText = await getBotResponse(text);
      
      // Remove typing indicator and append bot reply
      typingIndicator.remove();
      appendMessage(responseText, 'bot');
      scrollToBottom();
    });
  }

  function appendMessage(text, sender) {
    const messagesArea = document.getElementById('helpbot-messages');
    const div = document.createElement('div');
    
    if (sender === 'user') {
      div.style.alignSelf = 'flex-end';
      div.style.background = 'var(--color-gold, #c5a880)';
      div.style.color = '#000';
      div.style.fontWeight = '500';
      div.style.padding = '10px 14px';
      div.style.borderRadius = '14px 14px 0px 14px';
      div.style.maxWidth = '80%';
    } else {
      div.style.alignSelf = 'flex-start';
      div.style.background = 'rgba(255,255,255,0.05)';
      div.style.color = '#fff';
      div.style.padding = '10px 14px';
      div.style.borderRadius = '14px 14px 14px 0px';
      div.style.maxWidth = '80%';
      div.style.border = '1px solid rgba(255,255,255,0.03)';
    }

    div.innerHTML = escapeHTML(text).replace(/\n/g, '<br>');
    messagesArea.appendChild(div);
  }

  function appendTypingIndicator() {
    const messagesArea = document.getElementById('helpbot-messages');
    const div = document.createElement('div');
    div.style.alignSelf = 'flex-start';
    div.style.background = 'rgba(255,255,255,0.05)';
    div.style.padding = '12px 16px';
    div.style.borderRadius = '14px 14px 14px 0px';
    div.style.display = 'flex';
    div.style.gap = '4px';
    div.innerHTML = `
      <div style="width: 6px; height: 6px; background: #c5a880; border-radius: 50%; animation: bounce 1.2s infinite ease-in-out;"></div>
      <div style="width: 6px; height: 6px; background: #c5a880; border-radius: 50%; animation: bounce 1.2s infinite ease-in-out 0.2s;"></div>
      <div style="width: 6px; height: 6px; background: #c5a880; border-radius: 50%; animation: bounce 1.2s infinite ease-in-out 0.4s;"></div>
    `;
    
    // Inject dynamic CSS for bounce if not already injected
    if (!document.getElementById('bounce-anim')) {
      const style = document.createElement('style');
      style.id = 'bounce-anim';
      style.innerHTML = `
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }
      `;
      document.head.appendChild(style);
    }

    messagesArea.appendChild(div);
    return div;
  }

  // Dynamic Matching & API routing
  async function getBotResponse(userMsg) {
    const key = localStorage.getItem('geminiAPIKey');
    if (key) {
      return await fetchGeminiResponse(userMsg, key);
    }
    
    // Fallback Offline Lookup
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getOfflineResponse(userMsg));
      }, 700);
    });
  }

  // Call Google Gemini directly client-side
  async function fetchGeminiResponse(userMsg, key) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;
      
      const contextPrompt = `You are TriumphHelpBot, an expert AI assistant for Triumph Motorcycles. You speak with a premium, elegant, British brand-focused tone. Answer user queries accurately and concisely in 2-3 sentences max. Do not invent details outside of this context.
Context Details:
- Speed 400 (Classics, ₹ 2.34 Lakh): 398cc single, 40 PS, 176 kg.
- Speed T4 (Classics, ₹ 1.93 Lakh): 398cc single, 31 PS, 178 kg.
- Scrambler 400 X (Classics, ₹ 2.59 Lakh): 398cc single, 40 PS, 179 kg.
- Trident 660 (Roadster, ₹ 8.99 Lakh): 660cc triple, 81 PS, 189 kg.
- Daytona 660 (Sport, ₹ 9.88 Lakh): 660cc triple, 95 PS, 201 kg.
- Street Triple 765 RS (Roadster, ₹ 12.10 Lakh): 765cc triple, 130 PS, 188 kg.
- Tiger 1200 Rally (Adventure, ₹ 19.19 Lakh): 1160cc triple, 150 PS, 245 kg.
- Bonneville Bobber (Classics, ₹ 13.52 Lakh): 1200cc twin, 78 PS, 251 kg.
- Rocket 3 Storm R (Cruiser, ₹ 24.03 Lakh): 2458cc triple, 182 PS, 317 kg.
- TF 250-X (MX/Dirt, ₹ 7.50 Lakh): 250cc single, 48 PS, 104 kg.
User Question: "${userMsg}"`;

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: contextPrompt }] }]
        })
      });

      const data = await response.json();
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        return data.candidates[0].content.parts[0].text;
      }
      return "I connected to Gemini, but could not parse the response. Try checking your API key status.";
    } catch (err) {
      console.error(err);
      return "Failed to establish a live connection with Gemini API. Check your internet connection or key parameters.";
    }
  }

  // Local matching engine logic
  function getOfflineResponse(msg) {
    const q = msg.toLowerCase();

    // Scan for model matches
    let matchedKey = null;
    for (let k in botSpecs) {
      if (q.includes(k)) {
        matchedKey = k;
        break;
      }
    }

    if (matchedKey) {
      const spec = botSpecs[matchedKey];
      const name = matchedKey.toUpperCase();
      
      if (q.includes('price') || q.includes('cost') || q.includes('lakh') || q.includes('how much')) {
        return `The Triumph ${name} has an ex-showroom price of ${spec.price} in India.`;
      }
      if (q.includes('power') || q.includes('hp') || q.includes('torque') || q.includes('performance')) {
        return `The ${name} engine delivers ${spec.power} of peak power and ${spec.torque} of torque.`;
      }
      if (q.includes('weight')) {
        return `The wet weight of the ${name} is ${spec.weight}.`;
      }
      if (q.includes('height') || q.includes('seat')) {
        return `The seat height of the ${name} is ${spec.height}.`;
      }
      return `Here are the specifications for the ${name}:\n- Price: ${spec.price}\n- Engine: ${spec.engine}\n- Power: ${spec.power}\n- Weight: ${spec.weight}\n- Seat Height: ${spec.height}`;
    }

    // Category lists
    if (q.includes('adventure') || q.includes('tiger')) {
      return "Our adventure line-up includes the Tiger Sport 660, Tiger 900 GT, and the Tiger 1200 Rally Pro. Tell me which one you'd like to check!";
    }
    if (q.includes('classic') || q.includes('bonneville') || q.includes('bobber') || q.includes('scrambler')) {
      return "Triumph's Modern Classics are highly popular, including the Speed 400 (₹ 2.34L), Bonneville Bobber (₹ 13.52L), Bonneville T120, and Scrambler 400 X.";
    }
    if (q.includes('roadster') || q.includes('trident') || q.includes('street triple')) {
      return "Our roadsters pack agile triple engines, including the midweight Trident 660 (₹ 8.99L), Trident 800, Street Triple 765 RS, and Speed Triple 1200.";
    }
    if (q.includes('rocket')) {
      return "The Rocket 3 Storm features a massive 2458cc triple engine, putting out 182 PS and 225 Nm of torque. It is priced from ₹ 24.03 Lakh.";
    }

    // General queries
    if (q.includes('compare')) {
      return "You can check specifications side-by-side using our Comparison Matrix at compare.html. Just select bikes in the Showroom!";
    }
    if (q.includes('quiz') || q.includes('match') || q.includes('choose')) {
      return "Not sure which Triumph is right for you? Take our dynamic Ride Matcher Quiz at quiz.html!";
    }
    if (q.includes('hello') || q.includes('hi') || q.includes('greetings')) {
      return "Hello! I am TriumphHelpBot. Ask me about specifications, models, pricing in India, or recommend a test ride match!";
    }

    return "I am TriumphHelpBot. You can ask me about specifications (like power, seat height, or weight) and pricing for models like the Speed 400, Trident 660, Street Triple 765, or Bonneville Bobber!";
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  function scrollToBottom() {
    const area = document.getElementById('helpbot-messages');
    if (area) {
      area.scrollTop = area.scrollHeight;
    }
  }
})();
