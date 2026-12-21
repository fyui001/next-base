import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'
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
    ja: '会話の途中で、答えを決めるのに要ることを 1 問ずつ聞くときに使います。',
    en: 'Use it in a conversation to ask, one question at a time, what is needed to give an answer.',
  },
  {
    ja: '問いが 1 つで選択肢が少ないなら、Bubble を button にした候補で足ります。',
    en: 'For a single question with few choices, suggestion bubbles rendered as buttons are enough.',
  },
  {
    ja: '入力欄が多い申し込みには、Field を並べたふつうのフォームを使います。',
    en: 'For sign-ups with many fields, use an ordinary form built from Field.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Questionnaire',
    use: {
      ja: '全体(<form>)。shortcuts に letters か numbers を渡すと、選択肢を A、B… か 1、2… のキーで選べます',
      en: 'The whole (<form>). shortcuts set to letters or numbers lets the keys A, B… or 1, 2… pick a choice',
    },
  },
  {
    name: 'QuestionnaireProgress',
    use: {
      ja: '何問目か。labels で名前と文を替えます(既定は Questionnaire progress と Question 1 of 3)',
      en: 'Which question this is. labels replaces its name and text (Questionnaire progress and Question 1 of 3 by default)',
    },
  },
  {
    name: 'QuestionnaireItem',
    use: {
      ja: '1 問(<fieldset>)。name、required、multiple を受けます。一度に 1 問だけ出ます',
      en: 'One question (<fieldset>). Takes name, required and multiple. One question shows at a time',
    },
  },
  {
    name: 'QuestionnaireTitle / QuestionnaireDescription',
    use: { ja: '問いと補足', en: 'The question and its note' },
  },
  {
    name: 'QuestionnaireChoices / QuestionnaireChoice',
    use: {
      ja: '選択肢。multiple の問いではチェックボックス、それ以外はラジオボタンになります',
      en: 'The choices. Checkboxes in a multiple question, radio buttons otherwise',
    },
  },
  {
    name: 'QuestionnaireInput',
    use: {
      ja: '文字で答える欄。いまの @shadcn/react では、この答えはフォームの送信データ(FormData)に入りません。値は onChange で受けます',
      en: 'A field for a typed answer. With the current @shadcn/react, this answer is not in the form’s submitted data (FormData); read it with onChange',
    },
  },
  {
    name: 'QuestionnaireError',
    use: {
      ja: '答えずに進もうとしたときに出る文',
      en: 'Text shown when someone tries to move on without answering',
    },
  },
  {
    name: 'QuestionnairePrevious / Skip / Next / Submit',
    use: {
      ja: '進むボタン。文字は子要素で替えます(既定は Previous、Skip、Next、Submit)',
      en: 'The navigation buttons. Their children replace the text (Previous, Skip, Next and Submit by default)',
    },
  },
]

