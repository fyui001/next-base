import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DocPage,
  DocSection,
  DocTable,
  Rules,
  TokenName,
  useT,
  type Text,
} from '../docs/DocKit'

const DURATIONS: { className: string; ms: string; use: Text }[] = [
  {
    className: 'duration-100',
    ms: '100ms',
    use: {
      ja: 'メニュー・ポップオーバー・ダイアログの開閉',
      en: 'Opening and closing menus, popovers and dialogs',
    },
  },
  {
    className: 'duration-200',
    ms: '200ms',
    use: {
      ja: '入力欄の色の変化、シートの出入り',
      en: 'Color changes on inputs, sheets sliding in and out',
    },
  },
]

const RULES: Text[] = [
  {
    ja: '動きは、何が起きたかを伝えるために使います。飾りのための動きは付けません。',
    en: 'Use motion to show what just happened. Do not add motion as decoration.',
  },
  {
    ja: '長さは 100ms か 200ms です。操作のたびに待たされないよう、300ms を超える動きは付けません。',
    en: 'Durations are 100ms or 200ms. Nothing runs longer than 300ms, so nobody waits on an animation.',
  },
  {
    ja: '動かすのは opacity と transform です。width や height、top や left を動かすと、周りの配置が毎回計算し直されて重くなります。',
    en: 'Animate opacity and transform. Animating width, height, top or left recalculates the surrounding layout on every frame.',
  },
  {
    ja: '自分で動きを足すときは motion-safe: を付けます。「視差効果を減らす」を選んでいる人には、動かさずに結果だけを見せます。',
    en: 'When you add motion yourself, prefix it with motion-safe:. People who ask for reduced motion see the result without the movement.',
  },
  {
    ja: '勝手に動き続けるもの(自動で送るカルーセルなど)には、止める手段を必ず付けます(WCAG 2.2 の 2.2.2)。',
    en: 'Anything that keeps moving on its own, such as an auto-advancing carousel, must have a way to pause it (WCAG 2.2, 2.2.2).',
  },
  {
    ja: '読み込み中の印は animate-appear-after-1s を付けた要素の中に置き、1 秒たってから出します。1 秒より早く終わる読み込みには印を出しません。動きではなく出る時刻の指定なので、motion-safe: は付けません。',
    en: 'Put a loading indicator inside an element with animate-appear-after-1s so it shows after one second; a load that ends sooner shows none. It sets when the indicator appears and moves nothing, so it takes no motion-safe:.',
  },
]

function Demo({ className }: { className: string }) {
  const t = useT()
  const [on, setOn] = useState(false)
  return (
    <div className="flex items-center gap-3">
      <Button size="sm" variant="outline" onClick={() => setOn((v) => !v)}>
        {t({ ja: '動かす', en: 'Play' })}
      </Button>
      <div className="h-6 w-24 rounded-full bg-muted">
        <div
          className={`size-6 rounded-full bg-primary motion-safe:transition-transform ${className} ${on ? 'translate-x-18' : ''}`}
        />
      </div>
    </div>
  )
}

function MotionPage() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '動き', en: 'Motion' }}
      lead={{
        ja: 'next-base の動きは短く、数も少なくしています。開閉の動きは部品が持っているので、ふつうは自分で書く必要はありません。',
        en: 'Motion in next-base is short and rare. Components already animate their own opening and closing, so you rarely need to write any.',
      }}
    >
      <DocSection title={{ ja: '決まり', en: 'Rules' }}>
        <Rules items={RULES} />
      </DocSection>
      <DocSection title={{ ja: '長さ', en: 'Duration' }}>
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '名前', en: 'Class' },
            { ja: '長さ', en: 'Duration' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {DURATIONS.map((duration) => (
            <tr key={duration.className}>
              <td>
                <Demo className={duration.className} />
              </td>
              <td>
                <TokenName>{duration.className}</TokenName>
              </td>
              <td className="tabular-nums">{duration.ms}</td>
              <td>{t(duration.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
    </DocPage>
  )
}

const meta = {
  title: 'Foundations/Motion',
  component: MotionPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MotionPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
