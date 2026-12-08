import { ButtonLink } from '../components/Button'
import { BrowserMockup } from '../components/BrowserMockup'
import { Container } from '../components/Container'
import { LinkRow } from '../components/Controls'
import { notFound } from '../content'

export function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="aurora-wash relative isolate overflow-hidden pb-24 pt-36 sm:pt-44">
      <Container size="md" className="flex flex-col items-center text-center">
        <BrowserMockup variant="landing" label="" className="w-full max-w-[300px] opacity-80" />
        <p className="mt-8 text-[15px] font-medium text-violet-text">Erro 404</p>
        <h1 id="nf-title" className="display mt-3 text-[48px] sm:text-[64px]">
          {notFound.title}
        </h1>
        <p className="mt-4 max-w-[460px] text-[17px] text-muted">{notFound.body}</p>
        <ButtonLink href="/" size="lg" className="mt-8">
          Voltar para o início
        </ButtonLink>
        <ul className="mt-14 w-full max-w-[520px] text-left">
          <li>
            <LinkRow href="/servicos" title="Serviços" body="Do conteúdo ao site no ar." />
          </li>
          <li>
            <LinkRow href="/solucoes" title="Soluções" body="Site institucional ou landing page." />
          </li>
          <li>
            <LinkRow href="/contato" title="Contato" body="Fale com a nossa equipe." />
          </li>
        </ul>
      </Container>
    </section>
  )
}
