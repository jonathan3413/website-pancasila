// Hanya Project URL + Publishable Key (aman untuk publik). JANGAN taruh Secret Key di sini.
window.PD = window.PD || {};
PD.SUPABASE_URL = 'https://uqkmofjyzosqaogydvos.supabase.co';
PD.SUPABASE_KEY = 'sb_publishable_4L7u-RE5GMm_pXmEPzQUQA_vsjAKB-i';
PD.sb = null;
try {
  if (window.supabase && PD.SUPABASE_KEY) PD.sb = window.supabase.createClient(PD.SUPABASE_URL, PD.SUPABASE_KEY);
} catch (e) { console.warn('Supabase tidak dapat diinisialisasi', e); }

