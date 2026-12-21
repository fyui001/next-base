import { Skeleton } from '@/components/ui/skeleton'
import {
  Code,
  DocPage,
  DocSection,
  Example,
  Examples,
  Rules,
  useT,
  type Text,
} from '../../docs/DocKit'

const WHEN: Text[] = [
  {
    ja: '内容の読み込みを待つあいだ、その内容が入る場所に、同じ形の灰色の箱を先に置くときに使います。',
    en: 'Use a skeleton while content loads, to put a gray box of the same shape where the content will appear.',
  },
  {
    ja: '読み込みが終わったら、同じ場所で本物の内容に置き換えます。',
    en: 'When loading finishes, replace it with the real content in the same place.',
  },
  {
    ja: 'ボタンを押したあとの処理待ちには使いません。押したボタンの側で、処理中であることを示します。',
    en: 'Do not use it for waiting after a button press. Show that the action is in progress on the button itself.',
  },
  {
    ja: 'DataTable は loading を渡すと自分で読み込み中の行を出します。Skeleton を重ねません。',
    en: 'DataTable shows its own loading row when loading is passed. Do not add a Skeleton on top of it.',
  },
]

const SHAPE: Text[] = [
  {
    ja: 'Skeleton は、灰色の地が明滅する角の丸い箱です。大きさは持っていません。',
    en: 'A skeleton is a rounded box with a pulsing gray fill. It has no size of its own.',
  },
  {
    ja: '大きさは className で付けます(h-4 w-48 など)。置き換わる内容と同じ高さと幅にして、読み込みのあとで画面がずれないようにします。',
    en: 'Set the size with className, such as h-4 w-48. Match the height and width of the content it stands for, so the screen does not shift after loading.',
  },
  {
    ja: '丸い画像の代わりには rounded-full を付けます。',
    en: 'Add rounded-full when it stands for a round picture.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Skeleton は役割も名前も持たない div で、読み上げには何も伝わりません。',
    en: 'A skeleton is a div with no role and no name, so a screen reader reports nothing for it.',
  },
  {
    ja: '読み込み中であることは、内容が入る入れ物に aria-busy="true" を付けて伝え、読み込みが終わったら外します。',
    en: 'Report loading with aria-busy="true" on the container that will hold the content, and remove it when loading finishes.',
  },
  {
    ja: '見出しやラベルのように先に分かっている字は、Skeleton にせず最初から出します。',
    en: 'Show text that is known in advance, such as headings and labels, from the start. Do not turn it into a skeleton.',
  },
]

const CODE = `import { Skeleton } from '@/components/ui/skeleton'

<div aria-busy="true" className="flex items-center gap-4">
  <Skeleton className="size-12 rounded-full" />
  <div className="grid gap-2">
    <Skeleton className="h-4 w-48" />
    <Skeleton className="h-4 w-32" />
  </div>
</div>`

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-3 rounded-xl border bg-card p-4 text-sm">
      {children}
    </div>
  )
}

export function SkeletonGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'スケルトン', en: 'Skeleton' }}
      lead={{
        ja: '読み込みを待つあいだ、内容が入る場所に置く灰色の箱です。',
        en: 'A gray box that holds the place of content while it loads.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '形と大きさ', en: 'Shape and size' }}>
        <Frame>
          <div className="flex items-center gap-4">
            <Skeleton className="size-12 rounded-full" />
            <div className="grid gap-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        </Frame>
        <Rules items={SHAPE} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '読み込んだあとの内容と同じ形に並べます。',
              en: 'Lay it out in the same shape as the loaded content.',
            }}
            source={{
              label: 'Nielsen Norman Group — Skeleton Screens 101',
              href: 'https://www.nngroup.com/articles/skeleton-screens/',
            }}
          >
            <Frame>
              <div className="flex items-center gap-3">
                <Skeleton className="size-8 rounded-full" />
                <div className="grid gap-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            </Frame>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '大きな箱 1 つでは、出てくる内容がどんな形に並ぶのかが分かりません。',
              en: 'One large box does not show how the content that will appear is laid out.',
            }}
            source={{
              label: 'Nielsen Norman Group — Skeleton Screens 101',
              href: 'https://www.nngroup.com/articles/skeleton-screens/',
            }}
          >
            <Frame>
              <Skeleton className="h-24 w-full" />
            </Frame>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'データから作る文字だけを Skeleton にし、データに依らない文字は先に出します。',
              en: 'Only text that comes from data is a skeleton; text that does not depend on data is shown first.',
            }}
            source={{
              label: 'Carbon Design System — Loading pattern',
              href: 'https://carbondesignsystem.com/patterns/loading-pattern/',
            }}
          >
            <Frame>
              <div className="font-medium">
                {t({ ja: '今月の売上', en: 'Sales this month' })}
              </div>
              <Skeleton className="h-6 w-28" />
            </Frame>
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
