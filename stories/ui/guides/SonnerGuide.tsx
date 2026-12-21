import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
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

type Kind = 'success' | 'info' | 'warning' | 'error' | 'loading'

const WHEN: Text[] = [
  {
    ja: '操作の結果を短く知らせるときに使います(「保存しました」)。画面の隅に出て、操作を止めず、4 秒で消えます。',
    en: 'Use a toast to report the result of an action briefly (“Saved”). It appears in a corner, does not interrupt, and disappears after four seconds.',
  },
  {
    ja: '消えると困る内容には使いません。入力の誤りは FieldError に、読んでから進んでほしい内容は Dialog か AlertDialog に出します。',
    en: 'Do not use it for anything that must not be missed. Input errors go in FieldError; things to read before going on go in a Dialog or AlertDialog.',
  },
  {
    ja: '操作の前の確認には使いません。取り消せない操作は AlertDialog で確認し、取り消せる操作はすぐに実行してトーストに「元に戻す」を付けます。',
    en: 'Do not use it to confirm before acting. Confirm irreversible actions with AlertDialog; do reversible ones at once and offer “Undo” in the toast.',
  },
  {
    ja: 'ページを開いただけで出しません。人の操作の結果として出します。',
    en: 'Do not show one on page load. Show it as the result of something the person did.',
  },
]

