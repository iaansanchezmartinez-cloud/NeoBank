const modals = {
    nacional: {
      icon: '⚡', title: 'Transferencia Nacional / Europa', sub: 'En euros · SEPA',
      body: `
        <div class="field"><label>Desde</label>
          <select><option>Cuenta Nómina *2914</option><option>Cuenta NoCuenta *5534</option></select>
        </div>
        <div class="field"><label>IBAN destinatario</label>
          <input type="text" placeholder="ES00 0000 0000 0000 0000 0000">
        </div>
        <div class="field"><label>Nombre destinatario</label>
          <input type="text" placeholder="Nombre y apellidos">
        </div>
        <div class="field-row">
          <div class="field"><label>Importe (€)</label>
            <input type="number" placeholder="0,00">
          </div>
          <div class="field"><label>Fecha</label>
            <input type="date">
          </div>
        </div>
        <div class="field"><label>Concepto (opcional)</label>
          <input type="text" placeholder="Ej: Alquiler mayo">
        </div>
        <button class="submit-btn" onclick="submitTransfer()">Continuar →</button>
      `
    },
    internacional: {
      icon: '🌍', title: 'Transferencia Internacional', sub: 'Fuera de Europa u otras divisas',
      body: `
        <div class="field"><label>Desde</label>
          <select><option>Cuenta Nómina *2914</option><option>Cuenta NoCuenta *5534</option></select>
        </div>
        <div class="field"><label>IBAN / Número de cuenta</label>
          <input type="text" placeholder="IBAN o número de cuenta internacional">
        </div>
        <div class="field"><label>BIC / SWIFT</label>
          <input type="text" placeholder="Código BIC del banco destino">
        </div>
        <div class="field-row">
          <div class="field"><label>Importe</label>
            <input type="number" placeholder="0,00">
          </div>
          <div class="field"><label>Divisa</label>
            <select><option>EUR</option><option>USD</option><option>GBP</option><option>JPY</option></select>
          </div>
        </div>
        <div class="field"><label>Concepto (opcional)</label>
          <input type="text" placeholder="Motivo del pago">
        </div>
        <button class="submit-btn" onclick="submitTransfer()">Continuar →</button>
      `
    },
    donacion: {
      icon: '🤝', title: 'Donaciones', sub: 'Contribuye a una causa',
      body: `
        <div class="field"><label>Organización</label>
          <select>
            <option>Cruz Roja Española</option>
            <option>UNICEF España</option>
            <option>Médicos Sin Fronteras</option>
            <option>Otra organización...</option>
          </select>
        </div>
        <div class="field"><label>Importe (€)</label>
          <input type="number" placeholder="0,00">
        </div>
        <div class="field"><label>Desde</label>
          <select><option>Cuenta Nómina *2914</option><option>Cuenta NoCuenta *5534</option></select>
        </div>
        <button class="submit-btn" onclick="submitTransfer('¡Donación enviada! Gracias 🤝')">Donar →</button>
      `
    },
    consultar: {
      icon: '🔍', title: 'Consultar / Modificar', sub: 'Tus transferencias recientes',
      body: `
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${['Pedro García — 250 €','Comunidad vecinos — 85 €','Netflix — 17,99 €','María López — 50 €'].map((t,i) => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border:1.5px solid var(--gray-border);border-radius:10px;font-size:13px;">
            <div>
              <div style="font-weight:700;">${t.split('—')[0].trim()}</div>
              <div style="color:var(--gray-text);font-size:11px;">${['Hace 2 días','Hace 5 días','Hace 7 días','Hace 10 días'][i]}</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-weight:800;color:var(--dark-text);">−${t.split('—')[1].trim()}</span>
              <button onclick="showToast('Transferencia cancelada')" style="font-size:11px;font-weight:700;color:var(--orange);border:1.5px solid var(--orange);background:none;border-radius:6px;padding:3px 8px;cursor:pointer;">Cancelar</button>
            </div>
          </div>`).join('')}
        </div>
      `
    },
    limites: {
      icon: '⚙️', title: 'Configurar límites', sub: 'Personaliza tus límites de transferencia',
      body: `
        <div style="background:var(--orange-pale);border-radius:10px;padding:12px 14px;margin-bottom:16px;font-size:13px;color:var(--orange);font-weight:600;">
          🔒 Los cambios de límite requieren verificación por SMS.
        </div>
        <div class="field"><label>Límite diario (€)</label>
          <input type="number" value="3000" placeholder="3000">
        </div>
        <div class="field"><label>Límite por operación (€)</label>
          <input type="number" value="1000" placeholder="1000">
        </div>
        <div class="field"><label>Límite mensual (€)</label>
          <input type="number" value="10000" placeholder="10000">
        </div>
        <button class="submit-btn" onclick="submitTransfer('Límites actualizados correctamente ✓')">Guardar cambios</button>
      `
    }
  };

  function openModal(key) {
    const m = modals[key];
    document.getElementById('m-icon').textContent = m.icon;
    document.getElementById('m-title').textContent = m.title;
    document.getElementById('m-sub').textContent = m.sub;
    document.getElementById('m-body').innerHTML = m.body;
    document.getElementById('modal-overlay').style.display = 'flex';
  }

  function closeModal() {
    document.getElementById('modal-overlay').style.display = 'none';
  }

  document.getElementById('modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  function submitTransfer(msg = 'Transferencia enviada correctamente ✓') {
    closeModal();
    showToast(msg);
  }

  function showToast(msg = 'Acción completada') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }