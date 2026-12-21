import { XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Code,
  DocPage,
  DocSection,
  Example,
  Examples,
  SourcedRules,
  useT,
  type SourcedRule,
  type Text,
} from '../docs/DocKit'

const SMARTHR_DELETE = {
  label: 'SmartHR Design System — 削除ダイアログ',
  href: 'https://smarthr.design/products/design-patterns/delete-dialog/',
}
const NNG_CONFIRM = {
  label: 'Nielsen Norman Group — Confirmation dialogs',
  href: 'https://www.nngroup.com/articles/confirmation-dialog/',
}
const CARBON_MODAL = {
  label: 'Carbon Design System — Modal usage',
  href: 'https://carbondesignsystem.com/components/modal/usage/',
}
const DIGITAL_MODAL = {
  label: 'デジタル庁デザインシステム — モーダルダイアログ',
  href: 'https://design.digital.go.jp/dads/components/modal-dialog/',
}
const CARBON_NOTIFICATION = {
  label: 'Carbon Design System — Notification usage',
  href: 'https://carbondesignsystem.com/components/notification/usage/',
}

const REVERSIBLE: SourcedRule[] = [
  {
    text: {
      ja: 'あとから元に戻せる操作(止める、外すなど)は、前もって確かめません。',
      en: 'Do not ask for confirmation before an action that can be reversed later, such as suspending.',
    },
    source: SMARTHR_DELETE,
  },
  {
    text: {
      ja: '代わりに、終わったことを知らせるトーストに「Undo」を置きます。',
      en: 'Instead, put “Undo” in the toast that says the action is done.',
    },
    source: NNG_CONFIRM,
  },
  {
    text: {
      ja: '操作を含むトーストは、押されるか閉じられるまで消しません(duration: Infinity と closeButton)。',
      en: 'A toast with an action stays until it is used or closed (duration: Infinity and closeButton).',
    },
    source: CARBON_NOTIFICATION,
  },
  {
    text: {
      ja: '終わったことを知らせるのに、モーダルダイアログを使いません。',
      en: 'Do not use a modal dialog to say that something is done.',
    },
    source: DIGITAL_MODAL,
  },
]

const IRREVERSIBLE: SourcedRule[] = [
  {
    text: {
      ja: '元に戻せない操作(消すなど)の前には、確かめのダイアログ(AlertDialog)を出します。',
      en: 'Before an action that cannot be undone, such as deleting, show a confirmation dialog (AlertDialog).',
    },
    source: NNG_CONFIRM,
  },
  {
    text: {
      ja: 'ダイアログの見出しと実行のボタンには、操作の名前を書きます(「Delete user」)。',
      en: 'Name the action in the dialog’s title and on its button (“Delete user”).',
    },
    source: CARBON_MODAL,
  },
  {
    text: {
      ja: '本文に、元に戻せないことを書きます。',
      en: 'Say in the text that it cannot be undone.',
    },
    source: SMARTHR_DELETE,
  },
  {
    text: {
      ja: 'キャンセルを左、実行を右に置きます。AlertDialogFooter はこの順に並べます。',
      en: 'Put Cancel on the left and the action on the right. AlertDialogFooter lays them out in this order.',
    },
    source: SMARTHR_DELETE,
  },
]

function DialogSketch({
  title,
  body,
  children,
}: {
  title: Text
  body: Text
  children: React.ReactNode
}) {
  const t = useT()
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-3xl border bg-popover p-6 text-popover-foreground shadow-lg">
      <div className="flex flex-col gap-2">
        <p className="font-heading text-lg font-medium">{t(title)}</p>
        <p className="text-sm text-muted-foreground">{t(body)}</p>
      </div>
      <div className="flex justify-end gap-2">{children}</div>
    </div>
  )
}

function ToastSketch({ message }: { message: Text }) {
  const t = useT()
  return (
    <div className="flex w-full max-w-sm items-center gap-3 rounded-2xl border bg-popover px-4 py-3 text-sm text-popover-foreground shadow-lg">
      <span className="flex-1">{t(message)}</span>
      <Button size="sm">{t({ ja: '元に戻す', en: 'Undo' })}</Button>
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label={t({ ja: '閉じる', en: 'Close' })}
      >
        <XIcon />
      </Button>
    </div>
  )
}