const KINDS: { kind: Kind; label: Text; use: Text }[] = [
  {
    kind: 'success',
    label: { ja: '保存しました', en: 'Saved' },
    use: {
      ja: '操作がうまくいったとき',
      en: 'The action worked',
    },
  },
  {
    kind: 'info',
    label: { ja: '新しい版があります', en: 'A new version is available' },
    use: {
      ja: '良し悪しのない知らせ',
      en: 'Neutral information',
    },
  },
  {
    kind: 'warning',
    label: {
      ja: '保存しましたが、画像は送れませんでした',
      en: 'Saved, but the image was not uploaded',
    },
    use: {
      ja: '進められたが、気を付けてほしいことがあるとき',
      en: 'It went through, with something to look at',
    },
  },
  {
    kind: 'error',
    label: { ja: '保存できませんでした', en: 'Could not save' },
    use: {
      ja: '操作が失敗したとき。もう一度試せる内容に限ります',
      en: 'The action failed, and trying again is possible',
    },
  },
  {
    kind: 'loading',
    label: { ja: '書き出しています', en: 'Exporting' },
    use: {
      ja: '時間のかかる処理の途中。自動では消えないので、終わったら toast.dismiss で消します。toast.promise を使うと、終わったときに成功か失敗へ切り替わります',
      en: 'A long task in progress. It does not disappear by itself; remove it with toast.dismiss. toast.promise switches it to success or error when the task ends',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '何が起きたかを、過去形の短い 1 文で書きます(「ユーザーを追加しました」)。',
    en: 'Say what happened in one short sentence in the past tense (“User added”).',
  },
  {
    ja: '失敗のときは、何ができなかったかを書きます(「保存できませんでした」)。「エラーが発生しました」だけにしません。',
    en: 'For a failure, say what could not be done (“Could not save”), not just “An error occurred”.',
  },
  {
    ja: '補足は description に 1 文まで入れます。',
    en: 'Put at most one more sentence in description.',
  },
  {
    ja: 'action のラベルは動詞 1 語にします(「元に戻す」「再試行」)。',
    en: 'Label the action with one verb (“Undo”, “Retry”).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'トーストは aria-live="polite" の領域に出るので、読み上げでは今の読み上げが終わってから伝わります。フォーカスは動きません。',
    en: 'Toasts appear in an aria-live="polite" region, so screen readers announce them after the current speech. Focus does not move.',
  },
  {
    ja: '4 秒で消えるので、読み切れる長さにします。長く出したいときは duration をミリ秒で渡します。',
    en: 'They disappear after four seconds, so keep them readable in that time. Pass duration in milliseconds to keep one longer.',
  },
  {
    ja: 'トーストの中のボタンでしかできない操作を作りません。同じ操作を画面のほかの場所からもできるようにします。',
    en: 'Do not make the button in a toast the only way to do something. Offer the same action elsewhere on the screen.',
  },
  {
    ja: '色とアイコンだけで種類を伝えません。字でも成功か失敗かが分かるように書きます。',
    en: 'Do not rely on color and icon alone. The text itself should say whether it worked.',
  },
]

const CODE = `import { toast } from 'sonner'
import { Toaster } from '@/components/ui/sonner'

<Toaster />

toast.success('Saved')

toast.error('Could not save', {
  description: 'Check your connection and try again.',
})

toast('User archived', {
  action: { label: 'Undo', onClick: () => restore() },
})

toast.promise(exportUsers(), {
  loading: 'Exporting',
  success: 'Export finished',
  error: 'Could not export',
})`

function showSample(kind: Kind, message: string) {
  const id = toast[kind](message)
  if (kind === 'loading') {
    setTimeout(() => toast.dismiss(id), 4000)
  }
}

export function SonnerGuide() {
  const t = useT()
  return (
    <>
      <Toaster />
      <DocPage
        title={{ ja: 'トースト', en: 'Toast' }}
        lead={{
          ja: '操作の結果を、画面の隅に短く知らせる部品です。Sonner を使っています。',
          en: 'A brief report of a result in a corner of the screen, built on Sonner.',
        }}
      >
        <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
          <Rules items={WHEN} />
        </DocSection>

        <DocSection
          title={{ ja: '種類', en: 'Types' }}
          lead={{
            ja: 'Toaster はアプリ全体で 1 つ、app/layout.tsx に置いてあります。画面からは toast を呼ぶだけです。同時に見えるのは 3 つまでで、右下に出ます。',
            en: 'One Toaster for the whole app sits in app/layout.tsx. Screens only call toast. Up to three are visible at once, in the bottom right corner.',
          }}
        >
          <DocTable
            head={[
              { ja: '見本', en: 'Sample' },
              { ja: '呼び方', en: 'Call' },
              { ja: '使いどころ', en: 'Use' },
            ]}
          >
            {KINDS.map((item) => (
              <tr key={item.kind}>
                <td>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => showSample(item.kind, t(item.label))}
                  >
                    {t({ ja: '出す', en: 'Show' })}
                    <span className="sr-only">{item.kind}</span>
                  </Button>
                </td>
                <td>
                  <TokenName>{`toast.${item.kind}`}</TokenName>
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
                ja: '何が起きたかを短く伝えます。',
                en: 'Say briefly what happened.',
              }}
              source={{
                label: 'Carbon Design System — Notification usage',
                href: 'https://carbondesignsystem.com/components/notification/usage/',
              }}
            >
              <Button
                variant="outline"
                onClick={() =>
                  toast.success(
                    t({ ja: 'ユーザーを追加しました', en: 'User added' }),
                  )
                }
              >
                {t({ ja: 'ユーザーを追加', en: 'Add user' })}
              </Button>
            </Example>
            <Example
              kind="dont"
              caption={{
                ja: '「エラーが発生しました」だけでは、何が失敗して次に何をすればよいか分かりません。',
                en: '“An error occurred” does not say what failed or what to do next.',
              }}
              source={{
                label: 'Nielsen Norman Group — Error-Message Guidelines',
                href: 'https://www.nngroup.com/articles/error-message-guidelines/',
              }}
            >
              <Button
                variant="outline"
                onClick={() =>
                  toast.error(
                    t({ ja: 'エラーが発生しました', en: 'An error occurred' }),
                  )
                }
              >
                {t({ ja: '保存', en: 'Save' })}
              </Button>
            </Example>
            <Example
              kind="do"
              caption={{
                ja: '取り消せる操作は確認を挟まずに実行し、「元に戻す」を付けます。',
                en: 'Do a reversible action without confirming, and offer “Undo”.',
              }}
              source={{
                label: 'Nielsen Norman Group — Confirmation Dialogs',
                href: 'https://www.nngroup.com/articles/confirmation-dialog/',
              }}
            >
              <Button
                variant="outline"
                onClick={() =>
                  toast(t({ ja: 'アーカイブしました', en: 'Archived' }), {
                    action: {
                      label: t({ ja: '元に戻す', en: 'Undo' }),
                      onClick: () =>
                        toast.success(
                          t({ ja: '元に戻しました', en: 'Restored' }),
                        ),
                    },
                  })
                }
              >
                {t({ ja: 'アーカイブ', en: 'Archive' })}
              </Button>
            </Example>
            <Example
              kind="dont"
              caption={{
                ja: 'トーストの文は 2 行までにします。トーストは数秒で消えます。',
                en: 'Keep toast text to two lines. A toast disappears after a few seconds.',
              }}
              source={{
                label: 'Carbon Design System — Notification usage',
                href: 'https://carbondesignsystem.com/components/notification/usage/',
              }}
            >
              <Button
                variant="outline"
                onClick={() =>
                  toast.warning(
                    t({
                      ja: 'お支払いの確認が取れていません',
                      en: 'We could not confirm your payment',
                    }),
                    {
                      description: t({
                        ja: '7 日以内にカードの情報を更新しないと、アカウントが止まります。設定の「お支払い」から更新してください。',
                        en: 'Your account will be suspended unless you update your card within seven days. Update it under Billing in settings.',
                      }),
                    },
                  )
                }
              >
                {t({ ja: '知らせを出す', en: 'Show notice' })}
              </Button>
            </Example>
            <Example
              kind="do"
              caption={{
                ja: '時間のかかる処理は toast.promise で、途中と結果を 1 つのトーストで伝えます。',
                en: 'For a long task, toast.promise reports progress and the result in one toast.',
              }}
              source={{
                label: 'shadcn/ui — Sonner',
                href: 'https://ui.shadcn.com/docs/components/sonner',
              }}
            >
              <Button
                variant="outline"
                onClick={() =>
                  toast.promise(
                    new Promise((resolve) => setTimeout(resolve, 2000)),
                    {
                      loading: t({ ja: '書き出しています', en: 'Exporting' }),
                      success: t({
                        ja: '書き出しました',
                        en: 'Export finished',
                      }),
                      error: t({
                        ja: '書き出せませんでした',
                        en: 'Could not export',
                      }),
                    },
                  )
                }
              >
                {t({ ja: '書き出す', en: 'Export' })}
              </Button>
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
    </>
  )
}
