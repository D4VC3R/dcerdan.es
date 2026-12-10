import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SegmentBar from '@/components/ui/SegmentBar'

const filledSegments = (bar: HTMLElement): number =>
  [...bar.children].filter((segment) => segment.getAttribute('data-filled') === 'true').length

describe('SegmentBar', () => {
  it('se anuncia como barra de progreso, en porcentaje', () => {
    render(<SegmentBar value={0.72} label="Lectura" />)

    const bar = screen.getByRole('progressbar', { name: 'Lectura' })
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
    expect(bar).toHaveAttribute('aria-valuenow', '72')
  })

  it.each([
    { value: 0, filled: 0 },
    { value: 0.5, filled: 20 },
    { value: 1, filled: 40 },
  ])('con $value rellena $filled de los 40 segmentos', ({ value, filled }) => {
    render(<SegmentBar value={value} label="Lectura" />)

    const bar = screen.getByRole('progressbar')
    expect(bar.children).toHaveLength(40)
    expect(filledSegments(bar)).toBe(filled)
  })

  it('no se sale de 0 y 100 aunque le llegue un valor fuera de rango', () => {
    render(<SegmentBar value={1.3} label="Lectura" />)

    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')
  })
})
