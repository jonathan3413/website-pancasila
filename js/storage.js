window.PD = window.PD || {};
PD.store = {
  get(k, d) { try { const v = localStorage.getItem('pd:' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('pd:' + k, JSON.stringify(v)); } catch {} }
};
