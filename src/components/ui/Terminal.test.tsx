import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Terminal from '@/components/ui/Terminal'

describe('Terminal', () => {
  it('presenta cada orden como un término y sus líneas como su definición', () => {
    render(
      <Terminal
        entries={[
          { command: 'whoami', output: ['David Cerdán'] },
          { command: 'busco', output: ['Alicante y Elche', 'presencial o híbrido'] },
        ]}
      />,
    )

    const terms = screen.getAllByRole('term')
    expect(terms.map((term) => term.textContent)).toEqual(['> whoami', '> busco'])

    const definitions = screen.getAllByRole('definition')
    expect(definitions.map((definition) => definition.textContent)).toEqual([
      'David Cerdán',
      'Alicante y Elche',
      'presencial o híbrido',
    ])
  })
})
