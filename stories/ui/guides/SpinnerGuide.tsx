import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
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
    ja: '終わるまでの時間が分からない処理を待ってもらうときに使います。ボタンを押したあとの送信中や、小さな範囲の読み込み中です。',
    en: 'Use a spinner while waiting for work of unknown length, such as sending after a button press or loading a small area.',
  },
  {
    ja: 'どこまで進んだか分かる処理(アップロードなど)には Progress を使います。',
    en: 'When the share done is known (an upload, for example), use Progress.',
  },
  {
    ja: '一覧やカードのように形の決まった場所を読み込むときは Skeleton を使います。読み込み後に画面がずれません。',
    en: 'For an area with a known shape, such as a list or cards, use Skeleton. The layout does not jump when the content arrives.',
  },
]

const SIZES: { name: string; use: Text }[] = [
  {
    name: 'size-4',
    use: {
      ja: '既定。ボタンや文の中',
      en: 'The default. Inside buttons and text',
    },
  },
  {
    name: 'size-6',
    use: {
      ja: 'カードやパネルの中央',
      en: 'In the middle of a card or panel',
    },
  },
  {
    name: 'size-8',
    use: {
      ja: '画面の大部分を待つとき',
      en: 'When most of the screen is waiting',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '読み上げの名前は既定で Loading です。画面の言葉に合わせて aria-label で渡します(「読み込み中」)。',
    en: 'The spoken name is Loading by default. Pass the screen’s language with aria-label: “読み込み中”.',
  },
  {
    ja: '何を待っているのかが分かるなら、それを書きます(「メンバーを読み込み中」)。',
    en: 'When it is clear what is being waited for, say it: “Loading members…”.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Spinner は role="status" と aria-label="Loading" を持ちます。aria-label を渡すと名前が変わります。',
    en: 'Spinner has role="status" and aria-label="Loading". Passing aria-label changes the name.',
  },
  {
    ja: 'ボタンの中や、隣に文字を置くときは、Spinner に aria-hidden と role={undefined} を渡し、文字のほうで伝えます。同じことを 2 回読ませません。',
    en: 'Inside a button, or next to text, pass aria-hidden and role={undefined} to the spinner and let the text speak. Do not say the same thing twice.',
  },
  {
    ja: '回転は motion-safe: の中にあります。「視差効果を減らす」を選んでいる人には、止まったアイコンが出ます。',
    en: 'The rotation is behind motion-safe:. People who ask for reduced motion see a still icon.',
  },
  {
    ja: '送信中のボタンは disabled にして、二重に押されないようにします。',
    en: 'Disable a button while it is sending, so that it is not pressed twice.',
  },
]

const CODE = `import { Spinner } from '@/components/ui/spinner'

<Spinner aria-label="読み込み中" />

<Button disabled>
  <Spinner data-icon="inline-start" aria-hidden role={undefined} />
  Saving…
</Button>`

export function SpinnerGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'スピナー', en: 'Spinner' }}
      lead={{
        ja: '回る印で、処理が進んでいることを伝える部品です。終わるまでの時間が分からないときに使います。',
        en: 'A rotating mark that shows work is under way, for when the remaining time is unknown.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '大きさ', en: 'Sizes' }}
        lead={{
          ja: 'className の size-* で変えます。',
          en: 'Change it with a size-* class.',
        }}
      >
        <div className="flex items-center gap-6">
          <Spinner aria-label={t({ ja: '読み込み中', en: 'Loading' })} />
          <Spinner
            className="size-6"
            aria-label={t({ ja: '読み込み中', en: 'Loading' })}
          />
          <Spinner
            className="size-8"
            aria-label={t({ ja: '読み込み中', en: 'Loading' })}
          />
        </div>
        <DocTable
          head={[
            { ja: 'クラス', en: 'Class' },
            { ja: '使う場面', en: 'Use for' },
          ]}
        >
          {SIZES.map((size) => (
            <tr key={size.name}>
              <td>
                <TokenName>{size.name}</TokenName>
              </td>
              <td>{t(size.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="flex flex-wrap items-center gap-6">
          <Button disabled>
            <Spinner data-icon="inline-start" aria-hidden role={undefined} />
            {t({ ja: '保存中…', en: 'Saving…' })}
          </Button>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner aria-hidden role={undefined} />
            <span role="status">
              {t({
                ja: 'メンバーを読み込み中…',
                en: 'Loading members…',
              })}
            </span>
          </div>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '押したボタンの中に出し、ボタンを使えなくします。',
              en: 'Show it in the button that was pressed, and disable the button.',
            }}
            source={{
              label: 'Carbon Design System — Button usage',
              href: 'https://carbondesignsystem.com/components/button/usage/',
            }}
          >
            <Button disabled>
              <Spinner data-icon="inline-start" aria-hidden role={undefined} />
              {t({ ja: '送信中…', en: 'Sending…' })}
            </Button>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'ページ全体の読み込みに Spinner だけを出しません。ページ全体には Skeleton を使います。',
              en: 'Do not show only a spinner while a whole page loads. Use Skeleton for full-page loads.',
            }}
            source={{
              label: 'Nielsen Norman Group — Skeleton Screens 101',
              href: 'https://www.nngroup.com/articles/skeleton-screens/',
            }}
          >
            <div className="flex h-32 w-full items-center justify-center rounded-lg border bg-background">
              <Spinner
                className="size-8"
                aria-label={t({ ja: '読み込み中', en: 'Loading' })}
              />
            </div>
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
