// Tokenize serialized JSON so punctuation, escaping and copy/paste stay intact.
export function JsonDocument({ value }: { value: unknown }) {
  const json = JSON.stringify(value, null, 2) ?? "null";
  const tokens = json.split(/("(?:\\.|[^"\\])*"\s*:|"(?:\\.|[^"\\])*"|\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g);

  return (
    <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-sm leading-7">
      <code>{tokens.map((token, index) => {
        if (token.startsWith('"')) {
          if (token.endsWith(":")) {
            return <span key={index} className="text-monitor-amber">{token}</span>;
          }
          const text: string = JSON.parse(token);
          if (/^(https?:\/\/|mailto:)/i.test(text)) {
            return <a key={index} href={text} className="focus-ring rounded text-green-crt underline underline-offset-4">{token}</a>;
          }
          return <span key={index} className="text-green-crt">{token}</span>;
        }
        if (/^(true|false|null|-?\d)/.test(token)) {
          return <span key={index} className="text-sky-300">{token}</span>;
        }
        return <span key={index} className="text-gray-300">{token}</span>;
      })}</code>
    </pre>
  );
}
