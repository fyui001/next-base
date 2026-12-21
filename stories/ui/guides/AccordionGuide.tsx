import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Code,
  DocPage,
  DocSection,
  DocTable,
  Example,
  Examples,
  Rules,
  TokenName,
  useT,
  type Text,
} from '../../docs/DocKit'

const WHEN: Text[] = [
  {
    ja: '見出しの並びを先に見せ、読みたい項目だけを開いてもらうときに使います。よくある質問や、細かい設定の説明などです。',
    en: 'Use it to show a list of headings first and let people open only the items they want: an FAQ, or details of advanced settings.',
  },
  {
    ja: '開閉する場所が 1 つだけなら Collapsible を使います。',
    en: 'For a single area that opens and closes, use Collapsible.',
  },
  {
    ja: 'どの項目も読んでほしい大事な内容なら、畳まずにそのまま並べます。閉じた中身は読まれにくくなります。',
    en: 'When every item matters, do not fold it; lay it out. Closed content is often not read.',
  },
  {
    ja: '内容ごとに面を切り替えて、1 つだけを見せたいなら Tabs を使います。',
    en: 'To switch between panels and show only one, use Tabs.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Accordion',
    use: {
      ja: '全体。value / defaultValue(開いている項目の配列)、multiple、disabled、hiddenUntilFound を受けます',
      en: 'The whole list. Takes value / defaultValue (an array of open items), multiple, disabled and hiddenUntilFound',
    },
  },
  {
    name: 'AccordionItem',
    use: {
      ja: '項目 1 つ。value で名前を付け、disabled で開けなくします',
      en: 'One item. value names it; disabled keeps it from opening',
    },
  },
  {
    name: 'AccordionTrigger',
    use: {
      ja: '見出しのボタン。h3 の中に置かれ、右に開閉の矢印が付きます',
      en: 'The heading button. It sits inside an h3, with an arrow on the right that shows open or closed',
    },
  },
  {
    name: 'AccordionContent',
    use: {
      ja: '開いたときの中身。段落やリンクを置けます',
      en: 'The content shown when open. It can hold paragraphs and links',
    },
  },
]

