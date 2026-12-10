import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BrowserFrame from '@/components/ui/BrowserFrame'

describe('BrowserFrame', () => {
  it('sin imagen enseña el aviso de captura pendiente', () => {
    render(<BrowserFrame label="kudos.dcerdan.es" pendingText="Captura pendiente" />)

    expect(screen.getByText('Captura pendiente')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('con imagen la enseña con su texto alternativo', () => {
    render(
      <BrowserFrame
        label="kudos.dcerdan.es"
        image={{ src: '/capturas/kudos.webp', alt: 'Ranking de Kudos' }}
        pendingText="Captura pendiente"
      />,
    )

    expect(screen.getByRole('img', { name: 'Ranking de Kudos' })).toHaveAttribute(
      'src',
      '/capturas/kudos.webp',
    )
    expect(screen.queryByText('Captura pendiente')).not.toBeInTheDocument()
  })
})
