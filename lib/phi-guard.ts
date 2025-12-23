
export interface PHICheckResult {
  hasPHI: boolean;
  matches: string[];
  warnings: string[];
}

export function checkPHI(text: string): PHICheckResult {
  const matches: string[] = [];
  const warnings: string[] = [];
  
  // 1. Phone Numbers (US)
  // Matches: 123-456-7890, (123) 456-7890, 123.456.7890
  const phoneRegex = /(\+?1[-.]?)?\(?([0-9]{3})\)?[-. ]([0-9]{3})[-. ]([0-9]{4})/g;
  const phones = text.match(phoneRegex);
  if (phones) {
      matches.push(...phones.map(p => `Phone Number: ${p}`));
  }

  // 2. SSN
  // Matches: 000-00-0000
  const ssnRegex = /\b(?!000|666)[0-8][0-9]{2}-(?!00)[0-9]{2}-(?!0000)[0-9]{4}\b/g;
  const ssns = text.match(ssnRegex);
  if (ssns) {
      matches.push(...ssns.map(s => `SSN: ${s}`));
  }

  // 3. Email Addresses
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = text.match(emailRegex);
  if (emails) {
      matches.push(...emails.map(e => `Email: ${e}`));
  }

  // 4. Dates (MM/DD/YYYY or YYYY-MM-DD)
  // Strict block on exact dates which are HIPAA identifier
  const dateRegex = /\b(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})|(\d{4}[/-]\d{1,2}[/-]\d{1,2})\b/g;
  const dates = text.match(dateRegex);
  if (dates) {
      matches.push(...dates.map(d => `Date: ${d}`));
  }
  
  // 5. Patient Names (Heuristic - Captalized words that aren't start of sentence?)
  // Too hard to do effectively with Regex without tons of false positives.
  // We'll rely on the user manual check + specific fields.
  
  return {
      hasPHI: matches.length > 0,
      matches,
      warnings
  };
}
