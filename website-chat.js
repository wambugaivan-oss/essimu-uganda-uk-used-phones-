(() => {
  if (window.__essimuWebsiteChatLoaded) return;
  window.__essimuWebsiteChatLoaded = true;

  const style = document.createElement("style");
  style.textContent = `
    #essimu-chat-launcher{position:fixed;right:84px;bottom:20px;z-index:99990;width:48px;height:48px;display:grid;place-items:center;border:0;border-radius:50%;background:#16a34a;color:#fff;padding:0;box-shadow:0 5px 18px #0003;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}
    #essimu-chat-launcher:hover{transform:translateY(-2px);box-shadow:0 8px 22px #0004}
    #essimu-chat-launcher svg{width:23px;height:23px;display:block}
    #essimu-chat-panel{position:fixed;right:20px;bottom:82px;z-index:99990;width:min(330px,calc(100vw - 28px));height:min(480px,calc(100dvh - 105px));background:#fff;color:#111827;border:1px solid #e5e7eb;border-radius:18px;box-shadow:0 18px 60px #0004;display:none;overflow:hidden;font:14px system-ui,sans-serif}
    #essimu-chat-panel.open{display:flex;flex-direction:column}
    #essimu-chat-head{background:#111827;color:#fff;padding:16px;display:flex;align-items:center;justify-content:space-between}
    #essimu-chat-head strong{font-size:15px}#essimu-chat-head small{display:block;color:#cbd5e1;margin-top:3px}
    #essimu-chat-close{background:transparent;color:#fff;border:0;font-size:23px;cursor:pointer}
    #essimu-chat-body{padding:16px;overflow:auto;flex:1;background:#f8fafc}
    .essimu-chat-bubble{max-width:90%;padding:11px 13px;border-radius:13px;margin:0 0 10px;line-height:1.45;white-space:pre-wrap}
    .essimu-chat-bubble.bot{background:#e5e7eb;color:#111827;border-bottom-left-radius:4px}
    .essimu-chat-bubble.user{background:#2563eb;color:#fff;margin-left:auto;border-bottom-right-radius:4px}
    #essimu-chat-form{padding:12px;border-top:1px solid #e5e7eb;display:grid;gap:8px;background:#fff}
    #essimu-chat-form input,#essimu-chat-form textarea{width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:9px;padding:10px;font:14px system-ui,sans-serif;color:#111827;background:#fff}
    #essimu-chat-form textarea{resize:vertical;min-height:66px}
    #essimu-chat-send{border:0;border-radius:9px;background:#16a34a;color:#fff;font-weight:700;padding:11px;cursor:pointer}
    #essimu-chat-send:disabled{opacity:.6;cursor:wait}
    #essimu-chat-note{font-size:11px;color:#64748b;text-align:center}
    @media(max-width:480px){#essimu-chat-launcher{right:82px;bottom:16px;width:44px;height:44px}#essimu-chat-launcher svg{width:21px;height:21px}#essimu-chat-panel{right:8px;bottom:70px;width:calc(100vw - 16px);height:min(500px,calc(100dvh - 88px))}}
  `;
  document.head.appendChild(style);

  const launcher = document.createElement("button");
  launcher.id = "essimu-chat-launcher";
  launcher.type = "button";
  launcher.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg>';
  launcher.setAttribute("aria-label", "Open customer support chat");

  const panel = document.createElement("section");
  panel.id = "essimu-chat-panel";
  panel.setAttribute("aria-label", "Customer support chat");
  panel.innerHTML = `
    <header id="essimu-chat-head"><div><strong>ESSIMU Uganda</strong><small>Website customer support</small></div><button id="essimu-chat-close" type="button" aria-label="Close chat">×</button></header>
    <div id="essimu-chat-body"><div class="essimu-chat-bubble bot">Hello! Welcome to ESSIMU Uganda. Tell us what device or repair you need help with. Leave your phone number and we'll get back to you.</div></div>
    <form id="essimu-chat-form">
      <input name="name" maxlength="100" placeholder="Your name (optional)" autocomplete="name">
      <input name="phone" maxlength="40" placeholder="Phone / WhatsApp number (optional)" autocomplete="tel">
      <textarea name="message" maxlength="2000" placeholder="Type your message..." required></textarea>
      <button id="essimu-chat-send" type="submit">Send message</button>
      <div id="essimu-chat-note">Your message is sent securely to our support team.</div>
    </form>`;
  document.body.append(launcher, panel);

  const body = panel.querySelector("#essimu-chat-body");
  const form = panel.querySelector("#essimu-chat-form");
  const send = panel.querySelector("#essimu-chat-send");
  const addBubble = (text, type) => {
    const bubble = document.createElement("div");
    bubble.className = "essimu-chat-bubble " + type;
    bubble.textContent = text;
    body.appendChild(bubble);
    body.scrollTop = body.scrollHeight;
  };
  let sessionId = "";
  try { sessionId = sessionStorage.getItem("essimu_web_chat_session") || ""; } catch (_) {}
  const endpoint = "https://ptlciktuhfmmbrgmowid.supabase.co/functions/v1/website-chat";

  launcher.addEventListener("click", () => panel.classList.toggle("open"));
  panel.querySelector("#essimu-chat-close").addEventListener("click", () => panel.classList.remove("open"));
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const message = String(values.get("message") || "").trim();
    if (!message) return;
    const name = String(values.get("name") || "").trim();
    const phone = String(values.get("phone") || "").trim();
    addBubble(message, "user");
    form.elements.message.value = "";
    send.disabled = true;
    send.textContent = "Sending…";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, name, phone, message })
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Message not sent");
      sessionId = result.sessionId;
      try { sessionStorage.setItem("essimu_web_chat_session", sessionId); } catch (_) {}
      addBubble(result.reply, "bot");
    } catch (error) {
      addBubble("Sorry, your message could not be sent. Please try again or contact us by WhatsApp.", "bot");
      console.error("Website chat:", error);
    } finally {
      send.disabled = false;
      send.textContent = "Send message";
    }
  });
})();