import {
  CheckCircle2,
  Mic,
  Play,
  Github,
  WifiOff,
  ShoppingBag,
} from 'lucide-react'

export function Waves() {
  return (
    <svg
      className="waves"
      aria-hidden="true"
      viewBox="0 0 550 600"
      fill="none"
      preserveAspectRatio="none"
    >
      {Array.from({ length: 21 }, (_, i) => (
        <path
          key={i}
          d={
            'M-10 ' +
            (320 + i * 14) +
            ' C 175 ' +
            (290 + i * 18) +
            ' 180 ' +
            (30 + i * 25) +
            ' 318 ' +
            (58 + i * 22) +
            ' S 428 ' +
            (-18 + i * 25) +
            ' 565 ' +
            (14 + i * 22)
          }
          stroke="currentColor"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}

export function Storefront() {
  return (
    <div
      className="store"
      role="img"
      aria-label="Illustrative Divine Aura storefront design"
    >
      <div className="window">
        <div className="bar">
          <i />
          <i />
          <i />
          <span>Divine Aura</span>
        </div>
        <div className="shopnav">
          Divine Aura <small>Shop　　　 Collections　　　 About</small>
          <ShoppingBag />
        </div>
        <div className="shop">
          <div>
            <small>EAU DE PARFUM</small>
            <strong>
              Divine
              <br />
              Aura
            </strong>
            <em>The signature collection</em>
          </div>
          <img
            src="./images/divine-aura.webp"
            width="1254"
            height="1254"
            loading="lazy"
            alt=""
          />
        </div>
      </div>
    </div>
  )
}

function Waveform() {
  return (
    <div className="audio">
      {Array.from({ length: 35 }, (_, i) => (
        <i
          key={i}
          style={{
            height: 12 + Math.sin(i * 1.8) ** 2 * 80 * Math.sin(i / 11) + '%',
          }}
        />
      ))}
    </div>
  )
}

export function ProjectArt({ id }) {
  return (
    <div aria-hidden="true" className={'art ' + id}>
      {id === 'speech' ? (
        <>
          <Waves />
          <div className="phone">
            <b>SwarSetu</b>
            <Waveform />
            Audio playback
            <Play />
          </div>
          <div className="phone right">
            <b>SwarSetu</b>
            <span>How are you?</span>
            <span lang="hi">आप कैसे हैं?</span>
            <small>
              <WifiOff /> Offline
            </small>
            <Mic />
          </div>
        </>
      ) : (
        <div className="sync">
          <div className="bar">
            <i />
            <i />
            <i />
            CodeSync
            <Github />
          </div>
          <div className="sync-body">
            <div>
              <b>Problems</b>
              <p>Sync</p>
              <p>Settings</p>
            </div>
            <div>
              <h4>Coding problems</h4>
              {[
                'Two Sum',
                'Add Two Numbers',
                'Longest Substring',
                'Median of Two Sorted Arrays',
              ].map((title, i) => (
                <div key={title}>
                  {i + 1}. {title}
                  <small>
                    <CheckCircle2 /> Synced
                  </small>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Layered paths give the cup the engraved line style of the contour motif.
export function Trophy() {
  return (
    <div className="trophy" aria-hidden="true">
      <Waves />
      <svg
        viewBox="0 0 360 390"
        stroke="currentColor"
        strokeWidth="2"
        fill="var(--paper)"
      >
        {[1, -1].map((d) => (
          <g key={d} transform={'translate(180 0) scale(' + d + ' 1)'}>
            {Array.from({ length: 7 }, (_, i) => (
              <path
                key={i}
                d={
                  'M 88 92 C 100 21 ' +
                  (190 - i * 4) +
                  ' 35 ' +
                  (158 - i * 3) +
                  ' 110 S 60 163 40 ' +
                  (200 - i * 3)
                }
              />
            ))}
          </g>
        ))}
        <path d="M162 206Q180 276 123 287L123 299H237V287Q180 276 198 206Z" />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={
              'M' +
              (162 + i * 4.5) +
              ' 220 Q' +
              (174 + i * 1.5) +
              ' 272 ' +
              (125 + i * 13.75) +
              ' 289'
            }
          />
        ))}
        <path d="M69 66C77 275 283 275 291 66Z" />
        {Array.from({ length: 29 }, (_, i) => {
          const y = 68 + i * 5.36,
            x = 69 + Math.pow(i / 29, 2.75) * 87
          return (
            <path
              fill="none"
              key={i}
              d={
                'M' +
                x +
                ' ' +
                y +
                ' Q180 ' +
                (y + 49 - i * 1.25) +
                ' ' +
                (360 - x) +
                ' ' +
                y
              }
            />
          )
        })}
        <ellipse cx="180" cy="65" rx="112" ry="24" />
        <ellipse cx="180" cy="66" rx="103" ry="18" />
        <path d="M88 350H272L259 299H101Z" />
        <rect x="75" y="350" width="210" height="12" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={'M' + (101 - i) + ' ' + (302 + i * 4) + ' H' + (259 + i)}
          />
        ))}
        <rect x="132" y="309" width="96" height="30" rx="2" />
      </svg>
    </div>
  )
}
