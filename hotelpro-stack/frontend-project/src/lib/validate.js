const RWANDAN_PHONE = /^(?:\+2507[0-9]{8}|07[0-9]{8})$/;
const NAME_ONLY = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/;

export function isValidRwandanPhone(v) {
  if (!v) return true;
  return RWANDAN_PHONE.test(v.trim());
}

export function isValidName(v) {
  if (!v) return true;
  return NAME_ONLY.test(v.trim());
}

export function formatPhone(v) {
  if (!v) return v;
  const d = v.replace(/\D/g, "");
  if (d.length === 9 && d.startsWith("7")) return "0" + d;
  if (d.length === 12 && d.startsWith("250")) return "+" + d;
  return v;
}

export function validateForm(fields, data) {
  const e = {};
  for (const f of fields) {
    const val = data[f.key];
    const req = f.rules?.required ?? f.required;
    if (req && !val?.toString().trim()) {
      e[f.key] = `${f.label} is required`;
      continue;
    }
    if (!val?.toString().trim()) continue;
    if (f.rules?.phone) {
      if (!isValidRwandanPhone(val)) {
        e[f.key] = `Enter a valid Rwandan phone (07XXXXXXXX or +2507XXXXXXXX)`;
      }
    }
    if (f.rules?.name) {
      if (!isValidName(val)) {
        e[f.key] = `${f.label} must contain only letters`;
      }
    }
  }
  return e;
}
