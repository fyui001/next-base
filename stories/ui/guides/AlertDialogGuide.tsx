import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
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
    ja: '消す、送る、権限を外すなど、取り消せない操作の前に確認するときに使います。',
    en: 'Use an alert dialog to confirm an action that cannot be undone: deleting, sending, removing access.',
  },
  {
    ja: '取り消せる操作には使いません。すぐに実行し、Sonner(トースト)に「元に戻す」を付けます。',
    en: 'Do not use it for actions that can be undone. Do them at once and offer “Undo” in a Sonner toast.',
  },
  {
    ja: '入力してもらうときは Dialog を使います。AlertDialog は、進めるかやめるかを選ぶだけのものです。',
    en: 'Use Dialog when people need to enter something. An alert dialog only asks whether to go on or stop.',
  },
  {
    ja: '外側を押しても閉じません。必ずどちらかのボタンを選んでもらう部品です。',
    en: 'A press outside does not close it. People have to choose one of the buttons.',
  },
]

const SIZES: { size: 'default' | 'sm'; use: Text }[] = [
  {
    size: 'default',
    use: {
      ja: 'ふつうの確認。広い画面では字を左に寄せ、ボタンを右に並べます',
      en: 'The usual confirmation. On wide screens the text is left-aligned and the buttons sit on the right',
    },
  },
  {
    size: 'sm',
    use: {
      ja: '短い問いだけの確認。幅が狭く、字は中央、ボタンは 2 つを横に等分して並べます',
      en: 'A short question only. Narrow, centered text, two buttons side by side at equal width',
    },
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'AlertDialogContent',
    use: {
      ja: '中身。size で大きさを選びます。右上の閉じるボタンはありません',
      en: 'The body. size picks its width. There is no close button in the corner',
    },
  },
  {
    name: 'AlertDialogMedia',
    use: {
      ja: 'AlertDialogHeader の先頭に置く、丸い枠のアイコン',
      en: 'An icon in a round frame, placed first in AlertDialogHeader',
    },
  },
  {
    name: 'AlertDialogCancel',
    use: {
      ja: 'やめるボタン。押すと閉じます。初めから outline です',
      en: 'The button to stop. Pressing it closes the dialog. Outline by default',
    },
  },
  {
    name: 'AlertDialogAction',
    use: {
      ja: '進めるボタン。押すと閉じます。することは onClick に書きます',
      en: 'The button to go on. Pressing it closes the dialog. Put the work in onClick',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しは、何をするのかを問いの形で書きます(「このユーザーを削除しますか?」)。「よろしいですか?」だけにしません。',
    en: 'Write the title as a question that names the action (“Delete this user?”), not just “Are you sure?”.',
  },
  {
    ja: '本文には、何が失われるかと、取り消せないことを書きます。',
    en: 'In the description, say what will be lost and that it cannot be undone.',
  },
  {
    ja: 'ボタンは見出しの動詞に合わせます。「削除」と「キャンセル」にし、「はい」「いいえ」は使いません。',
    en: 'Match the buttons to the verb in the title: “Delete” and “Cancel”, not “Yes” and “No”.',
  },
  {
    ja: '消す操作のボタンは variant="destructive" にします。',
    en: 'Use variant="destructive" on the button for a deleting action.',
  },
]

const A11Y: Text[] = [
  {
    ja: '読み上げには alertdialog として伝わります。AlertDialogTitle が名前、AlertDialogDescription が説明になるので、両方を入れます。',
    en: 'It is announced as an alertdialog. AlertDialogTitle is its name and AlertDialogDescription its description, so include both.',
  },
  {
    ja: '開いているあいだ、Tab は中だけを回り、後ろの画面は操作できません。',
    en: 'While open, Tab stays inside and the page behind cannot be used.',
  },
  {
    ja: 'Esc で閉じます。やめるのと同じ結果になるようにします。',
    en: 'Esc closes it. Make that the same as choosing to stop.',
  },
  {
    ja: '開くと、中の最初のボタンへフォーカスが移ります。「キャンセル」を先に置くと、Enter を押しても消えません。',
    en: 'Opening moves focus to the first button inside. With “Cancel” first, pressing Enter does not delete anything.',
  },
]

const CODE = `import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

const [open, setOpen] = useState(false)

<AlertDialog open={open} onOpenChange={setOpen}>
  <AlertDialogTrigger render={<Button variant="destructive" />}>
    Delete user
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this user?</AlertDialogTitle>
      <AlertDialogDescription>
        Their account and files are removed. This cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction
        variant="destructive"
        onClick={() => {
          deleteUser()
          setOpen(false)
        }}
      >
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`

function DeleteUserExample() {
  const t = useT()
  const [open, setOpen] = useState(false)
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        {t({ ja: 'ユーザーを削除', en: 'Delete user' })}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t({ ja: 'このユーザーを削除しますか?', en: 'Delete this user?' })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t({
              ja: 'アカウントとファイルが消えます。取り消せません。',
              en: 'Their account and files are removed. This cannot be undone.',
            })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            {t({ ja: 'キャンセル', en: 'Cancel' })}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => setOpen(false)}
          >
            {t({ ja: '削除', en: 'Delete' })}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function VagueExample() {
  const t = useT()
  const [open, setOpen] = useState(false)
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        {t({ ja: 'ユーザーを削除', en: 'Delete user' })}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t({ ja: 'よろしいですか?', en: 'Are you sure?' })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t({
              ja: 'この操作を実行します。',
              en: 'This action will be performed.',
            })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t({ ja: 'いいえ', en: 'No' })}</AlertDialogCancel>
          <AlertDialogAction onClick={() => setOpen(false)}>
            {t({ ja: 'はい', en: 'Yes' })}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function SmallExample() {
  const t = useT()
  const [open, setOpen] = useState(false)
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        {t({ ja: '下書きを捨てる', en: 'Discard draft' })}
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Trash2 />
          </AlertDialogMedia>
          <AlertDialogTitle>
            {t({ ja: '下書きを捨てますか?', en: 'Discard this draft?' })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t({
              ja: '書いた内容は残りません。',
              en: 'What you wrote will not be kept.',
            })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            {t({ ja: '編集に戻る', en: 'Keep editing' })}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => setOpen(false)}
          >
            {t({ ja: '捨てる', en: 'Discard' })}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function ReversibleExample() {
  const t = useT()
  const [open, setOpen] = useState(false)
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        {t({ ja: 'アーカイブ', en: 'Archive' })}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t({ ja: 'アーカイブしますか?', en: 'Archive this item?' })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t({
              ja: 'あとでアーカイブから戻せます。',
              en: 'You can restore it from the archive later.',
            })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            {t({ ja: 'キャンセル', en: 'Cancel' })}
          </AlertDialogCancel>
          <AlertDialogAction onClick={() => setOpen(false)}>
            {t({ ja: 'アーカイブ', en: 'Archive' })}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export function AlertDialogGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '確認ダイアログ', en: 'Alert dialog' }}
      lead={{
        ja: '取り消せない操作の前に、進めるかやめるかを選んでもらう部品です。',
        en: 'A dialog that asks whether to go on or stop before an irreversible action.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '大きさ', en: 'Size' }}>
        <DocTable
          head={[
            { ja: 'size', en: 'size' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {SIZES.map((item) => (
            <tr key={item.size}>
              <td>
                <TokenName>{item.size}</TokenName>
              </td>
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
            source={{
              label:
                'Nielsen Norman Group — Confirmation Dialogs Can Prevent User Errors',
              href: 'https://www.nngroup.com/articles/confirmation-dialog/',
            }}
            caption={{
              ja: '見出しで何をするかを問い、本文で何が失われるかを伝えます。',
              en: 'The title names the action; the description says what is lost.',
            }}
          >
            <DeleteUserExample />
          </Example>
          <Example
            kind="dont"
            source={{
              label:
                'Nielsen Norman Group — Confirmation Dialogs Can Prevent User Errors',
              href: 'https://www.nngroup.com/articles/confirmation-dialog/',
            }}
            caption={{
              ja: '「よろしいですか?」「はい」では、何が起きるか分かりません。',
              en: '“Are you sure?” and “Yes” do not say what will happen.',
            }}
          >
            <VagueExample />
          </Example>
          <Example
            kind="do"
            source={{
              label: 'shadcn/ui — Alert Dialog',
              href: 'https://ui.shadcn.com/docs/components/alert-dialog',
            }}
            caption={{
              ja: 'アイコンは AlertDialogMedia に入れます。小さくするときは size="sm" を使います。',
              en: 'Put the icon in AlertDialogMedia, and use size="sm" for a smaller dialog.',
            }}
          >
            <SmallExample />
          </Example>
          <Example
            kind="dont"
            source={{
              label:
                'Nielsen Norman Group — Confirmation Dialogs Can Prevent User Errors',
              href: 'https://www.nngroup.com/articles/confirmation-dialog/',
            }}
            caption={{
              ja: 'いつもの、元に戻せる操作では確認を挟みません。代わりに取り消せるようにします。',
              en: 'Do not confirm a routine action that can be undone. Offer undo instead.',
            }}
          >
            <ReversibleExample />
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
