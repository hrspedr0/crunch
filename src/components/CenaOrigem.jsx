// Ilustrações dos 4 requadros de "A origem secreta". viewBox 400×240, sempre inteira
// no requadro; o que é fundo (céu, chão, parede) passa muito da viewBox para preencher
// qualquer proporção. A cor entra aos poucos: da rua em P&B à capa colorida.
// Ketchup e mostarda ficam de fora: são só do que é clicável.

const TRACO = { stroke: 'var(--nanquim)', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' }
const FUNDO = { x: -800, y: -800, width: 2000, height: 1840 }

// Cores do lanche: o único com cor "de verdade".
const PAO = '#d08a45'
const CARNE = '#5b2e1c'
const QUEIJO = '#ffdf94'

function Som({ x, y, tamanho, giro = 0, cor = 'var(--creme)', children }) {
  return (
    <text
      className="onomatopeia"
      x={x}
      y={y}
      fontSize={tamanho}
      textAnchor="middle"
      transform={`rotate(${giro} ${x} ${y})`}
      fill={cor}
      stroke="var(--nanquim)"
      strokeWidth="8"
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {children}
    </text>
  )
}

const PREDIOS = [
  [-420, 40, 120], [-300, 90, 90], [-210, 20, 110], [-100, 70, 100], [0, 30, 70],
  [330, 50, 80], [410, 10, 110], [520, 80, 90], [610, 30, 130], [740, 70, 100],
]

function Esquina({ som }) {
  return (
    <>
      <rect {...FUNDO} fill="var(--noir-1)" />
      {PREDIOS.map(([x, y, largura]) => (
        <g key={x}>
          <rect x={x} y={y} width={largura} height="400" fill="var(--noir-2)" stroke="var(--nanquim)" strokeWidth="4" />
          {[18, 42].map((dy) => (
            <path key={dy} d={`M${x + 16} ${y + dy}h${largura - 32}`} stroke="var(--noir-1)" strokeWidth="10" strokeDasharray="12 12" />
          ))}
        </g>
      ))}
      <rect x="-800" y="200" width="2000" height="840" fill="var(--nanquim)" />
      {/* Luz da janela na calçada */}
      <path d="M100 204H300L350 240H50Z" fill="var(--creme)" opacity="0.28" />
      {/* Lanchonete da esquina */}
      <rect x="70" y="44" width="260" height="160" fill="#0a131d" {...TRACO} />
      <rect x="60" y="34" width="280" height="18" fill="#8fa0a8" {...TRACO} />
      <rect x="92" y="72" width="216" height="104" fill="var(--creme)" {...TRACO} />
      {/* Chapa e fumaça */}
      <path
        d="M165 138q-12-12 0-24t0-24M200 138q-12-12 0-24t0-28M235 138q-12-12 0-24t0-24"
        fill="none" stroke="#8fa0a8" strokeWidth="7" strokeLinecap="round"
      />
      <rect x="132" y="142" width="136" height="13" fill="#5f6f78" {...TRACO} />
      <path d="M268 148h26" {...TRACO} strokeWidth="7" />
      <path d="M150 157v17M250 157v17" {...TRACO} />
      <Som x={296} y={72} tamanho={50} giro={-8}>{som}</Som>
    </>
  )
}

// Comanda presa no varal; o desenho vem dentro, em coordenadas próprias (100×120).
function Comanda({ x, y, giro, children }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro} 50 0)`}>
      <rect width="100" height="124" fill="var(--branco)" {...TRACO} />
      <path d="M14 20h46" stroke="#8a8a8a" strokeWidth="3" strokeLinecap="round" />
      <g fill="none" {...TRACO} strokeWidth="3.5">{children}</g>
      <rect x="42" y="-12" width="16" height="24" fill={PAO} {...TRACO} strokeWidth="3" />
    </g>
  )
}

function Comandas() {
  return (
    <>
      <rect {...FUNDO} fill="var(--noir-2)" />
      {/* Azulejos da cozinha */}
      <path
        d={Array.from({ length: 21 }, (_, i) => `M-800 ${-320 + i * 48}H1200`).join('')}
        stroke="var(--noir-1)" strokeWidth="2" opacity="0.6"
      />
      <path
        d={Array.from({ length: 29 }, (_, i) => `M${-640 + i * 64} -800V1040`).join('')}
        stroke="var(--noir-1)" strokeWidth="2" opacity="0.6"
      />
      <path d="M-800 38H1200" stroke="var(--nanquim)" strokeWidth="7" />
      <Comanda x={26} y={44} giro={-5}>
        {/* Batata */}
        <path d="M28 66h44l-7 42H35ZM34 66V44h9v22M47 66V36h9v30M60 66V46h8v20" />
      </Comanda>
      <Comanda x={274} y={44} giro={5}>
        {/* Refrigerante */}
        <path d="M30 54h40l-6 54H36ZM26 54h48M50 54 56 30h12M33 76h34" />
      </Comanda>
      <g transform="translate(-35 -6) scale(1.18)">
        <Comanda x={148} y={42} giro={1}>
          {/* Hambúrguer */}
          <path d="M20 62q2-28 30-28t30 28ZM18 70q8 8 16 0t16 0 16 0 16 0M20 80h60v9H20ZM20 96h60q0 12-12 12H32q-12 0-12-12Z" />
          <path d="M40 48l4-3M54 44l4 2M64 53l3 3" />
        </Comanda>
      </g>
      {/* Lápis terminando o desenho */}
      <g transform="translate(236 176) rotate(38)">
        <path d="M0 0 22-10V10Z" fill={QUEIJO} {...TRACO} />
        <path d="M0 0 8-3.6V3.6Z" fill="var(--nanquim)" />
        <rect x="22" y="-10" width="92" height="20" fill="var(--infantil-2)" {...TRACO} />
        <rect x="114" y="-10" width="16" height="20" fill="var(--punk-1)" {...TRACO} />
      </g>
    </>
  )
}

// Garrafa de molho com olhos; a fantasia vem por cima. Centro em x=0, base em y=0.
function Garrafa({ x, cor, atras, children }) {
  return (
    <g transform={`translate(${x} 214)`}>
      {atras}
      <path d="M-13-118h26v22q18 10 18 30V0h-62v-66q0-20 18-30Z" fill={cor} {...TRACO} />
      <rect x="-31" y="-44" width="62" height="28" fill="var(--creme)" {...TRACO} />
      <path d="M-9-32q9 9 18 0" fill="none" {...TRACO} strokeWidth="3" />
      {children}
    </g>
  )
}

const Olhos = ({ cor = 'var(--nanquim)' }) => (
  <g fill={cor}>
    <circle cx="-10" cy="-68" r="4.5" />
    <circle cx="10" cy="-68" r="4.5" />
  </g>
)

function Molhos() {
  return (
    <>
      {/* Uma faixa por linha; as das pontas seguem até a borda do requadro */}
      <rect {...FUNDO} width="900" fill="var(--noir-1)" />
      <rect {...FUNDO} x="100" width="100" fill="var(--punk-2)" />
      <rect {...FUNDO} x="200" width="100" fill="var(--pop-1)" />
      <rect {...FUNDO} x="300" width="900" fill="var(--infantil-1)" />
      <path d="M100-800V1040M200-800V1040M300-800V1040" {...TRACO} />
      <rect x="-800" y="214" width="2000" height="840" fill="var(--nanquim)" />

      {/* Detetive */}
      <Garrafa x={50} cor="#8fa0a8">
        <Olhos />
        <path d="M-40-86q40 14 80 0l-12-9-5-35q-23-12-46 0l-5 35Z" fill="var(--noir-2)" {...TRACO} />
        <path d="M-26-99q26 9 52 0" fill="none" {...TRACO} strokeWidth="7" />
      </Garrafa>

      {/* Punk */}
      <Garrafa x={150} cor="var(--creme)">
        <path d="M-19-110-30-142-13-130-8-160 3-136 16-158 17-130 32-138 19-110Z" fill="var(--punk-1)" {...TRACO} />
        <Olhos />
        <path d="M-18-79-5-74M18-79 5-74" {...TRACO} />
      </Garrafa>

      {/* Herói */}
      <Garrafa
        x={250}
        cor={QUEIJO}
        atras={<path d="M-16-92Q-46-50-42-6l14-8 14 8H14l14-8 14 8Q46-50 16-92Z" fill="var(--pop-2)" {...TRACO} />}
      >
        <path d="M-27-78q27-9 54 0v16q-14 9-27-2-13 11-27 2Z" fill="var(--nanquim)" />
        <Olhos cor="var(--branco)" />
      </Garrafa>

      {/* Aviador */}
      <Garrafa x={350} cor="var(--infantil-2)">
        <path d="M-30-72h60" {...TRACO} strokeWidth="8" />
        <circle cx="-12" cy="-70" r="12" fill="var(--branco)" {...TRACO} />
        <circle cx="12" cy="-70" r="12" fill="var(--branco)" {...TRACO} />
        <Olhos />
      </Garrafa>
    </>
  )
}

// Raios saindo do centro do lanche, longos o bastante para qualquer requadro.
const RAIOS = Array.from({ length: 16 }, (_, i) => {
  const ponto = (g) => `${(200 + 1400 * Math.cos(g)).toFixed(0)} ${(140 + 1400 * Math.sin(g)).toFixed(0)}`
  const a = (i * Math.PI) / 8
  return `M200 140L${ponto(a)}L${ponto(a + Math.PI / 16)}Z`
}).join('')

const REVISTAS = [
  ['var(--noir-2)', -30, 92],
  ['var(--infantil-2)', -11, 160],
  ['var(--branco)', 11, 240],
  ['var(--punk-1)', 30, 308],
]

// Contorno da mordida, do alto do pão até a base. Fechado pela direita, vira a máscara;
// aberto, é o traço da beirada.
const BEIRADA = 'M250 78Q236 92 250 106Q230 112 238 132Q222 142 236 158Q224 172 240 182Q234 200 252 206Q254 220 268 232'

function Mordida({ som }) {
  return (
    <>
      <rect {...FUNDO} fill="var(--pop-1)" />
      <path d={RAIOS} fill="var(--infantil-1)" />
      {REVISTAS.map(([cor, giro, x]) => (
        <g key={cor} transform={`translate(${x} 128) rotate(${giro})`}>
          <rect x="-44" y="-64" width="88" height="128" fill={cor} {...TRACO} />
          <path d="M-32-50h64M-32-38h40" {...TRACO} strokeWidth="6" />
        </g>
      ))}
      {/* Hambúrguer: a máscara tira a mordida do canto direito */}
      <mask id="cena-mordida">
        <rect x="80" y="60" width="240" height="180" fill="#fff" />
        <path d={`${BEIRADA}H340V78Z`} fill="#000" />
      </mask>
      <clipPath id="cena-lanche">
        <path d="M98 150q4-70 102-70t102 70l6 8-6 38q0 32-28 32H130q-30 0-30-32l-6-46Z" />
      </clipPath>
      <g mask="url(#cena-mordida)">
        <path d="M100 148q4-66 100-66t100 66Z" fill={PAO} {...TRACO} />
        <path d="M140 116l9-6M176 102l10 2M214 108l10-4M160 130l10 2M232 126l8 5" stroke="var(--creme)" strokeWidth="5" strokeLinecap="round" />
        <path d="M94 150h212q-4 18-22 10-14-6-26 4-14 8-28-2-14-8-28 2-14 8-28-2-14-8-28 2-14 8-28-4-18 4-24-10Z" fill="var(--infantil-2)" {...TRACO} />
        <rect x="98" y="168" width="204" height="24" rx="10" fill={CARNE} {...TRACO} />
        <path d="M104 168h192l-34 8-24 18-26-18-60 2-14 12-12-14Z" fill={QUEIJO} {...TRACO} />
        <path d="M102 196h196q0 30-28 30H130q-28 0-28-30Z" fill={PAO} {...TRACO} />
      </g>
      <path d={BEIRADA} clipPath="url(#cena-lanche)" fill="none" {...TRACO} />
      {/* Migalhas */}
      <g fill={PAO} {...TRACO} strokeWidth="3">
        <circle cx="266" cy="136" r="5" />
        <circle cx="284" cy="158" r="7" />
        <circle cx="266" cy="178" r="4" />
      </g>
      <Som x={200} y={66} tamanho={64} giro={-6} cor="var(--branco)">{som}</Som>
    </>
  )
}

const CENAS = { esquina: Esquina, comandas: Comandas, molhos: Molhos, mordida: Mordida }

export default function CenaOrigem({ cena, som, alt }) {
  const Cena = CENAS[cena]
  return (
    <svg className="requadro__cena" viewBox="0 0 400 240" role="img" aria-label={alt}>
      <Cena som={som} />
    </svg>
  )
}
