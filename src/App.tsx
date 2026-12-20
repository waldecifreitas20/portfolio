import {
  Boxes,
  CalendarCheck,
  CreditCard,
  MessageCircle,
  Plug,
  Rocket,
  TrendingUp,
} from "lucide-react";
import heroImagem from "./assets/hero";
import projetosJson from "./data/projects.json";
import tecnologiasJson from "./data/technologies.json";

const WHATSAPP_URL =
  "https://wa.me/5547991957764?text=Ol%C3%A1%21%20Vi%20seu%20site%20e%20quero%20saber%20mais%20sobre%20um%20sistema%20para%20o%20meu%20neg%C3%B3cio.";
const INSTAGRAM_URL = "https://www.instagram.com/waldeci.dev";
const GITHUB_URL = "https://github.com/waldecifreitas20";
const LINKEDIN_URL = "https://www.linkedin.com/in/waldeci-freitas21";

/** Símbolo W da marca: última haste sobe em menta, ponto âmbar no topo. */
function SimboloW({ className = "h-7 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 48"
      className={className}
      role="img"
      aria-label="Símbolo waldeci.dev"
    >
      <polyline
        points="4,6 16,42 28,14 40,42"
        fill="none"
        stroke="var(--color-gelo)"
        strokeWidth="6"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
      <polyline
        points="40,42 58,10"
        fill="none"
        stroke="var(--color-menta)"
        strokeWidth="6"
        strokeLinecap="square"
      />
      <circle cx="63" cy="6" r="5" fill="var(--color-ambar)" />
    </svg>
  );
}

function BotaoWhatsApp({ children = "Falar no WhatsApp" }: { children?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-sm bg-ambar px-5 py-3 text-base font-bold text-noite transition-colors hover:bg-gelo"
    >
      <MessageCircle aria-hidden="true" size={20} />
      {children}
    </a>
  );
}

function Cabecalho() {
  const links = [
    { href: "#inicio", rotulo: "Início" },
    { href: "#servicos", rotulo: "Serviços" },
    { href: "#projetos", rotulo: "Projetos" },
    { href: "#sobre", rotulo: "Sobre" },
    { href: "#tecnologias", rotulo: "Tecnologias" },
    { href: "#contato", rotulo: "Contato" },
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-linha bg-noite/95">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-4 sm:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <SimboloW />
          <span className="text-lg font-bold tracking-tight">
            waldeci<span className="text-menta">.dev</span>
          </span>
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-sm bg-ambar px-4 py-2 text-sm font-bold text-noite transition-colors hover:bg-gelo md:order-3"
        >
          Falar no WhatsApp
        </a>
        <nav
          aria-label="Seções da página"
          className="order-3 flex w-full items-center gap-5 overflow-x-auto pb-1 md:order-2 md:w-auto md:gap-7 md:overflow-visible md:pb-0"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 text-sm text-nevoa transition-colors hover:text-gelo"
            >
              {link.rotulo}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-linha">
      <img
        src={heroImagem}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[center_30%] opacity-70 md:opacity-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,18,32,0.72),rgba(11,18,32,0.45)_45%,rgba(11,18,32,0.88))]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_center,rgba(11,18,32,0.78),rgba(11,18,32,0.25)_70%,transparent)]"
      />
      <div className="relative mx-auto flex min-h-[34rem] max-w-6xl flex-col items-center justify-center px-5 pt-20 pb-24 text-center sm:px-8 md:min-h-[40rem] lg:pt-24">
        <p className="text-sm font-bold tracking-widest text-menta uppercase">
          waldeci.dev
        </p>
        <h1 className="mt-5 max-w-5xl text-4xl leading-[1.04] font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
          Sistemas de agendamento e estoque para pequenos comércios
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#c9d6e4] lg:text-xl">
          Organize seus horários e suas mercadorias em um só lugar, sem
          depender de caderno ou planilha.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <BotaoWhatsApp />
          <a
            href="#projetos"
            className="inline-block rounded-sm border border-gelo/40 bg-noite/60 px-5 py-3 text-base font-bold text-gelo transition-colors hover:border-menta hover:text-menta"
          >
            Ver projetos
          </a>
        </div>
      </div>
      <div className="relative border-t border-linha bg-noite/85">
        <ul className="mx-auto grid max-w-6xl gap-6 px-5 py-8 text-sm text-nevoa sm:grid-cols-3 sm:px-8">
          <li>
            <strong className="block text-base text-gelo">
              Atendimento direto
            </strong>
            Quem conversa com você é quem desenvolve o projeto.
          </li>
          <li>
            <strong className="block text-base text-gelo">Sem jargão</strong>
            A conversa é sobre a sua rotina, não sobre tecnologia.
          </li>
          <li>
            <strong className="block text-base text-gelo">
              Feito para a rotina real
            </strong>
            Ferramentas que funcionam mesmo quando nem tudo está atualizado.
          </li>
        </ul>
      </div>
    </section>
  );
}

