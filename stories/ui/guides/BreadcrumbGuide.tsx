import { Fragment } from 'react'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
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

const PARTS: { name: string; role: Text }[] = [
  {
    name: 'Breadcrumb',
    role: {
      ja: '全体を囲む nav',
      en: 'The nav that wraps the whole trail',
    },
  },
  {
    name: 'BreadcrumbList',
    role: { ja: '階層を順に並べる ol', en: 'The ol that lists the levels' },
  },
  {
    name: 'BreadcrumbItem',
    role: { ja: '1 つの階層(li)', en: 'One level (li)' },
  },
  {
    name: 'BreadcrumbLink',
    role: {
      ja: '上の階層へのリンク。render に next/link の Link を渡せます',
      en: 'A link to a level above. render accepts Link from next/link',
    },
  },
  {
    name: 'BreadcrumbPage',
    role: {
      ja: '今いるページ。最後に置き、リンクにはしません',
      en: 'The current page. It comes last and is not a link',
    },
  },
  {
    name: 'BreadcrumbSeparator',
    role: {
      ja: '階層のあいだの区切り。何も入れなければ右向きの山形が出て、children で替えられます',
      en: 'The divider between levels. A right chevron by default; children replace it',
    },
  },
  {
    name: 'BreadcrumbEllipsis',
    role: {
      ja: '途中の階層を省いたことを示す「…」の印',
      en: 'The “…” mark that shows levels in the middle were left out',
    },
  },
]

const WHEN: Text[] = [
  {
    ja: '階層のある画面で、今のページがどこにあるかを示し、上の階層へ戻れるようにするときに使います。',
    en: 'Use a breadcrumb on screens with a hierarchy, to show where the current page sits and to let people go back up.',
  },
  {
    ja: '階層が 1 段しかない画面には置きません。',
    en: 'Do not add one to a screen that has only one level.',
  },
  {
    ja: '同じ階層の内容を切り替えるものには Tabs を使います。',
    en: 'Use Tabs to switch between content at the same level.',
  },
  {
    ja: '手順の進み具合を示すためには使いません。',
    en: 'Do not use it to show progress through steps.',
  },
  {
    ja: '階層が深いときは、最初と最後の近くだけを残し、途中を BreadcrumbEllipsis にします。',
    en: 'When the hierarchy is deep, keep the levels near the start and the end and replace the middle with BreadcrumbEllipsis.',
  },
]

const WORDING: Text[] = [
  {
    ja: '各階層の名前は、そのページの見出しと同じ言葉にします。',
    en: 'Name each level with the same words as that page’s heading.',
  },
  {
    ja: '短くします。長い名前は折り返されます。',
    en: 'Keep names short. Long names wrap.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Breadcrumb は nav で、aria-label="breadcrumb" が付きます。aria-label を渡すと名前を替えられます。',
    en: 'Breadcrumb is a nav with aria-label="breadcrumb". Passing aria-label replaces the name.',
  },
  {
    ja: '同じページに 2 つ置くときは、それぞれに違う aria-label を付けます。',
    en: 'When a page has two, give each a different aria-label.',
  },
  {
    ja: 'BreadcrumbPage には aria-current="page" が付き、今いるページとして読まれます。',
    en: 'BreadcrumbPage carries aria-current="page" and is read as the current page.',
  },
  {
    ja: 'BreadcrumbSeparator と BreadcrumbEllipsis は aria-hidden で、読み上げられません。',
    en: 'BreadcrumbSeparator and BreadcrumbEllipsis are aria-hidden and are not read.',
  },
  {
    ja: 'BreadcrumbLink は a なので、Tab で移り、Enter で開けます。',
    en: 'BreadcrumbLink is an a element, reached with Tab and opened with Enter.',
  },
]

const CODE = `import Link from 'next/link'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink render={<Link href="/users" />}>Users</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Taro Yamada</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`

const HOME: Text = { ja: 'ホーム', en: 'Home' }
const USERS: Text = { ja: 'ユーザー', en: 'Users' }
const PERSON: Text = { ja: '山田 太郎', en: 'Taro Yamada' }

const DEEP: Text[] = [
  HOME,
  { ja: '設定', en: 'Settings' },
  { ja: '組織', en: 'Organization' },
  { ja: '部署', en: 'Departments' },
  { ja: '営業部', en: 'Sales' },
  { ja: 'メンバー', en: 'Members' },
]

export function BreadcrumbGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'パンくずリスト', en: 'Breadcrumb' }}
      lead={{
        ja: '今のページが階層のどこにあるかを示し、上の階層へ戻るための部品です。',
        en: 'Shows where the current page sits in the hierarchy and links back up.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
        <Breadcrumb
          aria-label={t({ ja: '部品の見本', en: 'Sample of the parts' })}
        >
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">{t(HOME)}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">{t(USERS)}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t(PERSON)}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <DocTable
          head={[
            { ja: '部品', en: 'Part' },
            { ja: '役割', en: 'Role' },
          ]}
        >
          {PARTS.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
              </td>
              <td>{t(item.role)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '最後は今のページにして、リンクにしません。',
              en: 'End with the current page, and do not make it a link.',
            }}
          >
            <Breadcrumb
              aria-label={t({
                ja: 'よい例: 今のページで終わる',
                en: 'Do: ends with the current page',
              })}
            >
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{t(HOME)}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{t(USERS)}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t(PERSON)}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '今のページまでリンクにすると、どこにいるのかが分かりません。',
              en: 'When the current page is also a link, nothing shows where you are.',
            }}
          >
            <Breadcrumb
              aria-label={t({
                ja: 'よくない例: 全部がリンク',
                en: 'Don’t: every level is a link',
              })}
            >
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{t(HOME)}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{t(USERS)}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{t(PERSON)}</BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '深い階層は、途中を省いて短くします。',
              en: 'Shorten a deep hierarchy by leaving out the middle.',
            }}
          >
            <Breadcrumb
              aria-label={t({
                ja: 'よい例: 途中を省く',
                en: 'Do: the middle is left out',
              })}
            >
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{t(DEEP[0])}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">{t(DEEP[4])}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t(DEEP[5])}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '全部の階層を並べると折り返して、場所を取ります。',
              en: 'Listing every level wraps and takes up space.',
            }}
          >
            <Breadcrumb
              aria-label={t({
                ja: 'よくない例: 全部の階層を並べる',
                en: 'Don’t: every level is listed',
              })}
            >
              <BreadcrumbList>
                {DEEP.slice(0, 5).map((level) => (
                  <Fragment key={level.en}>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#">{t(level)}</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                  </Fragment>
                ))}
                <BreadcrumbItem>
                  <BreadcrumbPage>{t(DEEP[5])}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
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
