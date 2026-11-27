import { motion as m } from 'motion/react'
import { Menu, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'

import { BrowserMockup } from '../components/BrowserMockup'
import { Button, ButtonLink, IconButton, TextLink } from '../components/Button'
import type { ButtonVariant, ForceState } from '../components/Button'
import { Card, CardText } from '../components/Card'
import type { CardTone } from '../components/Card'
import { Container } from '../components/Container'
import { Badge, ChoiceGroup, Chip, EmptyState, LinkRow, Notice, SaveToggle, Skeleton, Slider, Stepper } from '../components/Controls'
import { Checkbox, Field, Input, Select, Textarea } from '../components/Field'
import { Logo, LogoMark } from '../components/Logo'
import { Newsletter } from '../components/Newsletter'
import { Pedigree } from '../components/Pedigree'
import { PostCard } from '../components/PostCard'
import { Sheet } from '../components/Sheet'
import { Streaks } from '../components/Streaks'
import { Eyebrow, SectionHeading } from '../components/Typography'
import { posts, why } from '../content'
import { colorGroups, motion, radii, shadows, spacing, typeScale } from '../lib/tokens'

const states: Array<{ label: string; force?: ForceState; disabled?: boolean; loading?: boolean }> = [
  { label: 'Padrão' },
  { label: 'Hover', force: 'hover' },
  { label: 'Foco', force: 'focus' },
  { label: 'Pressionado', force: 'pressed' },
  { label: 'Desativado', disabled: true },
  { label: 'Carregando', loading: true },
]

function Block({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-white/10 py-14">
      <h2 id={`${id}-h`} className="text-[28px] font-medium tracking-[-0.02em]">
        {title}
      </h2>
      {note ? <p className="mt-2 max-w-[640px] text-[15px] text-muted">{note}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[13px] text-faint">{children}</p>
}

function MotionDemo({ kind, run }: { kind: (typeof motion)[number]['kind']; run: number }) {
  if (kind === 'reveal')
    return (
      <m.div key={run} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="h-10 w-24 rounded-[12px] bg-white" />
    )
  if (kind === 'violet') return <LogoMark key={run} className="size-14 animate-violet shadow-glow-violet" />
  if (kind === 'float') return <BrowserMockup key={run} label="" className="w-40 animate-float" />
  if (kind === 'press')
    return (
      <Button key={run} size="sm" force="pressed">
        Pressionado
      </Button>
    )
  return (
    <div key={run} className="h-14 w-40 overflow-hidden rounded-[12px] bg-black">
      <Streaks />
    </div>
  )
}

export function StyleGuide() {
  const [run, setRun] = useState(0)
  const [sheet, setSheet] = useState(false)
  const [chip, setChip] = useState(true)
  const [saved, setSaved] = useState(false)
  const [choice, setChoice] = useState<'a' | 'b' | ''>('a')
  const [slider, setSlider] = useState(40)
  const [check, setCheck] = useState(true)
  const nav = ['colours', 'type', 'spacing', 'radii', 'shadows', 'motion', 'buttons', 'links', 'chips', 'badges', 'forms', 'feedback', 'cards', 'imagery', 'patterns']

  return (
    <div className="pb-24 pt-28 sm:pt-36">
      <Container size="xl">
        <Eyebrow>Design system</Eyebrow>
        <h1 className="display mt-3 text-[48px] sm:text-[64px]">Style guide</h1>
        <p className="mt-4 max-w-[620px] text-[18px] text-muted">
          Todos os tokens e componentes do site, renderizados pelos componentes reais. Estados são fixados com o atributo <code className="text-soft">data-force</code>. O site é escuro, então existe um único tema.
        </p>
        <nav aria-label="Seções do style guide" className="mt-8 flex flex-wrap gap-2">
          {nav.map((n) => (
            <ButtonLink key={n} href={`#${n}`} variant="secondary" size="sm" className="capitalize">
              {n}
            </ButtonLink>
          ))}
        </nav>

        <Block id="colours" title="Cores" note="Textos passam em AA sobre o preto. Roxo e violeta são para preenchimentos, brilhos e títulos grandes.">
          <div className="flex flex-col gap-8">
            {colorGroups.map((g) => (
              <div key={g.name}>
                <Label>{g.name}</Label>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {g.colors.map((c) => (
                    <li key={c.name} className="flex flex-col gap-2">
                      <span className="h-16 rounded-[16px] ring-1 ring-inset ring-white/12" style={{ background: c.hex }} />
                      <span className="text-[14px] text-white">{c.name}</span>
                      <span className="font-mono text-[13px] text-muted">{c.hex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block id="type" title="Escala tipográfica" note="Inter. Títulos com tracking negativo; o corpo mantém o espaçamento padrão.">
          <ul className="flex flex-col gap-6">
            {typeScale.map((t) => (
              <li key={t.name} className="grid gap-2 sm:grid-cols-[180px_1fr] sm:items-baseline">
                <span className="text-[13px] text-faint">
                  {t.name}
                  <span className="block font-mono">{t.size}</span>
                </span>
                <span className={`${t.cls} truncate`}>Sites que fazem sua marca crescer</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="spacing" title="Espaçamento" note="Grid de 4px do Tailwind. Estes são os passos usados no layout.">
          <ul className="flex flex-wrap items-end gap-4">
            {spacing.map((s) => (
              <li key={s} className="flex flex-col items-center gap-2">
                <span className="rounded-[4px] bg-violet" style={{ width: s, height: s }} />
                <span className="font-mono text-[13px] text-muted">{s}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="radii" title="Raios" note="Todo retângulo arredondado é um squircle; círculos verdadeiros usam a classe round.">
          <ul className="flex flex-wrap gap-4">
            {radii.map((r) => (
              <li key={r.name} className="flex flex-col items-center gap-2">
                <span className="block h-20 w-28 bg-surface-2 ring-1 ring-inset ring-white/15" style={{ borderRadius: r.px }} />
                <span className="text-[13px] text-muted">
                  {r.name} <span className="font-mono">{r.px}</span>
                </span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="shadows" title="Sombras e bordas">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shadows.map((s) => (
              <li key={s.name} className="flex flex-col gap-3">
                <span className={`relative block h-24 rounded-card bg-surface-2 ${s.cls}`} />
                <span className="text-[14px] text-white">{s.name}</span>
                <span className="font-mono text-[12px] text-muted">{s.value}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="motion" title="Movimento" note="Todo movimento não essencial para com prefers-reduced-motion.">
          <Button variant="secondary" size="sm" onClick={() => setRun((r) => r + 1)}>
            <RotateCcw className="size-4" aria-hidden />
            Repetir
          </Button>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {motion.map((t) => (
              <li key={t.name} className="flex flex-col gap-3 rounded-card bg-surface p-5">
                <div className="grid h-20 place-items-center overflow-hidden">
                  <MotionDemo kind={t.kind} run={run} />
                </div>
                <span className="text-[14px] text-white">{t.name}</span>
                <span className="text-[13px] text-muted">{t.value}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="buttons" title="Botões" note="Primary é a única ação principal por tela. As pílulas mantêm a altura por tamanho.">
          <div className="flex flex-col gap-8">
            {(['primary', 'secondary', 'ghost'] as ButtonVariant[]).map((v) => (
              <div key={v}>
                <Label>{v}</Label>
                <div className="flex flex-wrap items-center gap-3">
                  {states.map((s) => (
                    <Button key={s.label} variant={v} force={s.force} disabled={s.disabled} loading={s.loading}>
                      {s.label}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <Label>Tamanhos</Label>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Pequeno</Button>
                <Button size="md">Médio</Button>
                <Button size="lg">Grande</Button>
              </div>
            </div>
          </div>
        </Block>

        <Block id="links" title="Links e linhas">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <Label>Text link: padrão, hover, foco, discreto</Label>
              <div className="flex flex-wrap items-center gap-6">
                <TextLink href="/orcamento">Pedir orçamento</TextLink>
                <TextLink href="/orcamento" force="hover">
                  Pedir orçamento
                </TextLink>
                <TextLink href="/orcamento" force="focus">
                  Pedir orçamento
                </TextLink>
                <TextLink href="/contato" tone="muted">
                  Fale com a gente
                </TextLink>
              </div>
            </div>
            <div className="rounded-card bg-indigo-2 px-6 pb-2">
              <Label>
                <span className="block pt-4 text-white/80">Link row: padrão, hover, foco</span>
              </Label>
              <LinkRow href="/carreiras" title="Para Designers" body="Padrão" />
              <LinkRow href="/carreiras" title="Para Designers" body="Hover" force="hover" />
              <LinkRow href="/carreiras" title="Para Designers" body="Foco" force="focus" />
            </div>
          </div>
        </Block>

        <Block id="chips" title="Chips e toggles">
          <div className="flex flex-col gap-6">
            <div>
              <Label>Filter chip: selecionado, padrão, hover, foco, pressionado, desativado</Label>
              <div className="flex flex-wrap gap-2">
                <Chip selected={chip} onClick={() => setChip((c) => !c)} count={6}>
                  Interativo
                </Chip>
                <Chip selected={false} onClick={() => {}}>
                  Padrão
                </Chip>
                <Chip selected={false} onClick={() => {}} force="hover">
                  Hover
                </Chip>
                <Chip selected={false} onClick={() => {}} force="focus">
                  Foco
                </Chip>
                <Chip selected={false} onClick={() => {}} force="pressed">
                  Pressionado
                </Chip>
                <Chip selected={false} onClick={() => {}} disabled>
                  Desativado
                </Chip>
              </div>
            </div>
            <div>
              <Label>Icon button: padrão, hover, foco, pressionado, desativado</Label>
              <div className="flex gap-2">
                {(['default', 'hover', 'focus', 'pressed'] as const).map((f) => (
                  <IconButton key={f} aria-label={`Menu, ${f}`} force={f === 'default' ? undefined : f}>
                    <Menu className="size-5" aria-hidden />
                  </IconButton>
                ))}
                <IconButton aria-label="Menu, desativado" disabled className="disabled:opacity-45">
                  <Menu className="size-5" aria-hidden />
                </IconButton>
              </div>
            </div>
            <div>
              <Label>Save toggle: interativo, salvo, hover, foco</Label>
              <div className="flex gap-2">
                <SaveToggle saved={saved} onToggle={() => setSaved((s) => !s)} label="esta vaga" />
                <SaveToggle saved onToggle={() => {}} label="vaga salva" />
                <SaveToggle saved={false} onToggle={() => {}} label="vaga hover" force="hover" />
                <SaveToggle saved={false} onToggle={() => {}} label="vaga foco" force="focus" />
              </div>
            </div>
          </div>
        </Block>

        <Block id="badges" title="Badges">
          <div className="flex flex-wrap gap-2">
            <Badge>Neutro</Badge>
            <Badge tone="violet" pulse>
              Ao vivo
            </Badge>
            <Badge tone="success">Enviada</Badge>
          </div>
        </Block>

        <Block id="forms" title="Formulários" note="O Field conecta rótulo, dica e erro ao controle.">
          <div className="grid gap-6 lg:grid-cols-3">
            <Field label="Padrão" hint="Uma dica abaixo do campo.">
              {(p) => <Input {...p} placeholder="voce@empresa.com.br" />}
            </Field>
            <Field label="Hover">{(p) => <Input {...p} data-force="hover" defaultValue="Com hover" />}</Field>
            <Field label="Foco">{(p) => <Input {...p} data-force="focus" defaultValue="Com foco" />}</Field>
            <Field label="Erro" error="Informe um e-mail válido, como voce@empresa.com.br.">
              {(p) => <Input {...p} defaultValue="nao-e-email" />}
            </Field>
            <Field label="Desativado">{(p) => <Input {...p} disabled defaultValue="Desativado" />}</Field>
            <Field label="Select">
              {(p) => (
                <Select {...p} defaultValue="b">
                  <option value="a">Site institucional</option>
                  <option value="b">Loja virtual</option>
                </Select>
              )}
            </Field>
            <Field label="Textarea" optional className="lg:col-span-2">
              {(p) => <Textarea {...p} placeholder="Segmento, referências, funcionalidades." />}
            </Field>
            <div className="flex flex-col gap-4">
              <Checkbox checked={check} onChange={setCheck}>
                Checkbox interativo
              </Checkbox>
              <Checkbox checked={false} onChange={() => {}} error="Confirme para continuar.">
                Checkbox com erro
              </Checkbox>
              <Checkbox checked onChange={() => {}} disabled>
                Desativado
              </Checkbox>
            </div>
            <div className="lg:col-span-2">
              <ChoiceGroup
                legend="Choice group (selecionado, padrão)"
                columns={2}
                options={[
                  { id: 'a', label: 'Site institucional', hint: 'Empresa, clínica' },
                  { id: 'b', label: 'Loja virtual', hint: 'Vender online' },
                ]}
                value={choice}
                onChange={setChoice}
              />
            </div>
            <ChoiceGroup legend="Choice group com erro" columns={2} options={[{ id: 'x', label: 'Opção' }]} value="" onChange={() => {}} error="Escolha o tipo de projeto." />
            <Slider label="Slider" value={slider} min={0} max={100} onChange={setSlider} format={(n) => `${n}%`} />
            <div className="lg:col-span-2">
              <Label>Stepper</Label>
              <Stepper steps={['Sobre você', 'Seu projeto', 'Revisão']} current={1} />
            </div>
          </div>
        </Block>

        <Block id="feedback" title="Feedback: avisos, vazio e carregando">
          <div className="grid gap-4 lg:grid-cols-3">
            <Notice tone="info" title="Info">
              Seu rascunho é salvo neste dispositivo.
            </Notice>
            <Notice tone="success" title="Sucesso">
              Candidatura enviada.
            </Notice>
            <Notice tone="error" title="Erro">
              Você parece estar sem conexão.
            </Notice>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <EmptyState title="Nenhuma vaga encontrada" body="Tente outra busca ou outro time." action={<Button variant="secondary">Limpar filtros</Button>} />
            <div className="flex flex-col gap-3 rounded-card bg-surface p-6" aria-label="Exemplo de carregamento">
              <Label>Skeleton de carregamento</Label>
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="mt-3 h-11 w-36 rounded-control" />
            </div>
          </div>
          <div className="mt-6">
            <Label>Newsletter (ao vivo: assinar, erro, confirmação)</Label>
            <div className="max-w-[440px]">
              <Newsletter />
            </div>
          </div>
        </Block>

        <Block id="cards" title="Cards" note="Uma superfície, cinco luzes.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {(['plain', 'violet', 'indigo', 'stripes', 'steel'] as CardTone[]).map((t) => (
              <li key={t}>
                <Card tone={t} className="h-[220px]">
                  <CardText title={t} body="O texto do card fica no topo." />
                </Card>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            <li>
              <PostCard post={posts[1]} />
            </li>
            <li>
              <PostCard post={posts[2]} />
            </li>
          </ul>
        </Block>

        <Block id="imagery" title="Imagens" note="O logo e o fundo vêm do material da marca; as prévias de site, os feixes e os cards são desenhados em código.">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card tone="indigo" className="grid h-[280px] place-items-center">
              <BrowserMockup className="w-[80%]" />
            </Card>
            <Card className="flex h-[280px] flex-col items-center justify-center gap-4">
              <BrowserMockup variant="loja" className="w-[70%]" />
            </Card>
            <Card tone="violet" className="h-[280px]">
              <div className="absolute inset-0 grid place-items-center">
                <LogoMark className="size-24 rounded-[24px] shadow-glow-violet" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-1.5">
                <Pedigree marks={why.pedigree} />
              </div>
            </Card>
            <Card className="h-[220px] bg-black md:col-span-2">
              <Streaks />
            </Card>
            <Card tone="indigo" className="flex h-[220px] items-center justify-center">
              <BrowserMockup variant="app" label="" className="w-[80%]" />
            </Card>
          </div>
        </Block>

        <Block id="patterns" title="Padrões">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <Logo />
              <SectionHeading title={['Por que', 'Nexora Digital?']} align="left" size="md" eyebrow="Section heading" body="Com um lede opcional." />
            </div>
            <div>
              <Label>Sheet (o menu mobile): foco preso, Esc, foco restaurado</Label>
              <Button variant="secondary" onClick={() => setSheet(true)}>
                Abrir sheet
              </Button>
              <Sheet open={sheet} onClose={() => setSheet(false)} title="Sheet de exemplo">
                <p className="mt-4 px-2 text-[15px] text-muted">O Tab fica dentro. Pressione Esc ou o botão de fechar para devolver o foco.</p>
                <div className="mt-6 flex gap-2 px-2">
                  <Button onClick={() => setSheet(false)}>Pronto</Button>
                  <Button variant="ghost" onClick={() => setSheet(false)}>
                    Cancelar
                  </Button>
                </div>
              </Sheet>
            </div>
          </div>
        </Block>
      </Container>
    </div>
  )
}
