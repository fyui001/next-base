import { AspectRatio } from '@/components/ui/aspect-ratio'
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
    ja: '動画や画像、地図のように、横と縦の比を保ったまま幅に合わせて伸び縮みさせたい枠に使います。',
    en: 'Use it for a frame that should keep its width-to-height ratio while following the width, such as a video, picture or map.',
  },
  {
    ja: '読み込みの前から場所を取っておけるので、読み込んだあとに画面がずれません。',
    en: 'It reserves the space before the content loads, so the layout does not jump afterwards.',
  },
  {
    ja: '高さを中身に合わせたいものには使いません。文章を入れると、はみ出すか切れます。',
    en: 'Do not use it for content that should set its own height. Text inside it overflows or gets cut off.',
  },
]

const RATIOS: { name: string; value: number; use: Text }[] = [
  {
    name: '16 / 9',
    value: 16 / 9,
    use: {
      ja: '動画、横長のサムネイル',
      en: 'Video, wide thumbnails',
    },
  },
  {
    name: '4 / 3',
    value: 4 / 3,
    use: {
      ja: '写真、スライド',
      en: 'Photos, slides',
    },
  },
  {
    name: '1',
    value: 1,
    use: {
      ja: 'アイコン、商品の画像、プロフィールの写真',
      en: 'Icons, product pictures, profile photos',
    },
  },
  {
    name: '3 / 4',
    value: 3 / 4,
    use: {
      ja: '縦長のポスター、本の表紙',
      en: 'Tall posters, book covers',
    },
  },
]

const A11Y: Text[] = [
  {
    ja: 'AspectRatio は div で、役割も名前も持ちません。意味は中身に持たせます(img の alt、iframe の title)。',
    en: 'AspectRatio is a div with no role or name. Give the meaning to the content: alt on img, title on iframe.',
  },
  {
    ja: '中身を枠いっぱいにするには、中身に size-full を付け、画像なら object-cover を足します。',
    en: 'To fill the frame, put size-full on the content, plus object-cover for a picture.',
  },
  {
    ja: '角を丸めて中身を切るときは、AspectRatio に overflow-hidden を付けます。',
    en: 'To round the corners and clip the content, add overflow-hidden to AspectRatio.',
  },
]

const CODE = `import { AspectRatio } from '@/components/ui/aspect-ratio'

<AspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl bg-muted">
  <iframe title="Product tour" src="…" className="size-full" />
</AspectRatio>`

export function AspectRatioGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '縦横比', en: 'Aspect ratio' }}
      lead={{
        ja: '横と縦の比を決めて、幅に合わせて高さを決める枠です。CSS の aspect-ratio を使っています。',
        en: 'A frame with a fixed width-to-height ratio whose height follows its width. It uses CSS aspect-ratio.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '種類', en: 'Kinds' }}
        lead={{
          ja: 'ratio に 幅 / 高さ の数を渡します。',
          en: 'Pass width / height as ratio.',
        }}
      >
        <div className="grid grid-cols-2 items-start gap-4 sm:grid-cols-4">
          {RATIOS.map((ratio) => (
            <AspectRatio
              key={ratio.name}
              ratio={ratio.value}
              className="flex items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground"
            >
              {ratio.name}
            </AspectRatio>
          ))}
        </div>
        <DocTable
          head={[
            { ja: 'ratio', en: 'ratio' },
            { ja: '使う場面', en: 'Use for' },
          ]}
        >
          {RATIOS.map((ratio) => (
            <tr key={ratio.name}>
              <td>
                <TokenName>{ratio.name}</TokenName>
              </td>
              <td>{t(ratio.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '動画の枠を先に取っておき、読み込みで画面がずれないようにします。',
              en: 'Reserve the video frame first, so loading does not shift the layout.',
            }}
          >
            <div className="w-full">
              <AspectRatio
                ratio={16 / 9}
                className="flex items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground"
              >
                16 / 9
              </AspectRatio>
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '文章を入れると、幅が狭いときにはみ出します。',
              en: 'Text inside overflows when the width is narrow.',
            }}
          >
            <div className="w-40">
              <AspectRatio
                ratio={16 / 9}
                className="overflow-hidden rounded-xl bg-muted p-2 text-sm"
              >
                {t({
                  ja: 'この説明は枠より長いので、下が切れて読めなくなります。',
                  en: 'This text is longer than the frame, so its end is cut off and cannot be read.',
                })}
              </AspectRatio>
            </div>
          </Example>
        </Examples>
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
