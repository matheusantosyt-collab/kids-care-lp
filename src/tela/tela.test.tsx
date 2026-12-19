import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PAINEIS, Tela } from './Tela'
import { Servicos } from './paineis/Servicos'
import { Matriculas } from './paineis/Matriculas'
import { Visite } from './paineis/Visite'
import { content } from '../content'

function setup() {
  history.replaceState(null, '', '/')
  render(<Tela />)
  return userEvent.setup()
}

const atual = () => screen.getAllByRole('link', { current: 'page' })[0].textContent

describe('Tela única', () => {
  it('mostra os 5 painéis nas abas e começa no Início, com a seta de voltar explicada', () => {
    setup()
    const nav = screen.getAllByRole('navigation', { name: 'Painéis' })[0]
    expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual(PAINEIS.map((p) => p.rotulo))
    expect(atual()).toBe('Início')
    const prev = screen.getByRole('button', { name: 'Painel anterior' })
    expect(prev).toBeDisabled()
    expect(prev).toHaveAttribute('title', 'Você já está no primeiro painel')
  })

  it('troca de painel pela seta, pela aba e pelo teclado, e atualiza o endereço', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Próximo painel' }))
    expect(atual()).toBe('O espaço')
    expect(location.hash).toBe('#espaco')

    await user.click(screen.getAllByRole('link', { name: 'Serviços' })[0])
    expect(atual()).toBe('Serviços')

    act(() => {
      fireEvent.keyDown(window, { key: 'End' })
    })
    expect(atual()).toBe('Visite')
    expect(screen.getByRole('button', { name: 'Próximo painel' })).toHaveAttribute('title', 'Este é o último painel')
  })

  it('a ação principal leva ao WhatsApp da escola', () => {
    setup()
    const cta = screen.getAllByRole('link', { name: /Agende uma visita/ })[0]
    expect(cta).toHaveAttribute('href', content.contato.whatsappLink)
    expect(content.contato.whatsappLink).toMatch(/^https:\/\/wa\.me\/5581999371350\?text=/)
  })

  it('abre direto no painel do endereço (#visite)', () => {
    history.replaceState(null, '', '/#visite')
    render(<Tela />)
    expect(atual()).toBe('Visite')
  })
})

describe('painéis', () => {
  it('Serviços: o escolhido fica marcado e a ficha mostra o texto dele', async () => {
    const user = userEvent.setup()
    render(<Servicos />)
    await user.click(screen.getByRole('button', { name: 'Colônia de férias' }))
    expect(screen.getByRole('button', { name: 'Colônia de férias' })).toHaveAttribute('aria-pressed', 'true')
    expect(await screen.findByText(content.servicos[4].texto)).toBeInTheDocument()
  })

  it('Serviços não lista transporte escolar (aguarda confirmação da escola)', () => {
    const { container } = render(<Servicos />)
    expect(container.textContent).not.toMatch(/transporte/i)
  })

  it('Matrículas: clicar no cartaz de trás traz ele para a frente', async () => {
    const user = userEvent.setup()
    render(<Matriculas />)
    const colonia = screen.getByRole('button', { name: /Colônia de Férias 2027/ })
    expect(colonia).toHaveAttribute('aria-pressed', 'false')
    await user.click(colonia)
    expect(colonia).toHaveAttribute('aria-pressed', 'true')
  })

  it('Visite: mostra o endereço e o mapa', () => {
    render(<Visite />)
    expect(screen.getByText(content.contato.rua)).toBeInTheDocument()
    expect(screen.getByTitle(/Mapa:/)).toHaveAttribute('src', content.contato.mapaEmbed)
  })
})