const KEYS: { name: string; use: Text }[] = [
  {
    name: '↑ / ↓',
    use: { ja: '選択肢のあいだを移ります', en: 'Move between choices' },
  },
  {
    name: 'A, B… / 1, 2…',
    use: {
      ja: 'shortcuts があるとき、その選択肢を選びます',
      en: 'With shortcuts, pick that choice',
    },
  },
  {
    name: 'Enter',
    use: {
      ja: '選択肢の上で押すと、答えて次の問いへ進みます',
      en: 'On a choice, answer and go to the next question',
    },
  },
  {
    name: '← / →',
    use: {
      ja: '選択肢の上で、前の問いと、答えた後なら次の問いへ移ります',
      en: 'On a choice, go to the previous question, or to the next once answered',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '問いは 1 つの文で、答えやすい聞き方にします(「どのグラフにしますか」)。',
    en: 'Ask each question in one sentence that is easy to answer: “Which kind of chart?”',
  },
  {
    ja: '最後のボタンには、送ると何が起きるかを書きます(「グラフを作る」)。',
    en: 'Label the last button with what sending does: “Make the chart”.',
  },
  {
    ja: '進み具合とボタンの文は labels と子要素で画面の言葉にします。',
    en: 'Put the progress text and the button text in the screen’s language with labels and children.',
  },
]

const A11Y: Text[] = [
  {
    ja: '1 問ずつ <fieldset> と <legend> で書いているので、問いと選択肢が一緒に読み上げられます。',
    en: 'Each question is a <fieldset> with a <legend>, so the question is read with its choices.',
  },
  {
    ja: '進み具合は progressbar で、問いが変わると知らせ(aria-live)で伝わります。',
    en: 'The progress is a progressbar and is announced through a live region when the question changes.',
  },
  {
    ja: '選択肢の中身は本物のラジオボタンとチェックボックスです。キーの割り当ては aria-keyshortcuts で伝えます。',
    en: 'The choices are real radio buttons and checkboxes; their keys are exposed with aria-keyshortcuts.',
  },
  {
    ja: 'QuestionnaireInput には aria-label か、問いと同じ文の名前を付けます。',
    en: 'Give QuestionnaireInput an aria-label, or a name matching the question.',
  },
]

const CODE = `import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

<Questionnaire shortcuts="letters" onSubmit={send}>
  <QuestionnaireProgress
    labels={{ status: (current, total) => \`\${current} / \${total}\` }}
  />
  <QuestionnaireItem name="chart" required>
    <QuestionnaireTitle>Which kind of chart?</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="bar">Bar chart</QuestionnaireChoice>
      <QuestionnaireChoice value="line">Line chart</QuestionnaireChoice>
    </QuestionnaireChoices>
  </QuestionnaireItem>
  <QuestionnaireActions>
    <QuestionnairePrevious />
    <QuestionnaireNext />
    <QuestionnaireSubmit>Make the chart</QuestionnaireSubmit>
  </QuestionnaireActions>
</Questionnaire>`

export function QuestionnaireGuide() {
  const t = useT()
  const progressLabels = {
    progress: t({ ja: '質問の進み具合', en: 'Questionnaire progress' }),
    status: (current: number, total: number) =>
      t({
        ja: `${total} 問中 ${current} 問目`,
        en: `Question ${current} of ${total}`,
      }),
  }
  return (
    <DocPage
      title={{ ja: '質問', en: 'Questionnaire' }}
      lead={{
        ja: '会話の中で、選択肢や短い答えを 1 問ずつ集める部品です。shadcn の登録から入れています。',
        en: 'A component that collects choices or short answers one question at a time inside a conversation. It comes from the shadcn registry.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {PARTS.map((part) => (
            <tr key={part.name}>
              <td className="wrap-anywhere">
                <TokenName>{part.name}</TokenName>
              </td>
              <td>{t(part.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <Questionnaire
          shortcuts="letters"
          className="max-w-lg rounded-2xl border p-4"
          onSubmit={(event) => event.preventDefault()}
        >
          <QuestionnaireProgress labels={progressLabels} />
          <QuestionnaireItem name="chart" required>
            <QuestionnaireTitle>
              {t({ ja: 'どのグラフにしますか', en: 'Which kind of chart?' })}
            </QuestionnaireTitle>
            <QuestionnaireDescription>
              {t({
                ja: 'あとから替えられます。',
                en: 'You can change it later.',
              })}
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="bar">
                {t({ ja: '棒グラフ', en: 'Bar chart' })}
                <QuestionnaireChoiceDescription>
                  {t({ ja: '地域ごとに比べる', en: 'Compare regions' })}
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="line">
                {t({ ja: '折れ線グラフ', en: 'Line chart' })}
                <QuestionnaireChoiceDescription>
                  {t({
                    ja: '月ごとの変化を見る',
                    en: 'See the change by month',
                  })}
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireItem name="regions" multiple>
            <QuestionnaireTitle>
              {t({ ja: 'どの地域を入れますか', en: 'Which regions?' })}
            </QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="east">
                {t({ ja: '東', en: 'East' })}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="west">
                {t({ ja: '西', en: 'West' })}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious>
              {t({ ja: '戻る', en: 'Previous' })}
            </QuestionnairePrevious>
            <QuestionnaireSkip>
              {t({ ja: '飛ばす', en: 'Skip' })}
            </QuestionnaireSkip>
            <QuestionnaireNext>
              {t({ ja: '次へ', en: 'Next' })}
            </QuestionnaireNext>
            <QuestionnaireSubmit>
              {t({ ja: 'グラフを作る', en: 'Make the chart' })}
            </QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      </DocSection>

      <DocSection title={{ ja: 'キー操作', en: 'Keys' }}>
        <DocTable
          head={[
            { ja: 'キー', en: 'Key' },
            { ja: '動き', en: 'Action' },
          ]}
        >
          {KEYS.map((key) => (
            <tr key={key.name}>
              <td className="wrap-anywhere">
                <TokenName>{key.name}</TokenName>
              </td>
              <td>{t(key.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '答えに要ることだけを聞きます。',
              en: 'Ask only what the answer needs.',
            }}
            source={{
              label:
                'Nielsen Norman Group — The EAS framework for simplifying forms',
              href: 'https://www.nngroup.com/articles/eas-framework-simplify-forms/',
            }}
          >
            <span className="text-sm text-muted-foreground">
              {t({
                ja: '「どのグラフ」「どの期間」の 2 問',
                en: 'Two questions: “Which chart?” and “Which period?”',
              })}
            </span>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '問いが 1 つ増えるたびに、途中でやめる人が増えます。',
              en: 'Every extra question makes people more likely to give up.',
            }}
            source={{
              label:
                'Nielsen Norman Group — The EAS framework for simplifying forms',
              href: 'https://www.nngroup.com/articles/eas-framework-simplify-forms/',
            }}
          >
            <span className="text-sm text-muted-foreground">
              {t({ ja: '12 問の連続', en: 'Twelve questions in a row' })}
            </span>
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
