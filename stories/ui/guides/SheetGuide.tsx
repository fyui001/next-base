import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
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

type Side = 'right' | 'left' | 'top' | 'bottom'

const WHEN: Text[] = [
  {
    ja: '一覧を開いたまま、1 件の詳細や長めの入力を見せるときに使います。画面の端から出て、高さか幅いっぱいを使えます。',
    en: 'Use a sheet to show the details of one item or a longer form while the list stays in place. It slides in from an edge and can use the full height or width.',
  },
  {
    ja: '1〜2 項目の短い入力なら Dialog、ボタンのそばで済む小さな入力なら Popover を使います。',
    en: 'Use Dialog for one or two fields, and Popover for a small input next to a button.',
  },
  {
    ja: '取り消せない操作の確認には AlertDialog を使います。',
    en: 'Use AlertDialog to confirm an irreversible action.',
  },
  {
    ja: '開いているあいだ、後ろの画面は操作できません。後ろも操作してもらうなら、ページの中に並べて置きます。',
    en: 'The page behind it cannot be used while it is open. If people need both, lay them out side by side in the page.',
  },
]

const SIDES: { side: Side; use: Text }[] = [
  {
    side: 'right',
    use: {
      ja: '初めの値。詳細や編集のフォーム',
      en: 'The default. Details and edit forms',
    },
  },
  {
    side: 'left',
    use: {
      ja: '狭い画面で出すナビゲーション',
      en: 'Navigation on narrow screens',
    },
  },
  {
    side: 'bottom',
    use: {
      ja: '指で押す画面での、少ない選択肢や短い操作',
      en: 'A few choices or a short action on touch screens',
    },
  },
  {
    side: 'top',
    use: {
      ja: '画面の上から出す検索や知らせ',
      en: 'Search or a notice that comes down from the top',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しは、何を見ているか、何をするかを書きます(「ユーザーを編集」)。',
    en: 'The title says what is shown or done (“Edit user”).',
  },
  {
    ja: 'ボタンは SheetFooter に置き、押すと起きることを動詞で書きます。',
    en: 'Put buttons in SheetFooter and label them with the verb for what they do.',
  },
  {
    ja: 'SheetFooter はボタンを縦に並べます。主な操作を上に置きます。',
    en: 'SheetFooter stacks its buttons. Put the primary action on top.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Dialog と同じ仕組みで動きます。開くと中へフォーカスが移り、Tab は中だけを回ります。',
    en: 'It is built on the same primitive as Dialog. Opening moves focus inside and Tab stays inside.',
  },
  {
    ja: 'Esc、外側を押す、右上の閉じるボタンのどれでも閉じます。閉じると、開いたボタンへフォーカスが戻ります。',
    en: 'Esc, a press outside and the close button in the corner all close it. Focus returns to the button that opened it.',
  },
  {
    ja: 'SheetTitle は必ず入れます。読み上げではこれが名前になります。',
    en: 'Always include SheetTitle. Screen readers use it as the name.',
  },
  {
    ja: '入力の途中で外側を押して閉じると困るときは、Sheet に disablePointerDismissal を付けます。',
    en: 'Add disablePointerDismissal to Sheet when closing on an outside press would lose input.',
  },
]

const CODE = `import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

<Sheet>
  <SheetTrigger render={<Button variant="outline" />}>Edit user</SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Edit user</SheetTitle>
      <SheetDescription>Changes apply when you save.</SheetDescription>
    </SheetHeader>
    <div className="px-6">…</div>
    <SheetFooter>
      <Button>Save</Button>
      <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`

export function SheetGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'シート', en: 'Sheet' }}
      lead={{
        ja: '画面の端から出して、詳細や長めの入力を見せる部品です。',
        en: 'A panel that slides in from an edge for details and longer forms.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '出す向き', en: 'Side' }}
        lead={{
          ja: 'SheetContent の side で選びます。left と right は幅が画面の 4 分の 3 で、広い画面では max-w-sm までです。top と bottom は中身の高さになります。',
          en: 'Set side on SheetContent. Left and right take three quarters of the width, up to max-w-sm on wide screens. Top and bottom are as tall as their content.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: 'side', en: 'side' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {SIDES.map((item) => (
            <tr key={item.side}>
              <td>
                <Sheet>
                  <SheetTrigger render={<Button variant="outline" size="sm" />}>
                    {t({ ja: '開く', en: 'Open' })}
                    <span className="sr-only">{item.side}</span>
                  </SheetTrigger>
                  <SheetContent side={item.side}>
                    <SheetHeader>
                      <SheetTitle>{item.side}</SheetTitle>
                      <SheetDescription>{t(item.use)}</SheetDescription>
                    </SheetHeader>
                  </SheetContent>
                </Sheet>
              </td>
              <td>
                <TokenName>{item.side}</TokenName>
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
              ja: '見出し、中身、下のボタンの 3 つに分けます。中身には px-6 を付けて、見出しと左右をそろえます。',
              en: 'Split it into a header, a body and buttons at the bottom. Give the body px-6 so it lines up with the header.',
            }}
          >
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                {t({ ja: 'ユーザーを編集', en: 'Edit user' })}
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>
                    {t({ ja: 'ユーザーを編集', en: 'Edit user' })}
                  </SheetTitle>
                  <SheetDescription>
                    {t({
                      ja: '保存すると変更が反映されます。',
                      en: 'Changes apply when you save.',
                    })}
                  </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 px-6">
                  <div className="grid gap-2">
                    <Label htmlFor="sheet-guide-name">
                      {t({ ja: '名前', en: 'Name' })}
                    </Label>
                    <Input id="sheet-guide-name" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="sheet-guide-email">
                      {t({ ja: 'メールアドレス', en: 'Email' })}
                    </Label>
                    <Input id="sheet-guide-email" type="email" />
                  </div>
                </div>
                <SheetFooter>
                  <Button>{t({ ja: '保存', en: 'Save' })}</Button>
                  <SheetClose render={<Button variant="outline" />}>
                    {t({ ja: 'キャンセル', en: 'Cancel' })}
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '短い確認にシートを使いません。端まで目を動かすことになります。AlertDialog を使います。',
              en: 'Do not use a sheet for a short confirmation. It sends the eye to the edge. Use AlertDialog.',
            }}
          >
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                {t({ ja: '削除', en: 'Delete' })}
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>
                    {t({ ja: '削除しますか?', en: 'Delete this?' })}
                  </SheetTitle>
                </SheetHeader>
                <SheetFooter>
                  <SheetClose render={<Button variant="destructive" />}>
                    {t({ ja: '削除', en: 'Delete' })}
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '指で押す画面の少ない選択肢は、下から出します。',
              en: 'On touch screens, bring a few choices up from the bottom.',
            }}
          >
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                {t({ ja: '共有', en: 'Share' })}
              </SheetTrigger>
              <SheetContent side="bottom">
                <SheetHeader>
                  <SheetTitle>{t({ ja: '共有', en: 'Share' })}</SheetTitle>
                </SheetHeader>
                <SheetFooter>
                  <SheetClose render={<Button size="lg" />}>
                    {t({ ja: 'リンクをコピー', en: 'Copy link' })}
                  </SheetClose>
                  <SheetClose render={<Button variant="outline" size="lg" />}>
                    {t({ ja: 'メールで送る', en: 'Send by email' })}
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '見出しのないシートは、読み上げで名前が伝わりません。',
              en: 'A sheet without a title has no name for screen readers.',
            }}
          >
            <div className="flex w-56 flex-col gap-2 rounded-xl border bg-popover p-4 text-sm text-popover-foreground shadow-lg">
              <p className="text-muted-foreground">
                {t({
                  ja: '保存すると変更が反映されます。',
                  en: 'Changes apply when you save.',
                })}
              </p>
              <Button size="sm">{t({ ja: '保存', en: 'Save' })}</Button>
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
