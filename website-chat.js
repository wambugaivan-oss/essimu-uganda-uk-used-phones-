(() => {
  if (window.__essimuWebsiteChatLoaded) return;
  window.__essimuWebsiteChatLoaded = true;

  const style = document.createElement("style");
  style.textContent = `
    #essimu-chat-launcher{position:fixed;right:22px;bottom:22px;z-index:99990;border:0;border-radius:999px;background:#16a34a;color:#fff;padding:14px 19px;font:700 14px system-ui,sans-serif;box-shadow:0 8px 28px #0003;cursor:pointer}
    #essimu-chat-panel{position:fixed;right:22px;bottom:84px;z-index:99990;width:min(360px,calc(100vw - 28px));height:min(540px,calc(100dvh - 115px));background:#fff;color:#111827;border:1px solid #e5e7eb;border-radius:18px;box-shadow:0 18px 60px #0004;display:none;overflow:hidden;font:14px system-ui,sans-serif}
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
    @media(max-width:480px){#essimu-chat-launcher{right:14px;bottom:14px}#essimu-chat-panel{right:8px;bottom:72px;width:calc(100vw - 16px);height:min(570px,calc(100dvh - 88px))}}
  `;
  document.head.appendChild(style);

  const launcher = document.createElement("button");
  launcher.id = "essimu-chat-launcher";
  launcher.type = "button";
  launcher.textContent = "Chat with us";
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