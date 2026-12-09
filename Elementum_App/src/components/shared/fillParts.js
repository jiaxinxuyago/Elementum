// ===================================================================
// ELEMENTUM · fillParts: a line of the content file as the pieces a page prints (B26 G4, 9 December 2026)
// ===================================================================
// A line read from the content file with its fill-ins ({name}) given values, as the pieces a page prints one after
// another: the words between the fill-ins, and each value as it was handed. React makes one text node of each piece, as
// the JSX did when the line was typed in it with its values between braces, so the browser shapes the same pieces and
// draws the same pixels. A value that is an empty string stays a piece (the JSX printed it too). A fill-in with no
// value stays as it is written. The same rule as almanacWords.js fillParts (B26 G3), which also drops empty values.
// ===================================================================
export const fillParts = (text, values = {}) => String(text ?? '').split(/(\{[^{}]+\})/).flatMap((s) => {
  const m = /^\{([^{}]+)\}$/.exec(s);
  if (m && values[m[1]] != null) return [values[m[1]]];
  return s === '' ? [] : [s];
});