const KINDS: { name: string; use: Text }[] = [
  {
    name: 'multiple={false}',
    use: {
      ja: '既定。1 つを開くと、開いていたほかの項目が閉じます',
      en: 'The default. Opening one item closes the one that was open',
    },
  },
  {
    name: 'multiple',
    use: {
      ja: 'いくつでも同時に開けます。見比べたい内容に向きます',
      en: 'Any number can be open at once. Suits content people compare',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'data-open',
    look: {
      ja: '開いた項目は背景が muted になり、矢印が上を向きます',
      en: 'An open item gets a muted background and the arrow points up',
    },
  },
  {
    name: 'focus-visible',
    look: {
      ja: 'キーボードで移ると、見出しに輪が出ます',
      en: 'Reached with the keyboard, the heading gets a ring',
    },
  },
  {
    name: 'disabled',
    look: {
      ja: '見出しが薄くなり、押せず、Tab でも止まりません',
      en: 'The heading fades, cannot be pressed, and Tab skips it',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しだけで中身が分かるように書きます。質問なら質問の形のまま(「返品できますか」)。',
    en: 'Write headings that say what is inside. For questions, keep them as questions: “Can I return an item?”.',
  },
  {
    ja: '「詳細」「その他」のような、開くまで中身が分からない見出しにしません。',
    en: 'Avoid headings such as “Details” or “Other” that hide what is inside.',
  },
]

const A11Y: Text[] = [
  {
    ja: '見出しは h3 の中の button で、aria-expanded で開閉を伝えます。見出しの段は h3 に決まっていて変えられないので、まわりの見出しの段をそれに合わせます。',
    en: 'Each heading is a button inside an h3, and reports open or closed with aria-expanded. The level is fixed at h3, so arrange the surrounding headings to fit.',
  },
  {
    ja: 'Tab で見出しから見出しへ移り、Enter か Space で開閉します。開いた中身にリンクがあれば、次の Tab でそこへ移ります。',
    en: 'Tab moves from heading to heading; Enter or Space opens and closes. Links inside an open item come next in the Tab order.',
  },
  {
    ja: '矢印キーでは見出しの間を移りません。Base UI は、矢印キーで移る形をやめた APG の新しい指針に従っています。矢印キーは長い中身を読むときのスクロールに使われます。',
    en: 'Arrow keys do not move between headings. Base UI follows the updated APG guidance, which dropped arrow-key movement; arrow keys stay free for scrolling long content.',
  },
  {
    ja: 'hiddenUntilFound を付けると、閉じた中身もブラウザのページ内検索で見つかり、見つかった項目が開きます。',
    en: 'With hiddenUntilFound, the browser’s find-in-page also searches closed content and opens the item that matches.',
  },
  {
    ja: '開閉の動きは motion-safe: の中にあります。「視差効果を減らす」を選んでいる人には、すぐに開いて閉じます。',
    en: 'The open and close motion is behind motion-safe:. People who ask for reduced motion see it open and close at once.',
  },
]

const CODE = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

<Accordion multiple hiddenUntilFound>
  <AccordionItem value="shipping">
    <AccordionTrigger>How long does shipping take?</AccordionTrigger>
    <AccordionContent>Orders arrive within 3 to 5 business days.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionTrigger>Can I return an item?</AccordionTrigger>
    <AccordionContent>Yes, within 30 days of delivery.</AccordionContent>
  </AccordionItem>
</Accordion>`

const QUESTIONS: { value: string; question: Text; answer: Text }[] = [
  {
    value: 'shipping',
    question: {
      ja: '届くまでどのくらいかかりますか',
      en: 'How long does shipping take?',
    },
    answer: {
      ja: '3〜5 営業日で届きます。',
      en: 'Orders arrive within 3 to 5 business days.',
    },
  },
  {
    value: 'returns',
    question: { ja: '返品できますか', en: 'Can I return an item?' },
    answer: {
      ja: 'はい。届いてから 30 日以内で、使っておらず箱に入っていれば返品できます。',
      en: 'Yes, within 30 days of delivery, unused and in its box.',
    },
  },
  {
    value: 'payment',
    question: {
      ja: 'どの支払い方法が使えますか',
      en: 'Which payment methods do you accept?',
    },
    answer: {
      ja: 'クレジットカード、銀行振込、コンビニ払いが使えます。',
      en: 'Credit cards, bank transfer and convenience store payment.',
    },
  },
]

export function AccordionGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'アコーディオン', en: 'Accordion' }}
      lead={{
        ja: '見出しを押すと、その下の中身が開いたり閉じたりする並びです。動きは Base UI が持っています。',
        en: 'A list of headings that each open and close the content beneath them. Base UI supplies the behavior.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {PARTS.map((part) => (
            <tr key={part.name}>
              <td>
                <TokenName>{part.name}</TokenName>
              </td>
              <td>{t(part.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Accordion defaultValue={['shipping']}>
            {QUESTIONS.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{t(item.question)}</AccordionTrigger>
                <AccordionContent>{t(item.answer)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <Accordion multiple defaultValue={['returns', 'payment']}>
            {QUESTIONS.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{t(item.question)}</AccordionTrigger>
                <AccordionContent>{t(item.answer)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <DocTable
          head={[
            { ja: '指定', en: 'Prop' },
            { ja: '動き', en: 'Behavior' },
          ]}
        >
          {KINDS.map((kind) => (
            <tr key={kind.name}>
              <td>
                <TokenName>{kind.name}</TokenName>
              </td>
              <td>{t(kind.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <Accordion defaultValue={['open']} className="max-w-lg">
          <AccordionItem value="open">
            <AccordionTrigger>
              {t({ ja: '開いている', en: 'Open' })}
            </AccordionTrigger>
            <AccordionContent>
              {t({ ja: '中身が見えています。', en: 'The content is visible.' })}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="closed">
            <AccordionTrigger>
              {t({ ja: '閉じている', en: 'Closed' })}
            </AccordionTrigger>
            <AccordionContent>
              {t({ ja: '中身は隠れています。', en: 'The content is hidden.' })}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="disabled" disabled>
            <AccordionTrigger>
              {t({ ja: '使えない', en: 'Disabled' })}
            </AccordionTrigger>
            <AccordionContent>
              {t({ ja: '開けません。', en: 'It cannot be opened.' })}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <DocTable
          head={[
            { ja: '属性', en: 'Attribute' },
            { ja: '見た目', en: 'Look' },
          ]}
        >
          {STATES.map((state) => (
            <tr key={state.name}>
              <td>
                <TokenName>{state.name}</TokenName>
              </td>
              <td>{t(state.look)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'GOV.UK Design System — Accordion',
              href: 'https://design-system.service.gov.uk/components/accordion/',
            }}
            caption={{
              ja: '見出しだけで中身が分かります。',
              en: 'The headings say what is inside.',
            }}
          >
            <Accordion>
              {QUESTIONS.slice(0, 2).map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                  <AccordionTrigger>{t(item.question)}</AccordionTrigger>
                  <AccordionContent>{t(item.answer)}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'GOV.UK Design System — Accordion',
              href: 'https://design-system.service.gov.uk/components/accordion/',
            }}
            caption={{
              ja: '「詳細」「その他」では、開くまで何が入っているか分かりません。',
              en: '“Details” and “Other” hide what is inside until opened.',
            }}
          >
            <Accordion>
              <AccordionItem value="details">
                <AccordionTrigger>
                  {t({ ja: '詳細', en: 'Details' })}
                </AccordionTrigger>
                <AccordionContent>
                  {t({ ja: '配送について。', en: 'About shipping.' })}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="other">
                <AccordionTrigger>
                  {t({ ja: 'その他', en: 'Other' })}
                </AccordionTrigger>
                <AccordionContent>
                  {t({ ja: '返品について。', en: 'About returns.' })}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Example>
        </Examples>
      </DocSection>

      <DocSection title={{ ja: '文言', en: 'Wording' }}>
        <Rules items={WORDING} />
      </DocSection>

      <DocSection title={{ ja: 'アクセシビリティ', en: 'Accessibility' }}>
        <Rules items={A11Y} />
      </DocSection>

      <DocSection title={{ ja: 'コード', en: 'Code' }}>
        <Code>{CODE}</Code>
      </DocSection>
    </DocPage>
  )
}
