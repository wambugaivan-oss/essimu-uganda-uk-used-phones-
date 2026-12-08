(() => {
  if (window.__essimuWebsiteChatLoaded) return;
  window.__essimuWebsiteChatLoaded = true;

  const style = document.createElement("style");
  style.textContent = `
    #essimu-contact-wrap{position:fixed;right:18px;bottom:18px;z-index:99995;font:14px system-ui,sans-serif}
    #essimu-chat-launcher{width:54px;height:54px;display:grid;place-items:center;border:0;border-radius:50%;background:#16a34a;color:#fff;padding:0;box-shadow:0 6px 22px #16a34a55;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}
    #essimu-chat-launcher:hover{transform:translateY(-2px);box-shadow:0 9px 26px #16a34a66}
    #essimu-chat-launcher svg{width:29px;height:29px;display:block}
    #essimu-contact-menu{position:absolute;right:0;bottom:68px;width:248px;padding:9px;background:#fff;border:1px solid #e5e7eb;border-radius:17px;box-shadow:0 14px 42px #0002;display:none;gap:6px}
    #essimu-contact-menu.open{display:grid}
    .essimu-contact-option{display:flex;align-items:center;gap:12px;padding:12px;border:0;border-radius:12px;background:#fff;color:#111827;text-align:left;cursor:pointer;width:100%}
    .essimu-contact-option:hover{background:#f3f4f6}
    .essimu-contact-icon{width:38px;height:38px;flex:0 0 38px;border-radius:12px;display:grid;place-items:center;color:#fff}
    .essimu-contact-icon svg{width:21px;height:21px;display:block}
    .essimu-contact-option strong{display:block;font-size:13px}
    .essimu-contact-option small{display:block;color:#64748b;font-size:11px;margin-top:2px}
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
    @media(max-width:480px){#essimu-contact-wrap{right:16px;bottom:16px}#essimu-chat-launcher{width:52px;height:52px}#essimu-chat-launcher svg{width:28px;height:28px}#essimu-contact-menu{width:238px;bottom:64px}#essimu-chat-panel{right:8px;bottom:78px;width:calc(100vw - 16px);height:min(500px,calc(100dvh - 96px))}}
  `;
  document.head.appendChild(style);

  // Replace the old standalone WhatsApp float button with one unified contact launcher.
  document.querySelectorAll(".float-wa").forEach((node) => node.remove());
  const contactWrap = document.createElement("div");
  contactWrap.id = "essimu-contact-wrap";
  const launcher = document.createElement("button");
  launcher.id = "essimu-chat-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Choose WhatsApp or website chat");
  launcher.setAttribute("aria-expanded", "false");
  launcher.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9a9.84 9.84 0 0 1 7.01 2.91 9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.44 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.08-.13-.27-.2-.57-.35Z"/></svg>';
  const contactMenu = document.createElement("div");
  contactMenu.id = "essimu-contact-menu";
  contactMenu.innerHTML = '<button type="button" class="essimu-contact-option" id="essimu-open-whatsapp"><span class="essimu-contact-icon" style="background:#16a34a"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9a9.84 9.84 0 0 1 7.01 2.91 9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.44 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.08-.13-.27-.2-.57-.35Z"/></svg></span><span><strong>WhatsApp</strong><small>Message us on WhatsApp</small></span></button><button type="button" class="essimu-contact-option" id="essimu-open-webchat"><span class="essimu-contact-icon" style="background:#2563eb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg></span><span><strong>Website chat</strong><small>Chat with our support assistant</small></span></button>';
  contactWrap.append(contactMenu, launcher);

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
  document.body.append(contactWrap, panel);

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
  const seenReplyIds = new Set();
  async function pollReplies() {
    if (!sessionId || !panel.classList.contains("open")) return;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "poll", sessionId })
      });
      const result = await response.json();
      if (!response.ok || !result.ok || !Array.isArray(result.messages)) return;
      result.messages.forEach((item) => {
        if (!seenReplyIds.has(item.id)) {
          seenReplyIds.add(item.id);
          addBubble(item.message, "bot");
        }
      });
    } catch (error) {
      console.warn("Could not refresh website chat replies:", error);
    }
  }
  window.setInterval(pollReplies, 5000);

  const whatsappUrl = "https://wa.me/256756922058?text=Hello%2C%20I%20want%20to%20contact%20ESSIMU%20Uganda";
  const closeContactMenu = () => {
    contactMenu.classList.remove("open");
    launcher.setAttribute("aria-expanded", "false");
  };
  launcher.addEventListener("click", () => {
    const open = contactMenu.classList.toggle("open");
    launcher.setAttribute("aria-expanded", String(open));
  });
  contactMenu.querySelector("#essimu-open-whatsapp").addEventListener("click", () => {
    window.open(whatsappUrl, "_blank", "noopener");
    closeContactMenu();
  });
  contactMenu.querySelector("#essimu-open-webchat").addEventListener("click", () => {
    closeContactMenu();
    panel.classList.add("open");
    pollReplies();
  });
  document.addEventListener("click", (event) => {
    if (!contactWrap.contains(event.target)) closeContactMenu();
  });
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
      pollReplies();
    } catch (error) {
      addBubble("Sorry, your message could not be sent. Please try again or contact us by WhatsApp.", "bot");
      console.error("Website chat:", error);
    } finally {
      send.disabled = false;
      send.textContent = "Send message";
    }
  });
})();