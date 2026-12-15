const INSTAGRAM_URL = "https://www.instagram.com/waldeci.dev";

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

function BotaoOrcamento({ children = "Pedir orçamento" }: { children?: string }) {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noreferrer"
      className="inline-block rounded-sm bg-ambar px-5 py-3 text-base font-bold text-noite transition-colors hover:bg-gelo"
    >
      {children}
    </a>
  );
}

function Cabecalho() {
  const links = [
    { href: "#servicos", rotulo: "Serviços" },
    { href: "#projetos", rotulo: "Projetos" },
    { href: "#processo", rotulo: "Processo" },
    { href: "#perguntas", rotulo: "Perguntas" },
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-linha bg-noite/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <SimboloW />
          <span className="text-lg font-bold tracking-tight">
            waldeci<span className="text-menta">.dev</span>
          </span>
        </a>
        <nav aria-label="Seções da página" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-nevoa transition-colors hover:text-gelo"
            >
              {link.rotulo}
            </a>
          ))}
        </nav>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-sm bg-ambar px-4 py-2 text-sm font-bold text-noite transition-colors hover:bg-gelo"
        >
          Pedir orçamento
        </a>
      </div>
    </header>
  );
}

type LinhaPainel = {
  rotulo: string;
  detalhe: string;
  estado: string;
  destaque?: boolean;
};

const LINHAS_PAINEL: LinhaPainel[] = [
  {
    rotulo: "Estoque",
    detalhe: "Itens perto de acabar, com sugestão do que comprar",
    estado: "precisa comprar",
    destaque: true,
  },
  {
    rotulo: "Agendamentos",
    detalhe: "Horários do dia, sem depender de mensagem solta",
    estado: "hoje",
  },
  {
    rotulo: "Vendas",
    detalhe: "O que saiu e o que entrou, registrado no dia",
    estado: "em dia",
  },
];

