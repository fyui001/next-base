import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
    ja: '今の画面を離れずに、短い入力や確認を済ませてもらうときに使います。開いているあいだ、後ろの画面は操作できません。',
    en: 'Use a dialog for a short input or check that should finish without leaving the screen. The page behind it cannot be used while it is open.',
  },
  {
    ja: '入力が長い、項目が多い、後ろの画面を見ながら作業したい、のどれかに当てはまるなら Sheet かページにします。',
    en: 'Use a Sheet or a page when the form is long, has many fields, or people need to see the page behind it.',
  },
  {
    ja: '消す操作など、取り消せない操作の確認には AlertDialog を使います。',
    en: 'Use AlertDialog to confirm an irreversible action such as deleting.',
  },
  {
    ja: '結果を知らせるだけなら Sonner(トースト)を使います。読むためだけにダイアログを開かせません。',
    en: 'Use Sonner (a toast) when you only report a result. Do not open a dialog just to be read.',
  },
]

const CHOICES: { name: string; use: Text; close: Text }[] = [
  {
    name: 'Dialog',
    use: {
      ja: '短い入力や確認。後ろの画面は操作できません',
      en: 'A short input or check. The page behind is blocked',
    },
    close: {
      ja: 'Esc、外側を押す、閉じるボタン',
      en: 'Esc, a press outside, the close button',
    },
  },
  {
    name: 'AlertDialog',
    use: {
      ja: '取り消せない操作の確認。必ずどちらかを選んでもらいます',
      en: 'Confirming an irreversible action. People must choose',
    },
    close: {
      ja: 'Esc、中のボタン。外側を押しても閉じません',
      en: 'Esc or its buttons. A press outside does not close it',
    },
  },
  {
    name: 'Sheet',
    use: {
      ja: '画面の端から出る、長めの入力や詳細',
      en: 'Longer forms and details that slide in from an edge',
    },
    close: {
      ja: 'Esc、外側を押す、閉じるボタン',
      en: 'Esc, a press outside, the close button',
    },
  },
  {
    name: 'Popover',
    use: {
      ja: 'ボタンのそばに出す、小さな入力や補足。後ろの画面も操作できます',
      en: 'A small input or note next to a button. The page stays usable',
    },
    close: {
      ja: 'Esc、外側を押す',
      en: 'Esc, a press outside',
    },
  },
  {
    name: 'Tooltip',
    use: {
      ja: 'マウスを載せたときに出る、短い名前や補足',
      en: 'A short name or hint shown on hover and focus',
    },
    close: {
      ja: 'マウスを外す、フォーカスを外す、Esc',
      en: 'Moving the pointer or focus away, Esc',
    },
  },
  {
    name: 'Sonner',
    use: {
      ja: '操作の結果の知らせ。操作を止めません',
      en: 'Reporting the result of an action without interrupting',
    },
    close: {
      ja: '4 秒で自動的に消えます',
      en: 'Disappears by itself after four seconds',
    },
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'DialogTrigger',
    use: {
      ja: '開くボタン。render に Button を渡します',
      en: 'The button that opens it. Pass a Button to render',
    },
  },
  {
    name: 'DialogContent',
    use: {
      ja: '中身。右上に閉じるボタンが付きます。showCloseButton={false} で外せます。読み上げの名前は closeLabel で渡します(初めの値は Close)',
      en: 'The body, with a close button in the top right corner. showCloseButton={false} removes it. closeLabel sets its spoken name (Close by default)',
    },
  },
  {
    name: 'DialogHeader',
    use: {
      ja: 'DialogTitle と DialogDescription を入れます',
      en: 'Holds DialogTitle and DialogDescription',
    },
  },
  {
    name: 'DialogFooter',
    use: {
      ja: 'ボタンを右に寄せて並べます。狭い画面では縦に積み、順番が逆になります。showCloseButton を付けると outline の閉じるボタンが足されます',
      en: 'Lines the buttons up on the right. On narrow screens they stack in reverse order. showCloseButton adds an outline close button',
    },
  },
  {
    name: 'DialogClose',
    use: {
      ja: '押すと閉じるボタン。render に Button を渡します',
      en: 'A button that closes the dialog. Pass a Button to render',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しは、何をするダイアログかを短く書きます(「ユーザーを招待」)。',
    en: 'The title says what the dialog does, briefly (“Invite a user”).',
  },
  {
    ja: '本文は 1〜2 文にします。見出しを言い換えるだけなら書きません。',
    en: 'Keep the description to one or two sentences. Leave it out if it only repeats the title.',
  },
  {
    ja: 'ボタンは、押すと起きることを動詞で書きます(「招待を送る」)。「OK」は使いません。',
    en: 'Label buttons with the verb for what they do (“Send invite”), not “OK”.',
  },
  {
    ja: '主な操作を右に、「キャンセル」を左に置きます。狭い画面では縦に積み、主な操作を上にします(Button の「置き場所」を参照)。',
    en: 'Put the primary action on the right and “Cancel” on its left. On narrow screens they stack with the primary action on top (see Placement in Button).',
  },
]

const A11Y: Text[] = [
  {
    ja: '開くと、中の最初に選べる要素へフォーカスが移ります。開いているあいだ、Tab は中だけを回ります。',
    en: 'Opening moves focus to the first focusable element inside. While open, Tab stays inside the dialog.',
  },
  {
    ja: 'Esc、外側を押す、閉じるボタンのどれでも閉じます。閉じると、開いたボタンへフォーカスが戻ります。',
    en: 'Esc, a press outside and the close button all close it. Focus returns to the button that opened it.',
  },
  {
    ja: 'DialogTitle は必ず入れます。読み上げではこれがダイアログの名前になり、DialogDescription が説明になります。',
    en: 'Always include DialogTitle. Screen readers use it as the name of the dialog and DialogDescription as its description.',
  },
  {
    ja: '入力の途中で外側を押して閉じると困るときは、Dialog に disablePointerDismissal を付けます。',
    en: 'Add disablePointerDismissal to Dialog when closing on an outside press would lose input.',
  },
]

const CODE = `import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>
    Invite a user
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Invite a user</DialogTitle>
      <DialogDescription>
        We send an invitation to this address.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
      <Button>Send invite</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`

export function DialogGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ダイアログ', en: 'Dialog' }}
      lead={{
        ja: '画面の上に重ねて出し、短い入力や確認を済ませてもらう部品です。',
        en: 'A layer over the page for a short input or check.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '重ねて出す部品の選び方', en: 'Choosing an overlay' }}
        lead={{
          ja: '操作を止めてよいか、どれだけの中身を見せるかで選びます。',
          en: 'Choose by whether it may interrupt, and by how much it shows.',
        }}
      >
        <DocTable
          head={[
            { ja: '部品', en: 'Component' },
            { ja: '閉じ方', en: 'Closes with' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {CHOICES.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
              </td>
              <td>{t(item.close)}</td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {PARTS.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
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
              ja: '1 つのことだけを聞き、主な操作は 1 つにします。',
              en: 'Ask for one thing, with one primary action.',
            }}
          >
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                {t({ ja: 'ユーザーを招待', en: 'Invite a user' })}
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {t({ ja: 'ユーザーを招待', en: 'Invite a user' })}
                  </DialogTitle>
                  <DialogDescription>
                    {t({
                      ja: 'このアドレスに招待のメールを送ります。',
                      en: 'We send an invitation to this address.',
                    })}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-2">
                  <Label htmlFor="dialog-guide-email">
                    {t({ ja: 'メールアドレス', en: 'Email' })}
                  </Label>
                  <Input id="dialog-guide-email" type="email" />
                </div>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    {t({ ja: 'キャンセル', en: 'Cancel' })}
                  </DialogClose>
                  <Button>{t({ ja: '招待を送る', en: 'Send invite' })}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '結果を知らせるだけのダイアログは、閉じる手間を増やします。トーストを使います。',
              en: 'A dialog that only reports a result adds a step to close. Use a toast.',
            }}
          >
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                {t({ ja: '保存', en: 'Save' })}
              </DialogTrigger>
              <DialogContent showCloseButton={false}>
                <DialogHeader>
                  <DialogTitle>
                    {t({ ja: '保存しました', en: 'Saved' })}
                  </DialogTitle>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button />}>OK</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '閉じるだけでよいときは、DialogFooter の showCloseButton を使います。',
              en: 'When closing is the only action, use showCloseButton on DialogFooter.',
            }}
          >
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                {t({ ja: 'ショートカットを見る', en: 'View shortcuts' })}
              </DialogTrigger>
              <DialogContent showCloseButton={false}>
                <DialogHeader>
                  <DialogTitle>
                    {t({ ja: 'ショートカット', en: 'Shortcuts' })}
                  </DialogTitle>
                  <DialogDescription>
                    {t({
                      ja: '検索は /、保存は Ctrl と S です。',
                      en: 'Press / to search and Ctrl and S to save.',
                    })}
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter showCloseButton />
              </DialogContent>
            </Dialog>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'ダイアログの中からもう 1 つダイアログを開きません。手順が続くなら Sheet かページにします。',
              en: 'Do not open a dialog from a dialog. Use a Sheet or a page for a longer flow.',
            }}
          >
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                {t({ ja: '設定を開く', en: 'Open settings' })}
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t({ ja: '設定', en: 'Settings' })}</DialogTitle>
                </DialogHeader>
                <Dialog>
                  <DialogTrigger render={<Button variant="outline" />}>
                    {t({ ja: '詳しい設定', en: 'Advanced settings' })}
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>
                        {t({ ja: '詳しい設定', en: 'Advanced settings' })}
                      </DialogTitle>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </DialogContent>
            </Dialog>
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
