export function normalizeFightMethod(value) {
  if (typeof value !== 'string') return null;
  const label = value.trim();

  if (/\bdraw\b/i.test(label)) return 'Draw';
  if (/\b(?:no[\s-]*contest|nc)\b/i.test(label)) return 'No Contest';

  if (/^u\s*dec$|\b(?:decision[\s()-]*unanimous|unanimous[\s()-]*decision)\b/i.test(label)) {
    return 'Decision - Unanimous';
  }
  if (/^s\s*dec$|\b(?:decision[\s()-]*split|split[\s()-]*decision)\b/i.test(label)) {
    return 'Decision - Split';
  }
  if (/^m\s*dec$|\b(?:decision[\s()-]*majority|majority[\s()-]*decision)\b/i.test(label)) {
    return 'Decision - Majority';
  }
  if (/\bdecision\b/i.test(label)) return 'Decision';
  if (/\b(?:ko|tko|knockout)\b/i.test(label)) return 'KO/TKO';
  if (/\b(?:submission|sub)\b/i.test(label)) return 'Submission';
  if (/\b(?:disqualification|dq)\b/i.test(label)) return 'DQ';

  return null;
}