/** Janela de navegador com o painel do comércio, a entrega em vez de um ícone genérico. */
function PainelHero() {
  return (
    <figure
      aria-label="Exemplo de painel de gestão de um pequeno comércio"
      className="w-full border border-linha bg-noite-2 shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
    >
      <div className="flex items-center gap-3 border-b border-linha px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-linha" />
          <span className="h-2.5 w-2.5 rounded-full bg-linha" />
          <span className="h-2.5 w-2.5 rounded-full bg-linha" />
        </span>
        <span className="min-w-0 flex-1 truncate border border-linha px-3 py-1 text-xs text-nevoa">
          painel.seucomercio.com.br
        </span>
      </div>
      <figcaption className="flex items-end justify-between gap-4 border-b border-linha px-5 py-5 md:px-4 md:py-4 lg:px-5 lg:py-5">
        <span>
          <span className="block text-xs tracking-widest text-nevoa uppercase">
            Bom dia
          </span>
          <span className="mt-1 block text-xl font-bold md:text-lg lg:text-xl">
            O que precisa da sua atenção hoje
          </span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 96 36"
          className="hidden h-9 w-24 shrink-0 sm:block"
        >
          <polyline
            points="2,30 18,26 34,28 50,18 66,20 82,10 94,6"
            fill="none"
            stroke="var(--color-menta)"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx="94" cy="6" r="3" fill="var(--color-ambar)" />
        </svg>
      </figcaption>
      <ul>
        {LINHAS_PAINEL.map((linha, indice) => (
          <li
            key={linha.rotulo}
            className="painel-linha flex items-baseline justify-between gap-4 border-b border-linha px-5 py-4 last:border-b-0 md:px-4 md:py-3.5 lg:px-5 lg:py-4"
            style={{ animationDelay: `${indice * 140}ms` }}
          >
            <span>
              <span className="block font-bold">{linha.rotulo}</span>
              <span className="mt-0.5 block text-sm text-nevoa">
                {linha.detalhe}
              </span>
            </span>
            <span
              className={
                linha.destaque
                  ? "shrink-0 text-sm font-bold text-menta"
                  : "shrink-0 text-sm text-nevoa"
              }
            >
              {linha.estado}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function Hero() {
  return (
    <section id="inicio" className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-16 lg:pt-24 lg:pb-20">
      <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <p className="text-sm font-bold tracking-widest text-menta uppercase">
            Sistemas · Sites · Automações
          </p>
          <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl md:text-[2.65rem] lg:text-6xl">
            Ferramentas sob medida para organizar o seu comércio
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-nevoa md:text-base lg:text-xl">
            Estoque, agendamento e vendas fora do caderno e da cabeça:
            sistemas pequenos, feitos para a rotina de quem toca um pequeno
            comércio, sem complicação e sem linguagem técnica.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <BotaoOrcamento />
            <a
              href="#servicos"
              className="inline-block rounded-sm border border-linha px-5 py-3 text-base font-bold text-gelo transition-colors hover:border-menta hover:text-menta"
            >
              Ver serviços
            </a>
          </div>
        </div>
        <PainelHero />
      </div>
      <ul className="mt-16 grid gap-6 border-t border-linha pt-8 text-sm text-nevoa sm:grid-cols-3">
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
    </section>
  );
}

function TituloSecao({
  rotulo,
  titulo,
  texto,
}: {
  rotulo: string;
  titulo: string;
  texto?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-bold tracking-widest text-menta uppercase">
        {rotulo}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {titulo}
      </h2>
      {texto ? (
        <p className="mt-4 text-lg leading-relaxed text-nevoa">{texto}</p>
      ) : null}
    </div>
  );
}

const SERVICOS = [
  {
    titulo: "Sistemas para o dia a dia do comércio",
    texto:
      "Ferramentas pequenas e específicas para tirar a operação do caderno: você sabe o que tem, o que precisa comprar e como o dia está andando.",
    itens: [
      "Controle de estoque, com aviso do que está acabando",
      "Agendamento, como o de uma barbearia ou salão",
      "Controle de vendas, sem planilha improvisada",
    ],
  },
  {
    titulo: "Sites e landing pages",
    texto:
      "Uma página clara para o cliente encontrar o seu comércio, entender o que você faz e chamar no contato certo, sem depender só de rede social.",
    itens: [
      "Página de apresentação do comércio ou serviço",
      "Landing page para uma campanha ou oferta específica",
      "Contato direto, pensado para o celular",
    ],
  },
  {
    titulo: "Integrações e automações",
    texto:
      "Quando o problema é uma tarefa repetida ou duas ferramentas que não conversam, dá para resolver com uma integração pontual, sem trocar tudo.",
    itens: [
      "Integração com meios de pagamento",
      "Ferramentas conectadas, sem digitar duas vezes",
      "Agente de IA simples para uma tarefa específica",
    ],
  },
];

function Servicos() {
  return (
    <section id="servicos" className="border-t border-linha">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <TituloSecao
          rotulo="Serviços"
          titulo="O que dá para construir para o seu comércio"
          texto="Projetos de tamanho certo: nem um sistema gigante que demora um ano, nem uma gambiarra que quebra no primeiro mês."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-0">
          {SERVICOS.map((servico) => (
            <article
              key={servico.titulo}
              className="border-t-2 border-menta pt-6 lg:border-t-0 lg:border-l lg:border-l-linha lg:px-8 lg:pt-0 lg:first:border-l-0 lg:first:pl-0"
            >
              <h3 className="text-xl font-bold">{servico.titulo}</h3>
              <p className="mt-3 leading-relaxed text-nevoa">{servico.texto}</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {servico.itens.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden="true" className="font-bold text-menta">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjetoSigep() {
  return (
    <section id="projetos" className="border-t border-linha bg-noite-2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <TituloSecao rotulo="Projeto em destaque" titulo="SIGEP, controle de estoque para pequeno comércio" />
        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-nevoa">
              Um sistema em desenvolvimento para uma pequena empresa que
              controlava o estoque de cabeça e no caderno. A ideia é simples:
              saber o que precisa comprar, quanto comprar e por quanto vender,
              a partir do custo de cada lote.
            </p>
            <p className="mt-4 leading-relaxed text-nevoa">
              Como a rotina real não é perfeita, o sistema aceita atualização
              manual e periódica, e não trava quando falta custo, lote ou
              validade de um produto que já estava na prateleira.
            </p>
            <p className="mt-6 text-sm font-bold tracking-widest text-menta uppercase">
              Em desenvolvimento
            </p>
          </div>
          <dl className="lg:col-span-2">
            {[
              ["Painel", "O que precisa comprar e o que está vencendo, logo ao abrir."],
              ["Produtos", "Cadastro com variantes, preço de venda e margem desejada."],
              ["Estoque", "Lotes com custo e validade, contagem manual quando der."],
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
      </div>
    </section>
  );
}

const PASSOS = [
  {
    titulo: "Conversa e entendimento",
    texto:
      "Você conta como o comércio funciona hoje e onde aperta. Sem compromisso e sem linguagem técnica.",
  },
  {
    titulo: "Proposta clara",
    texto:
      "Escopo, prazo e preço fechados antes de começar, para não ter surpresa no meio do caminho.",
  },
  {
    titulo: "Desenvolvimento com acompanhamento",
    texto:
      "Você vê o projeto andando e opina enquanto ele toma forma, não só no final.",
  },
  {
    titulo: "Entrega e suporte",
    texto:
      "Entrega com explicação de uso e suporte depois, para a ferramenta entrar na rotina de verdade.",
  },
];

function Processo() {
  return (
    <section id="processo" className="border-t border-linha">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <TituloSecao
          rotulo="Processo"
          titulo="Como um projeto acontece"
          texto="Quatro passos, do primeiro contato à ferramenta funcionando no seu comércio."
        />
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {PASSOS.map((passo, indice) => (
            <li key={passo.titulo} className="border-t border-linha pt-5">
              <span className="text-sm font-bold text-menta">
                {String(indice + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-bold">{passo.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-nevoa">
                {passo.texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function QuemAtende() {
  return (
    <section className="border-t border-linha bg-noite-2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <TituloSecao
              rotulo="Sobre a marca"
              titulo="Quem atende é quem desenvolve"
            />
            <p className="mt-6 text-lg leading-relaxed text-nevoa">
              A waldeci.dev é uma marca enxuta: quem responde a sua mensagem,
              entende o problema e constrói a ferramenta é a mesma pessoa.
              Isso encurta a conversa, evita telefone sem fio e faz o projeto
              nascer do tamanho certo para um pequeno comércio.
            </p>
            <p className="mt-4 leading-relaxed text-nevoa">
              Formação em Sistemas de Informação pela Universidade Federal do
              Pará e experiência prática com sistemas de comércio, incluindo
              o dia a dia de uma operação de vendas online.
            </p>
          </div>
          <div className="lg:col-span-2 lg:pt-16">
            <h3 className="text-sm font-bold tracking-widest text-nevoa uppercase">
              Tecnologias do dia a dia
            </h3>
            <p className="mt-3 leading-relaxed text-nevoa">
              React e TypeScript na tela, .NET e PostgreSQL por trás. Para o
              cliente, o que importa é a ferramenta funcionar e continuar
              funcionando.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const PERGUNTAS = [
  {
    pergunta: "Quanto custa um projeto?",
    resposta:
      "Depende do tamanho do que você precisa: uma landing page, um controle de estoque e uma integração são projetos bem diferentes. A conversa inicial e o orçamento não têm compromisso, e o preço é fechado na proposta, antes de começar.",
  },
  {
    pergunta: "Quanto tempo demora?",
    resposta:
      "Ferramentas pequenas são justamente o foco: projetos de escopo enxuto, entregues em semanas, não em um ano. O prazo entra na proposta, junto com o que será entregue em cada etapa.",
  },
  {
    pergunta: "Preciso ter tudo organizado antes de começar?",
    resposta:
      "Não. A maioria dos pequenos comércios começa com estoque na cabeça, preço no caderno e informação espalhada em mensagem. A ferramenta é pensada para essa realidade, inclusive para dados que faltam no começo.",
  },
  {
    pergunta: "O atendimento é remoto?",
    resposta:
      "Sim. A conversa, o acompanhamento e a entrega acontecem online, pelo canal que for mais fácil para você, começando pelo direct do Instagram.",
  },
  {
    pergunta: "E depois da entrega, tem suporte?",
    resposta:
      "Tem. A entrega inclui explicação de uso, e o suporte continua depois para ajustes e dúvidas do dia a dia. Se a ferramenta precisar crescer junto com o comércio, isso vira uma nova etapa, combinada antes.",
  },
];

function Perguntas() {
  return (
    <section id="perguntas" className="border-t border-linha">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <TituloSecao rotulo="Perguntas frequentes" titulo="Antes de pedir orçamento" />
        <div className="mt-10 max-w-3xl">
          {PERGUNTAS.map((item) => (
            <details key={item.pergunta} className="group border-t border-linha last:border-b">
              <summary className="flex cursor-pointer items-baseline justify-between gap-4 py-5 text-lg font-bold marker:content-none [&::-webkit-details-marker]:hidden">
                {item.pergunta}
                <span
                  aria-hidden="true"
                  className="shrink-0 font-bold text-menta transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-nevoa">
                {item.resposta}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChamadaFinal() {
  return (
    <section className="border-t border-linha bg-noite-2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          Tem uma tarefa do seu comércio que vive no caderno?
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-nevoa">
          Conta como funciona hoje pelo direct. Se fizer sentido construir
          uma ferramenta para isso, você recebe uma proposta clara, sem
          compromisso.
        </p>
        <div className="mt-8">
          <BotaoOrcamento>Chamar no direct</BotaoOrcamento>
        </div>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="border-t border-linha">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-nevoa sm:px-8">
        <span className="flex items-center gap-3">
          <SimboloW className="h-5 w-7" />
          <span>
            waldeci<span className="text-menta">.dev</span> — sistemas e sites
            para pequenos comércios
          </span>
        </span>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-gelo transition-colors hover:text-menta"
        >
          @waldeci.dev
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-noite text-gelo">
      <Cabecalho />
      <main>
        <Hero />
        <Servicos />
        <ProjetoSigep />
        <Processo />
        <QuemAtende />
        <Perguntas />
        <ChamadaFinal />
      </main>
      <Rodape />
    </div>
  );
}