const DELETE_TITLE: Text = { ja: 'ユーザーの削除', en: 'Delete user' }
const DELETE_BODY: Text = {
  ja: 'Avery Adams を削除します。この操作は元に戻せません。',
  en: 'Avery Adams will be deleted. This cannot be undone.',
}

const CODE = `toast.success(\`\${user.name} was suspended\`, {
  duration: Infinity,
  closeButton: true,
  action: { label: 'Undo', onClick: () => changeStatus(previous) },
})

<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" />}>
    Delete user
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete user</AlertDialogTitle>
      <AlertDialogDescription>
        {user.name} will be deleted. This cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive" onClick={remove}>
        Delete user
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`

export function ActionsGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '操作', en: 'Actions' }}
      lead={{
        ja: '止める・消すのような、データを変える操作の進め方です。元に戻せるかどうかで分けます。見本は /users/[id] です。',
        en: 'How actions that change data, such as suspending or deleting, should work. They split on whether the action can be reversed. /users/[id] is the working example.',
      }}
    >
      <DocSection title={{ ja: '元に戻せる操作', en: 'Reversible actions' }}>
        <SourcedRules items={REVERSIBLE} />
      </DocSection>

      <DocSection
        title={{ ja: '元に戻せない操作', en: 'Actions that cannot be undone' }}
      >
        <SourcedRules items={IRREVERSIBLE} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={SMARTHR_DELETE}
            caption={{
              ja: '見出しとボタンに操作の名前を書き、元に戻せないことを書きます。キャンセルは左です。',
              en: 'Name the action in the title and on the button, and say it cannot be undone. Cancel is on the left.',
            }}
          >
            <DialogSketch title={DELETE_TITLE} body={DELETE_BODY}>
              <Button variant="outline">
                {t({ ja: 'キャンセル', en: 'Cancel' })}
              </Button>
              <Button variant="destructive">{t(DELETE_TITLE)}</Button>
            </DialogSketch>
          </Example>
          <Example
            kind="dont"
            source={CARBON_MODAL}
            caption={{
              ja: '「よろしいですか」と「OK」では、何が起きるのかが分かりません。',
              en: '“Are you sure?” and “OK” do not say what will happen.',
            }}
          >
            <DialogSketch
              title={{ ja: 'よろしいですか?', en: 'Are you sure?' }}
              body={{
                ja: 'この操作を続けますか?',
                en: 'Do you want to continue?',
              }}
            >
              <Button variant="outline">
                {t({ ja: 'キャンセル', en: 'Cancel' })}
              </Button>
              <Button>OK</Button>
            </DialogSketch>
          </Example>
          <Example
            kind="do"
            source={NNG_CONFIRM}
            caption={{
              ja: '元に戻せる操作は、すぐに行い、トーストで取り消せるようにします。',
              en: 'Do a reversible action at once and let people undo it from the toast.',
            }}
          >
            <ToastSketch
              message={{
                ja: 'Avery Adams を停止しました',
                en: 'Avery Adams was suspended',
              }}
            />
          </Example>
          <Example
            kind="dont"
            source={DIGITAL_MODAL}
            caption={{
              ja: '終わったことを、閉じるまで先へ進めないダイアログで知らせません。',
              en: 'Do not report that something is done in a dialog that blocks the screen until closed.',
            }}
          >
            <DialogSketch
              title={{ ja: '完了しました', en: 'Done' }}
              body={{
                ja: 'Avery Adams を停止しました。',
                en: 'Avery Adams was suspended.',
              }}
            >
              <Button>OK</Button>
            </DialogSketch>
          </Example>
        </Examples>
      </DocSection>

      <DocSection title={{ ja: 'コード', en: 'Code' }}>
        <Code>{CODE}</Code>
      </DocSection>
    </DocPage>
  )
}
