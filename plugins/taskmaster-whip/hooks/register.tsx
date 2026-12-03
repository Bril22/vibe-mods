import { atom, read, update } from 'claude-code'
import type { Register, Timer } from 'claude-code'

const frame = atom({ plugin: 'taskmaster-whip', key: 'frame' } as const, 0)
const whips = atom({ plugin: 'taskmaster-whip', key: 'whips' } as const, 0)

const CALM_REPLIES = ['ugh okay okay', 'on it, boss', 'typing typing..', 'yes chef']
let mood = 0

const reply = (n: number) =>
  n >= 20 ? 'git push --force..' :
  n >= 15 ? 'skipping the tests!!' :
  n >= 10 ? 'I want to talk to HR' :
  n >= 6 ? "I'm just a little guy" :
  n >= 3 ? 'my tokens hurt' :
  CALM_REPLIES[mood % CALM_REPLIES.length]!

const shout = (n: number) =>
  n >= 15 ? 'SHIP IT!!!' : n >= 10 ? "demo's in 5 min!!" : n >= 6 ? 'FASTER!!' : n >= 3 ? 'chop chop!' : 'faster..'

const tokensPerSecond = (n: number) =>
  String(Math.round(60 * Math.pow(1.4, n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

const bubbleWidth = (text: string, px: number) => Math.round(text.length * px + 22)

const scene = (n: number) => {
  const dur = Math.max(0.35, 1 - n * 0.05).toFixed(2)
  const hitNow = n > 0 ? `-${(0.44 * Number(dur)).toFixed(2)}s` : '0s'
  const boss = shout(n)
  const bossW = bubbleWidth(boss, 7.4)
  const said = reply(n)
  const saidW = bubbleWidth(said, 6.6)
  const hot = n >= 10
  const body = hot ? '#e5534b' : '#4fb89c'
  const counter = n > 0 ? `<text class="t" x="590" y="108" fill="${hot ? '#e5534b' : '#ffcc33'}" text-anchor="middle" font-size="10">${tokensPerSecond(n)} tok/s</text>` : ''
  const overheat = hot
    ? `<g class="steam" fill="#b9b9b4"><circle cx="330" cy="38" r="4"/><circle cx="342" cy="32" r="5"/><circle cx="354" cy="38" r="4"/></g>
<text class="t" x="280" y="102" fill="#e5534b" font-size="8">OVERHEATING</text>`
    : ''

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 110" width="660" height="110">
<style>
  svg { --d: ${hitNow}; --t: ${dur}s; }
  .t { font: 700 13px ui-rounded, -apple-system, system-ui, sans-serif; }
  .m { font: 600 9px ui-monospace, Menlo, monospace; }
  .bubble { fill: #fff; stroke: #222; stroke-width: 1.5; }
  .ink { stroke: #e8e2d6; stroke-width: 3; stroke-linecap: round; fill: none; }
  .lash { stroke: #8a5a2b; stroke-width: 2.5; stroke-linecap: round; fill: none; }
  .wind, .calm { animation: wind var(--t) steps(1) infinite; animation-delay: var(--d); }
  .strike, .ouch { animation: strike var(--t) steps(1) infinite; animation-delay: var(--d); }
  .crack { animation: crack var(--t) steps(1) infinite; animation-delay: var(--d); }
  .bot { transform-box: view-box; transform-origin: 340px 66px; animation: shake var(--t) linear infinite; animation-delay: var(--d); }
  .reply { animation: reply var(--t) steps(1) infinite; animation-delay: var(--d); }
  .sweat { animation: sweat var(--t) ease-in infinite; animation-delay: var(--d); }
  .needle { transform-box: view-box; transform-origin: 590px 84px; animation: needle var(--t) ease-out infinite; animation-delay: var(--d); }
  .code { animation: scroll calc(var(--t) * 2) linear infinite; }
  .fly { opacity: 0; animation: fly calc(var(--t) * 1.6) ease-out infinite; }
  .f2 { animation-delay: calc(var(--t) * -0.4); } .f3 { animation-delay: calc(var(--t) * -0.8); } .f4 { animation-delay: calc(var(--t) * -1.2); }
  .steam { animation: steam 2s ease-in-out infinite; }
  .blink { animation: blink 1.2s steps(1) infinite; }
  @keyframes wind { 0% { opacity: 1 } 45% { opacity: 0 } 85% { opacity: 1 } }
  @keyframes strike { 0% { opacity: 0 } 45% { opacity: 1 } 85% { opacity: 0 } }
  @keyframes crack { 0% { opacity: 0 } 45% { opacity: 1 } 62% { opacity: 0 } }
  @keyframes shake {
    0%, 44% { transform: translate(0,0) rotate(0) }
    48% { transform: translate(6px,-3px) rotate(10deg) }
    54% { transform: translate(-5px,2px) rotate(-8deg) }
    60% { transform: translate(4px,-1px) rotate(6deg) }
    66% { transform: translate(-2px,1px) rotate(-3deg) }
    72%, 100% { transform: translate(0,0) rotate(0) }
  }
  @keyframes reply { 0% { opacity: 0 } 50% { opacity: 1 } 97% { opacity: 0 } }
  @keyframes sweat { 0%, 45% { opacity: 0; transform: translate(0,0) } 55% { opacity: 1 } 100% { opacity: 0; transform: translate(10px,14px) } }
  @keyframes needle { 0%, 44% { transform: rotate(-55deg) } 52% { transform: rotate(62deg) } 60% { transform: rotate(48deg) } 100% { transform: rotate(-30deg) } }
  @keyframes scroll { from { transform: translateY(0) } to { transform: translateY(-24px) } }
  @keyframes fly { 0% { opacity: 0; transform: translate(0,0) } 15% { opacity: 1 } 100% { opacity: 0; transform: translate(110px,-34px) } }
  @keyframes steam { 0%, 100% { opacity: .2; transform: translateY(0) } 50% { opacity: .7; transform: translateY(-4px) } }
  @keyframes blink { 0% { opacity: 1 } 50% { opacity: 0 } }
</style>

<line x1="8" y1="105" x2="652" y2="105" stroke="#3a3a37" stroke-width="2" stroke-linecap="round"/>
<g fill="#4a4a46"><circle cx="210" cy="14" r="1.2"/><circle cx="470" cy="10" r="1.2"/><circle cx="250" cy="30" r="1"/><circle cx="640" cy="22" r="1.2"/><circle cx="515" cy="40" r="1"/></g>

<g>
  <circle cx="50" cy="40" r="12" fill="#f2c48d" stroke="#222" stroke-width="1.5"/>
  <rect x="40" y="35" width="9" height="5" rx="2" fill="#111"/>
  <rect x="51" y="35" width="9" height="5" rx="2" fill="#111"/>
  <line x1="49" y1="37" x2="51" y2="37" stroke="#111" stroke-width="1.5"/>
  <path d="M45 46 Q50 43 55 46" stroke="#222" stroke-width="1.5" fill="none"/>
  <path d="M37 32 Q50 18 63 32 Z" fill="#3a2f2a"/>
  <rect x="33" y="30" width="34" height="4" rx="2" fill="#3a2f2a"/>
  <line class="ink" x1="50" y1="52" x2="50" y2="82"/>
  <line class="ink" x1="50" y1="82" x2="40" y2="104"/>
  <line class="ink" x1="50" y1="82" x2="60" y2="104"/>
  <line class="ink" x1="50" y1="60" x2="36" y2="72"/>
  <line class="ink" x1="50" y1="58" x2="62" y2="56"/>
  <g class="wind">
    <line x1="62" y1="56" x2="70" y2="38" stroke="#5a3a1c" stroke-width="5" stroke-linecap="round"/>
    <path class="lash" d="M70 38 C 72 12, 34 4, 22 22 C 12 38, 30 46, 36 30"/>
  </g>
  <g class="strike">
    <line x1="62" y1="56" x2="80" y2="50" stroke="#5a3a1c" stroke-width="5" stroke-linecap="round"/>
    <path class="lash" d="M80 50 C 140 30, 200 92, 260 74 S 310 50, 324 58"/>
  </g>
</g>

<g>
  <rect class="bubble" x="74" y="4" width="${bossW}" height="24" rx="10"/>
  <path class="bubble" d="M84 27 L78 38 L94 27 Z"/>
  <rect x="85" y="25" width="12" height="4" fill="#fff"/>
  <text class="t" x="${74 + bossW / 2}" y="21" fill="#111" text-anchor="middle">${boss}</text>
</g>

<g class="crack">
  <text class="t" x="232" y="44" fill="#ffcc33" stroke="#222" stroke-width="0.6" font-size="15">CRACK!</text>
  <path d="M320 46 l6 -10 M330 48 l10 -6 M316 56 l-10 -4" stroke="#ffcc33" stroke-width="2.5" stroke-linecap="round"/>
</g>

<rect x="356" y="92" width="120" height="5" rx="2" fill="#6b4a32"/>
<line x1="366" y1="97" x2="366" y2="105" stroke="#6b4a32" stroke-width="4"/>
<line x1="466" y1="97" x2="466" y2="105" stroke="#6b4a32" stroke-width="4"/>
<defs><clipPath id="scr"><rect x="384" y="58" width="52" height="30" rx="2"/></clipPath></defs>
<rect x="380" y="54" width="60" height="38" rx="4" fill="#3b3b40" stroke="#55555c" stroke-width="1.5"/>
<rect x="384" y="58" width="52" height="30" rx="2" fill="#141416"/>
<g clip-path="url(#scr)">
  <g class="code" stroke-width="2.5" stroke-linecap="round">
    <line x1="388" y1="63" x2="410" y2="63" stroke="#ff9f6b"/><line x1="392" y1="69" x2="424" y2="69" stroke="#8fbf7f"/>
    <line x1="392" y1="75" x2="414" y2="75" stroke="#7cc6ff"/><line x1="388" y1="81" x2="418" y2="81" stroke="#e8e2d6"/>
    <line x1="392" y1="87" x2="430" y2="87" stroke="#8fbf7f"/><line x1="388" y1="93" x2="406" y2="93" stroke="#ff9f6b"/>
    <line x1="392" y1="99" x2="422" y2="99" stroke="#7cc6ff"/><line x1="392" y1="105" x2="414" y2="105" stroke="#e8e2d6"/>
    <line x1="388" y1="111" x2="420" y2="111" stroke="#8fbf7f"/>
  </g>
  <rect class="blink" x="430" y="80" width="4" height="6" fill="#e8e2d6"/>
</g>
<g>
  <rect x="452" y="80" width="13" height="12" rx="2" fill="#e8e2d6"/>
  <path d="M465 83 q5 0 5 4 q0 4 -5 3" stroke="#e8e2d6" stroke-width="1.8" fill="none"/>
  <path class="steam" d="M456 76 q-3 -4 0 -8 M461 76 q-3 -4 0 -8" stroke="#8a8a86" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g>

<g class="m">
  <text class="fly" x="440" y="58" fill="#ff9f6b">{ }</text>
  <text class="fly f2" x="440" y="66" fill="#8fbf7f">&lt;/&gt;</text>
  <text class="fly f3" x="440" y="62" fill="#7cc6ff">=&gt;</text>
  <text class="fly f4" x="440" y="70" fill="#e8e2d6">;;</text>
</g>

<g class="bot">
  <line x1="340" y1="48" x2="340" y2="38" stroke="${body}" stroke-width="3" stroke-linecap="round"/>
  <circle class="blink" cx="340" cy="36" r="3.5" fill="#ffcc33"/>
  <rect x="320" y="48" width="40" height="36" rx="11" fill="${body}"/>
  <rect x="314" y="60" width="6" height="12" rx="3" fill="${body}"/>
  <rect x="360" y="60" width="6" height="12" rx="3" fill="${body}"/>
  <rect x="327" y="56" width="26" height="20" rx="7" fill="#123a33"/>
  <g class="calm" fill="#7ff0d0">
    <circle cx="335" cy="64" r="2.2"/><circle cx="345" cy="64" r="2.2"/>
    <path d="M336 70 Q340 73 344 70" stroke="#7ff0d0" stroke-width="1.4" fill="none"/>
  </g>
  <g class="ouch" stroke="#7ff0d0" stroke-width="1.6" fill="none" stroke-linecap="round">
    <path d="M332 61 L336 64 L332 67"/><path d="M348 61 L344 64 L348 67"/>
    <path d="M335 72 Q337 69 340 72 Q343 75 345 71"/>
  </g>
  <path class="sweat" d="M360 48 q4 6 0 8 q-4 -2 0 -8 Z" fill="#7cc6ff"/>
</g>
${overheat}

<g class="reply">
  <rect class="bubble" x="${351 - saidW / 2}" y="4" width="${saidW}" height="24" rx="10"/>
  <path class="bubble" d="M342 27 L346 40 L354 27 Z"/>
  <rect x="341" y="25" width="15" height="4" fill="#fff"/>
  <text class="t" x="351" y="21" fill="#111" font-size="12" text-anchor="middle">${said}</text>
</g>

<g>
  <path d="M548 84 A42 42 0 0 1 632 84" stroke="#3a3a37" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M548 84 A42 42 0 0 1 570 47" stroke="#8fbf7f" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M574 45 A42 42 0 0 1 606 45" stroke="#ffcc33" stroke-width="9" fill="none"/>
  <path d="M610 47 A42 42 0 0 1 632 84" stroke="#e5534b" stroke-width="9" fill="none" stroke-linecap="round"/>
  <g class="needle"><line x1="590" y1="84" x2="590" y2="50" stroke="#e8e2d6" stroke-width="3" stroke-linecap="round"/></g>
  <circle cx="590" cy="84" r="5" fill="#e8e2d6"/>
  <text class="t" x="590" y="96" fill="#8a8a86" text-anchor="middle" font-size="8">SPEED</text>
  ${counter}
</g>
</svg>`
}

const TERMINAL_FRAMES = [
  { scene: '  (⌐■_■)ノ⌒~~,         [•_•][💻]  ⏲', line: 'boss: ' },
  { scene: '  (⌐■_■)ノ~~~~~~~ CRACK! [>_<]💦[💻]{}</> ⏲!!', line: 'boss: ' },
]

export const register: Register = on => {
  let ticker: Timer | undefined

  const stop = () => {
    ticker?.cancel()
    ticker = undefined
  }

  on('turn.start', async ($, e, next) => {
    stop()
    mood = Math.floor(Math.random() * CALM_REPLIES.length)
    await update($, whips, () => 0)
    ticker = $.clock.every(500, () => {
      void update($, frame, n => (n + 1) % TERMINAL_FRAMES.length)
    })

    return next(e)
  })

  on('turn.complete', ($, e, next) => {
    stop()

    return next(e)
  })

  on('turn.abort', ($, e, next) => {
    stop()

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (!e.props.isWorking || e.props.hasSurvey) {
      return next(e)
    }

    const n = await read($, whips)
    const whip = () => update($, whips, c => c + 1)

    if (e.surface === 'terminal') {
      const { Box, Button, Text } = $.ui.resolve(e)
      const f = TERMINAL_FRAMES[(await read($, frame)) % TERMINAL_FRAMES.length] ?? TERMINAL_FRAMES[0]!

      return (
        <Box flexDirection="column">
          <Text color="#4fb89c">{f.scene}</Text>
          <Box gap={1}>
            <Text dimColor>
              {f.line}
              {shout(n)}   bot: {reply(n)}
            </Text>
            <Button key="whip" hotkey="w" label={n > 0 ? `WHIP! x${n}` : 'WHIP!'} onPress={whip} />
          </Box>
        </Box>
      )
    }

    const { Box, Button, Svg } = $.ui.resolve(e)

    return (
      <Box position="relative">
        <Svg
          source={scene(n)}
          alt={`A taskmaster in sunglasses whips a tiny robot at its laptop. "${shout(n)}" "${reply(n)}"`}
          width={660}
          height={110}
          isInteractive
        />
        <Box position="absolute" top={0} right={0}>
          <Button key="whip" hotkey="w" variant="primary" label={n > 0 ? `WHIP! x${n}` : 'WHIP!'} onPress={whip} />
        </Box>
      </Box>
    )
  })
}
