import { useMemo } from 'react'

const KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'async', 'await', 'return', 'if', 'else', 'for', 'while',
  'import', 'export', 'from', 'default', 'new', 'class', 'extends', 'try', 'catch', 'throw',
  'of', 'in', 'typeof', 'this', 'true', 'false', 'null', 'undefined',
])

type Token = { text: string; kind: 'keyword' | 'string' | 'comment' | 'number' | 'plain' }

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = []
  const pattern =
    /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|([^\s])/g
  let match: RegExpExecArray | null
  while ((match = pattern.exec(line))) {
    const [, comment, str, num, word, whitespace, other] = match
    if (comment) tokens.push({ text: comment, kind: 'comment' })
    else if (str) tokens.push({ text: str, kind: 'string' })
    else if (num) tokens.push({ text: num, kind: 'number' })
    else if (word) tokens.push({ text: word, kind: KEYWORDS.has(word) ? 'keyword' : 'plain' })
    else if (whitespace) tokens.push({ text: whitespace, kind: 'plain' })
    else if (other) tokens.push({ text: other, kind: 'plain' })
  }
  return tokens
}

const kindClasses: Record<Token['kind'], string> = {
  keyword: 'text-accent-violet',
  string: 'text-accent-green',
  comment: 'text-text-muted italic',
  number: 'text-accent-amber',
  plain: 'text-text-primary',
}

export function CodeBlock({ code, language = 'javascript', title }: { code: string; language?: string; title?: string }) {
  const lines = useMemo(() => code.replace(/\n$/, '').split('\n'), [code])

  return (
    <div className="overflow-hidden rounded-lg border border-border-subtle bg-bg-base">
      <div className="flex items-center justify-between border-b border-border-subtle bg-bg-overlay px-3.5 py-1.5">
        <span className="text-xs font-medium text-text-muted">{title ?? language}</span>
        <span className="text-[10px] uppercase tracking-wider text-text-muted">{language}</span>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-[13px] leading-relaxed">
        <code className="font-mono">
          {lines.map((line, index) => (
            <div key={index} className="flex">
              <span className="mr-4 select-none text-text-muted/50">{String(index + 1).padStart(2, '0')}</span>
              <span>
                {tokenizeLine(line).map((token, tokenIndex) => (
                  <span key={tokenIndex} className={kindClasses[token.kind]}>
                    {token.text}
                  </span>
                ))}
                {line.length === 0 ? ' ' : null}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
