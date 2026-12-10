import { Fragment } from 'react'

export interface TerminalEntry {
  readonly command: string
  readonly output: readonly string[]
}

interface TerminalProps {
  readonly entries: readonly TerminalEntry[]
}

/** Órdenes y respuestas de una terminal, como lista de definiciones: cada orden define su salida. */
const Terminal = ({ entries }: TerminalProps) => {
  return (
    <>
      <dl className="terminal-boot">
        {entries.map((entry) => (
          <Fragment key={entry.command}>
            <dt className="text-phosphor-bright">
              <span aria-hidden="true">{'> '}</span>
              {entry.command}
            </dt>
            {entry.output.map((line) => (
              <dd key={line} className="ml-[2ch] text-phosphor">
                {line}
              </dd>
            ))}
          </Fragment>
        ))}
      </dl>
      <p aria-hidden="true" className="flex items-center gap-[1ch] text-phosphor-bright">
        {'>'}
        <span className="terminal-cursor block h-[1em] w-[1ch] bg-phosphor-bright" />
      </p>
    </>
  )
}

export default Terminal
