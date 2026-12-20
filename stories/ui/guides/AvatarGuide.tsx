import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'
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

type Size = 'sm' | 'default' | 'lg'

const SIZES: { size: Size; box: string; use: Text }[] = [
  {
    size: 'sm',
    box: 'size-6',
    use: {
      ja: '表の行や、詰まった一覧の中',
      en: 'Inside table rows and dense lists',
    },
  },
  {
    size: 'default',
    box: 'size-8',
    use: {
      ja: 'ふつうの大きさ。迷ったらこれです',
      en: 'The ordinary size. The default choice',
    },
  },
  {
    size: 'lg',
    box: 'size-10',
    use: {
      ja: 'プロフィールの見出しなど、その人が主役の場所',
      en: 'Places where the person is the subject, such as a profile header',
    },
  },
]

const PARTS: { name: string; role: Text }[] = [
  {
    name: 'Avatar',
    role: {
      ja: '丸い入れ物。size で大きさを決めます',
      en: 'The round container. size sets how large it is',
    },
  },
  {
    name: 'AvatarImage',
    role: {
      ja: '画像。読み込めたときだけ表示されます',
      en: 'The picture. It is shown only once it has loaded',
    },
  },
  {
    name: 'AvatarFallback',
    role: {
      ja: '画像が無いとき・読み込めないときに出る中身。頭文字を入れます',
      en: 'What is shown when there is no picture or it fails to load. Put initials here',
    },
  },
  {
    name: 'AvatarBadge',
    role: {
      ja: '右下に重ねる小さな丸',
      en: 'A small dot placed over the bottom right corner',
    },
  },
  {
    name: 'AvatarGroup',
    role: {
      ja: '何人かを少し重ねて横に並べます',
      en: 'Lines up several people with a slight overlap',
    },
  },
  {
    name: 'AvatarGroupCount',
    role: {
      ja: 'AvatarGroup の最後に置く、残りの人数',
      en: 'The number of remaining people, placed last in an AvatarGroup',
    },
  },
]

const WHEN: Text[] = [
  {
    ja: '人やチームを、小さな丸い画像で表すときに使います。',
    en: 'Use an avatar to show a person or a team as a small round picture.',
  },
  {
    ja: '画像が無い人のために、AvatarFallback に頭文字を必ず入れます。',
    en: 'Always put initials in AvatarFallback for people who have no picture.',
  },
  {
    ja: 'ファイルや機能のような、人でないものにはアイコンを使います。',
    en: 'Use an icon for things that are not people, such as files and features.',
  },
  {
    ja: '何人かをまとめて見せるときは AvatarGroup に入れ、入りきらない人数は AvatarGroupCount で示します。',
    en: 'To show several people together, put them in an AvatarGroup and show the remainder with AvatarGroupCount.',
  },
]

const WORDING: Text[] = [
  {
    ja: '頭文字は 2 字までにします。',
    en: 'Keep initials to two characters.',
  },
  {
    ja: 'AvatarGroupCount は「+3」のように、残りの人数を数字で書きます。',
    en: 'Write AvatarGroupCount as a number of remaining people, such as “+3”.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'AvatarImage の alt に、その人の名前を書きます。',
    en: 'Write the person’s name in the alt of AvatarImage.',
  },
  {
    ja: '名前がすぐ隣に字で出ているときは alt="" にします。同じ名前が 2 回読まれないようにするためです。',
    en: 'When the name is written right next to it, use alt="" so that the name is not read twice.',
  },
  {
    ja: '画像が読み込めないあいだは AvatarFallback が出て、中の頭文字が読み上げられます。',
    en: 'Until the picture loads, AvatarFallback is shown and its initials are read.',
  },
  {
    ja: 'AvatarBadge は名前を持たない span です。色の丸だけでは状態が伝わらないので、状態は近くに言葉でも書きます。',
    en: 'AvatarBadge is a span with no name. A colored dot alone does not carry a state, so also write the state in words nearby.',
  },
]

const CODE = `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'

<Avatar>
  <AvatarImage src={user.imageUrl} alt={user.name} />
  <AvatarFallback>YT</AvatarFallback>
</Avatar>

<Avatar size="sm">
  <AvatarFallback>YT</AvatarFallback>
</Avatar>

<AvatarGroup>
  <Avatar>
    <AvatarFallback>YT</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>KS</AvatarFallback>
  </Avatar>
  <AvatarGroupCount>+3</AvatarGroupCount>
</AvatarGroup>`

const MANY = ['YT', 'KS', 'MN', 'AO', 'HK', 'RI', 'TS', 'NM']

export function AvatarGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'アバター', en: 'Avatar' }}
      lead={{
        ja: '人やチームを、丸い画像か頭文字で表す部品です。',
        en: 'A round picture or initials that stand for a person or a team.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '大きさ', en: 'Size' }}
        lead={{
          ja: '大きさは size で変えます。',
          en: 'Change the size with size.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: 'size', en: 'size' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {SIZES.map((item) => (
            <tr key={item.size}>
              <td>
                <Avatar size={item.size}>
                  <AvatarFallback>YT</AvatarFallback>
                </Avatar>
              </td>
              <td>
                <div className="flex flex-wrap items-center gap-2">
                  <TokenName>{item.size}</TokenName>
                  <span className="text-xs text-muted-foreground">
                    {item.box}
                  </span>
                </div>
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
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
        <div className="flex flex-wrap items-center gap-6">
          <Avatar>
            <AvatarImage
              src="https://github.com/shadcn.png"
              alt={t({ ja: 'shadcn のアイコン', en: 'shadcn’s picture' })}
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-2 text-sm">
            <Avatar>
              <AvatarFallback>YT</AvatarFallback>
              <AvatarBadge />
            </Avatar>
            {t({ ja: '山田 太郎(対応中)', en: 'Taro Yamada (on duty)' })}
          </div>
          <AvatarGroup>
            <Avatar>
              <AvatarFallback>YT</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>KS</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>MN</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '頭文字は 2 字までにします。',
              en: 'Keep initials to two characters.',
            }}
          >
            <Avatar>
              <AvatarFallback>YT</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>KS</AvatarFallback>
            </Avatar>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '名前をそのまま入れると、丸からはみ出します。',
              en: 'A whole name does not fit in the circle.',
            }}
          >
            <Avatar>
              <AvatarFallback>
                {t({ ja: '山田太郎', en: 'Yamada' })}
              </AvatarFallback>
            </Avatar>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '人数が多いときは数人だけ見せ、残りは数字にします。',
              en: 'With many people, show a few and give the rest as a number.',
            }}
          >
            <AvatarGroup>
              {MANY.slice(0, 3).map((initials) => (
                <Avatar key={initials}>
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>+5</AvatarGroupCount>
            </AvatarGroup>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '全員を並べると場所を取り、何人いるのかも数えにくくなります。',
              en: 'Showing everyone takes space and makes the total hard to count.',
            }}
          >
            <AvatarGroup>
              {MANY.map((initials) => (
                <Avatar key={initials}>
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '1 つの並びの中では、大きさをそろえます。',
              en: 'Keep one size within a single row.',
            }}
          >
            <AvatarGroup>
              <Avatar size="sm">
                <AvatarFallback>YT</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>KS</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>MN</AvatarFallback>
              </Avatar>
            </AvatarGroup>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '大きさを混ぜると、大きい人が特別に見えます。',
              en: 'Mixed sizes make the larger person look special.',
            }}
          >
            <AvatarGroup className="items-center">
              <Avatar size="sm">
                <AvatarFallback>YT</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarFallback>KS</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>MN</AvatarFallback>
              </Avatar>
            </AvatarGroup>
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
