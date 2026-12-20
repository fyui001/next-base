import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '@/components/ui/progress'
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
    ja: 'どこまで進んだかが分かる処理に使います。アップロード、取り込み、手順の何番目か、などです。',
    en: 'Use it for work whose share done is known: an upload, an import, or which step of a setup someone is on.',
  },
  {
    ja: '終わるまでの時間が分からないときは Spinner を使います。この Progress は value={null} にしても線が動かず、空のまま見えます。',
    en: 'When the remaining time is unknown, use Spinner. This Progress shows an empty track with value={null}; nothing moves.',
  },
  {
    ja: '容量の使用量のように、処理ではなく量を示すものにも使えます。そのときも名前を付けます(「使用中の容量」)。',
    en: 'It can also show an amount rather than a task, such as storage used. Name it then too: “Storage used”.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Progress',
    use: {
      ja: '全体。value(0〜max)、max(既定 100)、format、locale、getAriaValueText を受けます。線は中で自動で描かれます',
      en: 'The whole control. Takes value (0 to max), max (default 100), format, locale and getAriaValueText. It draws the track itself',
    },
  },
  {
    name: 'ProgressLabel',
    use: {
      ja: '見えるラベル。progressbar の読み上げ名になります',
      en: 'The visible label. It becomes the spoken name of the progressbar',
    },
  },
  {
    name: 'ProgressValue',
    use: {
      ja: 'いまの値。既定は % で、子に関数を渡すと好きな形にできます',
      en: 'The current value. A percentage by default; pass a function as the child to print it another way',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'data-progressing',
    look: {
      ja: '0 より大きく max より小さいあいだ',
      en: 'While the value is between 0 and max',
    },
  },
  {
    name: 'data-complete',
    look: {
      ja: 'max に届いたとき。見た目は同じなので、終わったことは文字でも伝えます',
      en: 'When the value reaches max. The look does not change, so say it is done in words too',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルには、何が進んでいるのかを書きます(「report.pdf をアップロード中」)。',
    en: 'The label says what is in progress: “Uploading report.pdf”.',
  },
  {
    ja: '手順の数のように % が合わないときは、ProgressValue に関数を渡して「3 / 5」と出し、getAriaValueText で「5 つのうち 3 つ目」と読ませます。',
    en: 'When a percentage does not fit, as with steps, pass a function to ProgressValue to print “3 / 5”, and use getAriaValueText to speak “Step 3 of 5”.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Progress は role="progressbar" と aria-valuenow・aria-valuemin・aria-valuemax を持ちます。',
    en: 'Progress has role="progressbar" with aria-valuenow, aria-valuemin and aria-valuemax.',
  },
  {
    ja: '必ず名前を付けます。ProgressLabel を置くか、見えるラベルが無いときは aria-label を渡します。',
    en: 'Always name it: place a ProgressLabel, or pass aria-label when there is no visible label.',
  },
  {
    ja: '値が変わっても読み上げは自動では起きません。終わったことを知らせたいときは、role="status" の要素に文字で書きます。',
    en: 'Changes in value are not announced by themselves. To tell people it finished, write it in an element with role="status".',
  },
  {
    ja: '線の伸びは motion-safe: の中にあります。「視差効果を減らす」を選んでいる人には、伸びる動きなしで新しい長さが出ます。',
    en: 'The growth of the bar is behind motion-safe:. People who ask for reduced motion see the new length without the movement.',
  },
]

const CODE = `import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '@/components/ui/progress'

<Progress value={40}>
  <ProgressLabel>Uploading report.pdf</ProgressLabel>
  <ProgressValue />
</Progress>

<Progress
  value={3}
  max={5}
  getAriaValueText={(_, value) => \`Step \${value} of 5\`}
>
  <ProgressLabel>Setup</ProgressLabel>
  <ProgressValue>{(_, value) => \`\${value} / 5\`}</ProgressValue>
</Progress>`

export function ProgressGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'プログレスバー', en: 'Progress' }}
      lead={{
        ja: '処理がどこまで進んだかを、線の長さと数字で見せる部品です。動きは Base UI が持っています。',
        en: 'Shows how far a task has gone with the length of a bar and a number. Base UI supplies the behavior.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '部品', en: 'Parts' }}
        lead={{
          ja: 'Progress の中に、ラベルと値を置きます。線は Progress が描きます。',
          en: 'Put the label and the value inside Progress. Progress draws the track.',
        }}
      >
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {PARTS.map((part) => (
            <tr key={part.name}>
              <td>
                <TokenName>{part.name}</TokenName>
              </td>
              <td>{t(part.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="grid gap-8 sm:grid-cols-2">
          <Progress value={40}>
            <ProgressLabel>{t({ ja: '割合', en: 'Percentage' })}</ProgressLabel>
            <ProgressValue />
          </Progress>
          <Progress
            value={3}
            max={5}
            getAriaValueText={(_, value) =>
              t({
                ja: `5 つのうち ${value} つ目`,
                en: `Step ${value} of 5`,
              })
            }
          >
            <ProgressLabel>{t({ ja: '手順', en: 'Steps' })}</ProgressLabel>
            <ProgressValue>{(_, value) => `${value} / 5`}</ProgressValue>
          </Progress>
          <Progress
            value={70}
            aria-label={t({ ja: '使用中の容量', en: 'Storage used' })}
          />
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="grid gap-8 sm:grid-cols-3">
          <Progress value={0}>
            <ProgressLabel>
              {t({ ja: '開始前', en: 'Not started' })}
            </ProgressLabel>
            <ProgressValue />
          </Progress>
          <Progress value={55}>
            <ProgressLabel>
              {t({ ja: '進行中', en: 'In progress' })}
            </ProgressLabel>
            <ProgressValue />
          </Progress>
          <Progress value={100}>
            <ProgressLabel>{t({ ja: '完了', en: 'Complete' })}</ProgressLabel>
            <ProgressValue />
          </Progress>
        </div>
        <DocTable
          head={[
            { ja: '属性', en: 'Attribute' },
            { ja: '付くとき', en: 'When' },
          ]}
        >
          {STATES.map((state) => (
            <tr key={state.name}>
              <td>
                <TokenName>{state.name}</TokenName>
              </td>
              <td>{t(state.look)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '何が進んでいるかと、どこまで進んだかを一緒に出します。',
              en: 'Show what is in progress together with how far it has gone.',
            }}
          >
            <Progress value={62} className="w-64">
              <ProgressLabel>
                {t({
                  ja: '顧客を取り込み中',
                  en: 'Importing customers',
                })}
              </ProgressLabel>
              <ProgressValue />
            </Progress>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '名前も数字も無い線だけでは、何の進み具合なのか分かりません。',
              en: 'A bare bar with no name or number tells nobody what is progressing.',
            }}
          >
            <Progress
              value={62}
              aria-label={t({
                ja: '名前の無い進み具合',
                en: 'Unnamed progress',
              })}
              className="w-64"
            />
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
