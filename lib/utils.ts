export function preventWidow(text: string): string {
  return text.replace(/\s+([^\s]+)\s*$/, (_, lastWord: string) =>
    lastWord.length <= 24 ? `\u00A0${lastWord}` : ` ${lastWord}`
  );
}