function TituloSecao({
  rotulo,
  titulo,
  texto,
}: {
  rotulo?: string;
  titulo: string;
  texto?: string;
}) {
  return (
    <div className="max-w-2xl">
      {rotulo ? (
        <p className="text-sm font-bold tracking-widest text-menta uppercase">
          {rotulo}
        </p>
      ) : null}
      <h2
        className={`${rotulo ? "mt-3 " : ""}text-3xl font-extrabold tracking-tight text-balance sm:text-4xl`}
      >
        {titulo}
      </h2>
      {texto ? (
        <p className="mt-4 text-lg leading-relaxed text-nevoa">{texto}</p>
      ) : null}
    </div>
  );
}

const SERVICOS_PRINCIPAIS = [
  {
    titulo: "Sistema de agendamento",
    texto:
      "Organize horários, clientes e profissionais em uma única agenda e evite marcações duplicadas. Ideal para barbearias, salões e consultórios.",
    Icone: CalendarCheck,
  },
  {
    titulo: "Controle de estoque",
    texto:
      "Registre entradas e saídas, consulte quantidades e saiba quando repor cada produto.",
    Icone: Boxes,
  },
];

function ServicosPrincipais() {
  return (
    <section id="servicos" className="border-t border-linha">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <TituloSecao rotulo="Serviços" titulo="O que eu desenvolvo" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICOS_PRINCIPAIS.map(({ titulo, texto, Icone }) => (
            <article
              key={titulo}
              className="rounded-sm border border-linha border-t-2 border-t-menta bg-noite-2 p-6 sm:p-8"
            >
              <Icone aria-hidden="true" size={36} className="text-menta" />
              <h3 className="mt-5 text-2xl font-bold">{titulo}</h3>
              <p className="mt-3 text-lg leading-relaxed text-nevoa">{texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICOS_SECUNDARIOS = [
  {
    titulo: "Pagamento online",
    texto:
      "Integro meios de pagamento ao site ou sistema que você já usa, para receber dos seus clientes pela internet.",
    Icone: CreditCard,
  },
  {
    titulo: "Integração entre sistemas",
    texto:
      "Conecto seu sistema a outras ferramentas por meio de APIs, para reduzir o trabalho manual.",
    Icone: Plug,
  },
  {
    titulo: "Publicação de sites e sistemas",
    texto:
      "Seu projeto está pronto, mas ainda não está no ar? Cuido da hospedagem, do domínio e da configuração.",
    Icone: Rocket,
  },
  {
    titulo: "Relatórios de acesso",
    texto:
      "Configuro Google Analytics e Microsoft Clarity para você ver quantas pessoas visitam seu site e o que fazem nele.",
    Icone: TrendingUp,
  },
  {
    titulo: "Botões de WhatsApp e Instagram",
    texto:
      "Coloco links diretos para o cliente chamar você no WhatsApp ou abrir seu Instagram com um toque.",
    Icone: MessageCircle,
  },
];

function ServicosSecundarios() {
  return (
    <section aria-labelledby="servicos-secundarios" className="border-t border-linha">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="max-w-2xl">
          <h2
            id="servicos-secundarios"
            className="text-2xl font-extrabold tracking-tight text-balance sm:text-3xl"
          >
            Já tem um site ou sistema? Eu também posso ajudar.
          </h2>
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICOS_SECUNDARIOS.map(({ titulo, texto, Icone }) => (
            <article key={titulo} className="border-t border-linha pt-5">
              <Icone aria-hidden="true" size={22} className="text-menta" />
              <h3 className="mt-3 text-lg font-bold">{titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-nevoa">{texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projetos() {
  return (
    <section id="projetos" className="border-t border-linha bg-noite-2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <TituloSecao titulo="Projetos" />

        <article className="mt-12 border-t-2 border-menta pt-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                SIGEP, controle de estoque para pequeno comércio
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-nevoa">
                Um sistema em desenvolvimento para uma pequena empresa que
                controlava o estoque de cabeça e no caderno. A ideia é
                simples: saber o que precisa comprar, quanto comprar e por
                quanto vender, a partir do custo de cada lote.
              </p>
              <p className="mt-4 leading-relaxed text-nevoa">
                Como a rotina real não é perfeita, o sistema aceita
                atualização manual e periódica, e não trava quando falta
                custo, lote ou validade de um produto que já estava na
                prateleira.
              </p>
              <p className="mt-6 text-sm font-bold tracking-widest text-menta uppercase">
                Em desenvolvimento
              </p>
            </div>
            <dl className="lg:col-span-2">
              {[
                [
                  "Painel",
                  "O que precisa comprar e o que está vencendo, logo ao abrir.",
                ],
                [
                  "Produtos",
                  "Cadastro com variantes, preço de venda e margem desejada.",
                ],
                [
                  "Estoque",
                  "Lotes com custo e validade, contagem manual quando der.",
                ],
              ].map(([termo, descricao]) => (
                <div
                  key={termo}
                  className="border-t border-linha py-4 first:border-t-0 first:pt-0"
                >
                  <dt className="font-bold">{termo}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-nevoa">
                    {descricao}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </article>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {projetosJson.projects.map((projeto) => (
            <article
              key={projeto.id}
              className="flex flex-col overflow-hidden rounded-sm border border-linha bg-noite"
            >
              <img
                src={projeto.thumbnailUrl}
                alt={`Imagem do projeto ${projeto.name}`}
                loading="lazy"
                className="aspect-video w-full object-cover object-top"
              />
              <div className="flex grow flex-col p-6">
                <p className="text-sm font-bold tracking-widest text-menta uppercase">
                  {projeto.category.pt}
                </p>
                <h3 className="mt-2 text-xl font-bold">{projeto.name}</h3>
                <p className="mt-3 grow text-sm leading-relaxed text-nevoa">
                  {projeto.description.pt}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
                  <a
                    href={projeto.deployUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gelo transition-colors hover:text-menta"
                  >
                    Ver Site
                  </a>
                  <a
                    href={projeto.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gelo transition-colors hover:text-menta"
                  >
                    Código-Fonte
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sobre() {
  return (
    <section id="sobre" className="border-t border-linha">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <TituloSecao titulo="Sobre mim" />
        <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-nevoa">
          <p>
            Sou desenvolvedor web full stack, formado em Sistemas de
            Informação pela Universidade Federal do Pará (UFPA). Crio sistemas
            de gerenciamento para pequenos comércios que querem sair do
            caderno, das planilhas e das conversas perdidas no WhatsApp.
          </p>
          <p>
            Trabalho principalmente com dois tipos de sistema: agendamento de
            atendimentos, para barbearias, salões e consultórios, e controle
            de estoque, para lojas que precisam saber o que entra, o que sai
            e o que está acabando. Cada sistema é adaptado à rotina do seu
            negócio e pensado para ser fácil de usar. Também integro
            pagamentos online e outras ferramentas a sites e sistemas que já
            existem.
          </p>
          <p>
            Você fala diretamente comigo, do primeiro contato até o sistema no
            ar. Me conte como funciona o seu comércio hoje e eu mostro o que
            dá para melhorar.
          </p>
        </div>
      </div>
    </section>
  );
}

function Tecnologias() {
  return (
    <section id="tecnologias" className="border-t border-linha">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <TituloSecao titulo="Tecnologias" />
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {tecnologiasJson.technologies.map((tecnologia) => (
            <li
              key={tecnologia.id}
              className="rounded-sm border border-linha px-3 py-1.5 text-sm text-nevoa"
            >
              {tecnologia.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contato() {
  return (
    <section id="contato" className="border-t border-linha bg-noite-2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
          Vamos organizar o seu negócio?
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-nevoa">
          Me conte o que você precisa e eu respondo com os próximos passos.
        </p>
        <div className="mt-8">
          <BotaoWhatsApp />
        </div>
      </div>
    </section>
  );
}

function Rodape() {
  const links = [
    { href: GITHUB_URL, rotulo: "GitHub" },
    { href: LINKEDIN_URL, rotulo: "LinkedIn" },
    { href: INSTAGRAM_URL, rotulo: "@waldeci.dev" },
  ];

  return (
    <footer className="border-t border-linha">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 pt-8 pb-28 text-sm text-nevoa sm:px-8 sm:pb-24">
        <span className="flex items-center gap-3">
          <SimboloW className="h-5 w-7" />
          <span>
            waldeci<span className="text-menta">.dev</span> — sistemas de
            agendamento e estoque para pequenos comércios
          </span>
        </span>
        <nav aria-label="Redes e perfis" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-gelo transition-colors hover:text-menta"
            >
              {link.rotulo}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

function BotaoFlutuanteWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 grid size-14 place-items-center rounded-full bg-menta text-noite shadow-lg shadow-black/40 transition-colors hover:bg-gelo"
    >
      <MessageCircle aria-hidden="true" size={28} />
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-noite text-gelo">
      <Cabecalho />
      <main>
        <Hero />
        <ServicosPrincipais />
        <ServicosSecundarios />
        <Projetos />
        <Sobre />
        <Tecnologias />
        <Contato />
      </main>
      <Rodape />
      <BotaoFlutuanteWhatsApp />
    </div>
  );
}
