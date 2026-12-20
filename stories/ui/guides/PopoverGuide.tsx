import { CircleHelp, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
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
    ja: 'ボタンのそばに、小さな入力や補足を出すときに使います。押して開き、後ろの画面も操作できます。',
    en: 'Use a popover for a small input or note next to a button. It opens on press and the page behind stays usable.',
  },
  {
    ja: '字だけの短い補足で、押せるものを中に置かないなら Tooltip を使います。',
    en: 'Use Tooltip for a short text hint with nothing to press inside.',
  },
  {
    ja: '操作を選ぶ一覧なら DropdownMenu を使います。',
    en: 'Use DropdownMenu for a list of actions to choose from.',
  },
  {
    ja: '中身が増えて、幅 w-72 に収まらなくなったら Dialog か Sheet にします。',
    en: 'Move to Dialog or Sheet when the content no longer fits the w-72 width.',
  },
]

const PROPS: { name: string; value: string; use: Text }[] = [
  {
    name: 'side',
    value: 'bottom',
    use: {
      ja: '開くボタンのどちら側に出すか。top、right、bottom、left など',
      en: 'Which side of the trigger it opens on: top, right, bottom, left and so on',
    },
  },
  {
    name: 'align',
    value: 'center',
    use: {
      ja: '開くボタンに対するそろえ方。start、center、end',
      en: 'How it lines up with the trigger: start, center or end',
    },
  },
  {
    name: 'sideOffset',
    value: '4',
    use: {
      ja: '開くボタンとのすき間',
      en: 'The gap between it and the trigger',
    },
  },
  {
    name: 'alignOffset',
    value: '0',
    use: {
      ja: 'そろえる位置からのずらし',
      en: 'The shift from the aligned position',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'PopoverTitle は、中身が何かを名詞で短く書きます(「表示の設定」)。',
    en: 'PopoverTitle names the content with a short noun phrase (“Display settings”).',
  },
  {
    ja: '補足の文は 1〜2 文にします。長い説明はヘルプのページへリンクします。',
    en: 'Keep a note to one or two sentences. Link to a help page for anything longer.',
  },
  {
    ja: '開くボタンには、何が開くかが分かるラベルを付けます。',
    en: 'Label the trigger so that it says what opens.',
  },
]

const A11Y: Text[] = [
  {
    ja: '読み上げには dialog として伝わります。PopoverTitle が名前、PopoverDescription が説明になるので、PopoverTitle を入れます。',
    en: 'It is announced as a dialog. PopoverTitle is its name and PopoverDescription its description, so include PopoverTitle.',
  },
  {
    ja: 'Esc か、外側を押すと閉じます。',
    en: 'Esc or a press outside closes it.',
  },
  {
    ja: 'アイコンだけの開くボタンには aria-label で名前を付けます。',
    en: 'Give an icon-only trigger a name with aria-label.',
  },
  {
    ja: 'マウスを載せただけでは開きません。PopoverTrigger に openOnHover を付けると載せても開きますが、指では載せられないので、押して開ける形を残します。',
    en: 'It does not open on hover. openOnHover on PopoverTrigger adds that, but fingers cannot hover, so keep it openable by press.',
  },
]

const CODE = `import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>
    Display settings
  </PopoverTrigger>
  <PopoverContent align="start">
    <PopoverHeader>
      <PopoverTitle>Display settings</PopoverTitle>
      <PopoverDescription>Applies to this list only.</PopoverDescription>
    </PopoverHeader>
    …
  </PopoverContent>
</Popover>`

export function PopoverGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ポップオーバー', en: 'Popover' }}
      lead={{
        ja: 'ボタンを押すと、そのそばに小さな中身を出す部品です。',
        en: 'A small panel that opens next to a button when it is pressed.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '出す位置', en: 'Position' }}
        lead={{
          ja: 'PopoverContent の props で決めます。画面の端で収まらないときは、収まる側へ自動で移ります。',
          en: 'Set it with props on PopoverContent. Near an edge of the screen it moves to a side where it fits.',
        }}
      >
        <DocTable
          head={[
            { ja: 'prop', en: 'prop' },
            { ja: '初めの値', en: 'Default' },
            { ja: '意味', en: 'Meaning' },
          ]}
        >
          {PROPS.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
              </td>
              <td>
                <TokenName>{item.value}</TokenName>
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '見出しと、1〜2 個の入力だけを入れます。',
              en: 'A title and one or two inputs.',
            }}
          >
            <Popover>
              <PopoverTrigger render={<Button variant="outline" />}>
                <SlidersHorizontal data-icon="inline-start" />
                {t({ ja: '表示の設定', en: 'Display settings' })}
              </PopoverTrigger>
              <PopoverContent align="start">
                <PopoverHeader>
                  <PopoverTitle>
                    {t({ ja: '表示の設定', en: 'Display settings' })}
                  </PopoverTitle>
                  <PopoverDescription>
                    {t({
                      ja: 'この一覧だけに効きます。',
                      en: 'Applies to this list only.',
                    })}
                  </PopoverDescription>
                </PopoverHeader>
                <div className="grid gap-2">
                  <Label htmlFor="popover-guide-rows">
                    {t({ ja: '1 ページの行数', en: 'Rows per page' })}
                  </Label>
                  <Input
                    id="popover-guide-rows"
                    type="number"
                    defaultValue="20"
                  />
                </div>
              </PopoverContent>
            </Popover>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '項目の多いフォームを入れません。狭くて見通せず、外側を押すと入力ごと閉じます。',
              en: 'Do not put a long form in it. It is cramped, and a press outside closes it with the input.',
            }}
          >
            <div className="flex w-72 flex-col gap-3 rounded-3xl bg-popover p-4 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/5">
              <p className="text-base font-medium">
                {t({ ja: 'ユーザーを追加', en: 'Add user' })}
              </p>
              {[
                { ja: '名前', en: 'Name' },
                { ja: 'メールアドレス', en: 'Email' },
                { ja: '部署', en: 'Department' },
                { ja: '役割', en: 'Role' },
                { ja: '電話番号', en: 'Phone' },
              ].map((field) => (
                <div key={field.en} className="grid gap-1">
                  <span className="text-xs text-muted-foreground">
                    {t(field)}
                  </span>
                  <div className="h-8 rounded-lg border" />
                </div>
              ))}
            </div>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'リンクを含む補足は、Tooltip ではなく Popover に入れます。',
              en: 'A note that contains a link goes in a Popover, not a Tooltip.',
            }}
          >
            <Popover>
              <PopoverTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t({
                      ja: '権限について',
                      en: 'About permissions',
                    })}
                  />
                }
              >
                <CircleHelp />
              </PopoverTrigger>
              <PopoverContent>
                <PopoverHeader>
                  <PopoverTitle>
                    {t({ ja: '権限について', en: 'About permissions' })}
                  </PopoverTitle>
                  <PopoverDescription>
                    {t({
                      ja: '管理者はユーザーの追加と削除ができます。',
                      en: 'Admins can add and remove users.',
                    })}
                  </PopoverDescription>
                </PopoverHeader>
                <a href="#" className="underline underline-offset-4">
                  {t({ ja: '権限の一覧を見る', en: 'See all permissions' })}
                </a>
              </PopoverContent>
            </Popover>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '取り消せない操作の確認に使いません。外側を押すだけで閉じてしまいます。AlertDialog を使います。',
              en: 'Do not confirm an irreversible action in it. A press outside dismisses it. Use AlertDialog.',
            }}
          >
            <Popover>
              <PopoverTrigger render={<Button variant="destructive" />}>
                {t({ ja: '削除', en: 'Delete' })}
              </PopoverTrigger>
              <PopoverContent>
                <PopoverHeader>
                  <PopoverTitle>
                    {t({ ja: '削除しますか?', en: 'Delete this?' })}
                  </PopoverTitle>
                </PopoverHeader>
                <Button variant="destructive" size="sm">
                  {t({ ja: 'はい', en: 'Yes' })}
                </Button>
              </PopoverContent>
            </Popover>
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
