// Homepage cart: optional "Pay with Mobile Money" straight to the shop's Airtel till.
// Nothing is charged by the website and no PIN is typed here. The customer pays from
// their own phone, then sends the transaction ID on WhatsApp for the shop to check.
// Uses cart, cartSummary(), Catalogue and esc from the homepage script.
(() => {
  const TILL = '1264243';
  const TILL_NAME = 'Essimu Uganda';
  const SHOP_NUMBER = '0756 922 058';
  const DAILY_LIMIT = 5000000;

  const button = document.getElementById('momoBtn');
  const note = document.getElementById('momoNote');
  const panel = document.getElementById('momoPanel');
  const items = document.getElementById('cartItems');
  const foot = document.getElementById('cartFoot');

  const orderLines = () => cart.map(i => `• ${Catalogue.orderName(i)} x${i.qty} = ${Catalogue.formatUGX(i.price * i.qty)}`).join('\n');
  const send = message => window.open(Catalogue.whatsappLink(message), '_blank', 'noopener');

  function hidePanel() {
    panel.style.display = 'none';
    panel.innerHTML = '';
    items.style.display = '';
    foot.style.display = cart.length ? 'block' : 'none';
  }

  function showPanel() {
    const { total, isEstimate } = cartSummary();
    if (!cart.length || isEstimate) return;
    const amount = Catalogue.formatUGX(total);
    panel.innerHTML = `
      <button type="button" class="momo-back">← Back to cart</button>
      <h3>Pay with Mobile Money</h3>
      <div class="momo-amount">${esc(amount)}</div>
      <p><strong>1. Before paying,</strong> confirm stock and delivery cost with us.</p>
      <button type="button" class="momo-secondary" data-act="confirm">Confirm on WhatsApp</button>
      ${total > DAILY_LIMIT ? '<p class="momo-warn">This is a large amount. Ask us how to pay it before you send any money.</p>' : ''}
      <p><strong>2. Pay on your Airtel line:</strong> dial <strong>*185*9#</strong>, enter till <strong>${TILL}</strong>, then the amount. Check the name shows <strong>${TILL_NAME}</strong> before you enter your PIN.</p>
      <button type="button" class="momo-secondary" data-act="copy">Copy till number ${TILL}</button>
      <p>On MTN? Send to our Airtel number <strong>${SHOP_NUMBER}</strong> (your network's sending charges apply). Confirm the registered name with us first.</p>
      <p><strong>3. Send us your payment details.</strong> We deliver after we see the money in our account.</p>
      <form novalidate>
        <label>Transaction ID from your SMS<input name="txn" autocomplete="off" maxlength="30" required></label>
        <label>Your name<input name="name" autocomplete="name" maxlength="60" required></label>
        <label>Delivery location<input name="place" autocomplete="street-address" maxlength="120" required></label>
        <div class="momo-warn" role="alert"></div>
        <button type="submit" class="cart-foot-btn">Send payment details on WhatsApp</button>
      </form>
      <p class="momo-small">Never share your Mobile Money PIN with anyone, including us.</p>`;
    items.style.display = 'none';
    foot.style.display = 'none';
    panel.style.display = 'block';
    panel.scrollTop = 0;

    panel.querySelector('.momo-back').onclick = hidePanel;
    panel.querySelector('[data-act="confirm"]').onclick = () => send(
      `Hello Essimu Uganda! Before I pay by Mobile Money, please confirm stock and delivery cost for:\n${orderLines()}\n\nTotal: ${amount}`);
    panel.querySelector('[data-act="copy"]').onclick = () => {
      if (!navigator.clipboard) { showToast('Till number: ' + TILL); return; }
      navigator.clipboard.writeText(TILL).then(() => showToast('✓ Till number copied', 'success'), () => showToast('Till number: ' + TILL));
    };
    const form = panel.querySelector('form');
    form.onsubmit = event => {
      event.preventDefault();
      const value = field => form.elements.namedItem(field).value.trim();
      const txn = value('txn').replace(/\s+/g, '');
      const error = form.querySelector('[role="alert"]');
      if (!/^[A-Za-z0-9.\-]{6,30}$/.test(txn)) { error.textContent = 'Enter the transaction ID from your payment SMS.'; return; }
      if (!value('name') || !value('place')) { error.textContent = 'Enter your name and delivery location.'; return; }
      error.textContent = '';
      send(`Hello Essimu Uganda! I have paid by Mobile Money.\n\n${orderLines()}\n\nAmount: ${amount}\nTransaction ID: ${txn}\nName: ${value('name')}\nDelivery location: ${value('place')}\n\nPlease check the payment and confirm delivery.`);
    };
  }

  // Offered only when every item has one fixed price.
  function refresh() {
    hidePanel();
    const { isEstimate } = cartSummary();
    button.style.display = isEstimate ? 'none' : '';
    note.textContent = isEstimate ? 'Mobile Money payment is available once we confirm the exact price on WhatsApp.' : '';
  }

  button.addEventListener('click', showPanel);
  document.addEventListener('cart:changed', refresh);
})();
