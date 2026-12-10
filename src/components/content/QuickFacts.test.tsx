import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import QuickFacts from '@/components/content/QuickFacts'
import { profile } from '@/data/profile'
import { stackByLevel } from '@/data/stack'
import { renderWithProviders } from '@/test/render'

describe('QuickFacts', () => {
  it('presenta los datos del perfil como órdenes y sus respuestas', () => {
    const solidStack = stackByLevel('solid')
    renderWithProviders(<QuickFacts profile={profile} solidStack={solidStack} />)

    // jsdom no calcula el nombre de una figura a partir de su figcaption, así que se busca dentro.
    expect(within(screen.getByRole('figure')).getByText('Ficha rápida')).toBeInTheDocument()

    const terms = screen.getAllByRole('term')
    expect(terms.map((term) => term.textContent)).toEqual([
      '> whoami',
      '> ubicacion',
      '> busco',
      '> stack --solido',
    ])

    const definitions = screen.getAllByRole('definition')
    expect(definitions.map((definition) => definition.textContent)).toEqual([
      `${profile.name} · ${profile.headline.es}`,
      profile.location.es,
      ...profile.lookingFor.es,
      solidStack.map((item) => item.name).join(' · '),
    ])
  })
})
