import {
  formatDate,
  formatDateRange,
  formatNumber,
  formatTime,
} from '@/lib/format'
import {
  Code,
  DocPage,
  DocSection,
  DocTable,
  SourcedRules,
  TokenName,
  useT,
  type SourcedRule,
  type Text,
} from '../docs/DocKit'

const SMARTHR_APP = {
  label: 'SmartHR Design System — アプリケーションの文章',
  href: 'https://smarthr.design/products/contents/ui-text/app-writing/',
}
const SMARTHR_COUNT = {
  label: 'SmartHR Design System — 数字・日付・時刻の表記',
  href: 'https://smarthr.design/products/contents/idiomatic-usage/count/',
}
const SMARTHR_SYMBOL = {
  label: 'SmartHR Design System — 記号の表記',
  href: 'https://smarthr.design/products/contents/idiomatic-usage/symbol/',
}
const SMARTHR_ERRORS = {
  label: 'SmartHR Design System — エラーメッセージ',
  href: 'https://smarthr.design/products/contents/error-messages/overview/',
}
const GOV_UK_BUTTON = {
  label: 'GOV.UK Design System — Button',
  href: 'https://design-system.service.gov.uk/components/button/',
}
const GOV_UK_STYLE = {
  label: 'GOV.UK — A to Z style guide',
  href: 'https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/',
}
const CARBON_WRITING = {
  label: 'Carbon Design System — Writing style',
  href: 'https://carbondesignsystem.com/guidelines/content/writing-style/',
}
const NNG_ERRORS = {
  label: 'Nielsen Norman Group — Error-message guidelines',
  href: 'https://www.nngroup.com/articles/error-message-guidelines/',
}

const JAPANESE: SourcedRule[] = [
  {
    text: {
      ja: 'ボタンは動作で書きます。「追加する」のような、名詞に「する」を付けた言葉は「する」を省きます(「追加」「削除」)。',
      en: 'Write buttons as actions. Drop 「する」 from a noun plus 「する」: 「追加」 and 「削除」, not 「追加する」.',
    },
    source: SMARTHR_APP,
  },
  {
    text: {
      ja: '画面の見出しと項目名は名詞で書きます。',
      en: 'Write screen titles and field names as nouns.',
    },
    source: SMARTHR_APP,
  },
  {
    text: {
      ja: '説明の文は です・ます で書きます。1文だけでも句点(。)を付け、見出しとラベルには付けません。',
      en: 'Write descriptions in the です・ます style. End even a single sentence with 「。」; headings and labels take none.',
    },
    source: SMARTHR_APP,
  },
  {
    text: {
      ja: '数字は半角で書き、3桁ごとに半角のカンマを入れます。',
      en: 'Write numbers in half-width digits with a half-width comma every three digits.',
    },
    source: SMARTHR_COUNT,
  },
  {
    text: {
      ja: '日付は YYYY/MM/DD、時刻は hh:mm(秒は hh:mm:ss)、期間は「〜」でつなぎます。',
      en: 'Dates are YYYY/MM/DD, times hh:mm (hh:mm:ss with seconds), and ranges are joined with 「〜」.',
    },
    source: SMARTHR_COUNT,
  },
  {
    text: {
      ja: '数字と英単語の前後に空白を入れません(「2020年」「PDFを選ぶ」)。',
      en: 'Put no space before or after digits and English words (「2020年」, 「PDFを選ぶ」).',
    },
    source: SMARTHR_SYMBOL,
  },
  {
    text: {
      ja: 'リンクの文字は「こちら」ではなく、行き先が分かる言葉にします。',
      en: 'Link text names where it goes, not 「こちら」 (“here”).',
    },
    source: SMARTHR_APP,
  },
  {
    text: {
      ja: 'エラーの文には、何が起きたか(事象)、なぜか(原因)、どうすればよいか(対処)を書きます。',
      en: 'An error message says what happened, why, and what to do.',
    },
    source: SMARTHR_ERRORS,
  },
]

const ENGLISH: SourcedRule[] = [
  {
    text: {
      ja: 'ボタンの文字は、押すと何をするかを sentence case で書きます(「Save profile」。「OK」「Submit」にしない)。',
      en: 'Write button text in sentence case, describing the action it performs (“Save profile”, not “OK” or “Submit”).',
    },
    source: GOV_UK_BUTTON,
  },
  {
    text: {
      ja: '見出し、ラベル、項目名も sentence case にします(「Total users」)。',
      en: 'Use sentence case for headings, titles and labels too (“Total users”).',
    },
    source: CARBON_WRITING,
  },
  {
    text: {
      ja: 'エラーの文は利用者を責めず、冗談を言わず、番号や略語を出さず、どうすればよいかを書きます。',
      en: 'Error messages do not blame the user, avoid humor, hide codes and abbreviations, and give constructive advice.',
    },
    source: NNG_ERRORS,
  },
  {
    text: {
      ja: '日付は「4 June 2017」の形にします。序数(2nd)や、月と年のあいだのカンマは使いません。',
      en: 'Write dates as “4 June 2017”, with no ordinals (2nd) and no comma between month and year.',
    },
    source: GOV_UK_STYLE,
  },
  {
    text: {
      ja: '999 を超える数にはカンマを入れます(9,000)。',
      en: 'Put a comma in numbers over 999 (9,000).',
    },
    source: GOV_UK_STYLE,
  },
  {
    text: {
      ja: '時刻は「5:30pm」「midday」「midnight」と書き、範囲は「10am to 11am」のように to でつなぎます。',
      en: 'Write times as “5:30pm”, “midday” and “midnight”, and join ranges with “to”: “10am to 11am”.',
    },
    source: GOV_UK_STYLE,
  },
]

const FORMATS: { name: string; use: Text; ja: string; en: string }[] = [
  {
    name: 'formatDate',
    use: { ja: '日付', en: 'A date' },
    ja: formatDate('2026-06-04', 'ja'),
    en: formatDate('2026-06-04', 'en'),
  },
  {
    name: 'formatDateRange',
    use: { ja: '期間', en: 'A date range' },
    ja: formatDateRange('2026-06-04', '2026-07-01', 'ja'),
    en: formatDateRange('2026-06-04', '2026-07-01', 'en'),
  },
  {
    name: 'formatNumber',
    use: { ja: '数', en: 'A number' },
    ja: formatNumber(12345, 'ja'),
    en: formatNumber(12345, 'en'),
  },
  {
    name: 'formatTime',
    use: { ja: '時刻', en: 'A time' },
    ja: formatTime(17, 30, 'ja'),
    en: formatTime(17, 30, 'en'),
  },
]

const CODE = `import { formatDate, formatNumber } from '@/lib/format'

formatDate(user.createdAt)        // 1 January 2026
formatDate(user.createdAt, 'ja')  // 2026/01/01
formatNumber(total)               // 9,000`

export function WordingGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '文言', en: 'Wording' }}
      lead={{
        ja: '画面に出す言葉の決まりです。日本語は SmartHR、英語は GOV.UK、Carbon、NN/g を根拠にしています。この Storybook の説明文は対象にしていません。',
        en: 'Rules for the words shown on screens. Japanese follows SmartHR; English follows GOV.UK, Carbon and NN/g. The explanations in this Storybook are not covered.',
      }}
    >
      <DocSection title={{ ja: '日本語', en: 'Japanese' }}>
        <SourcedRules items={JAPANESE} />
      </DocSection>

      <DocSection title={{ ja: '英語', en: 'English' }}>
        <SourcedRules items={ENGLISH} />
      </DocSection>

      <DocSection
        title={{ ja: '日付と数の書き方', en: 'Dates and numbers' }}
        lead={{
          ja: '日付・期間・数・時刻は lib/format.ts の関数で書きます。言語を渡すと、上の決まりの形になります。',
          en: 'Write dates, ranges, numbers and times with the functions in lib/format.ts. Given a language, they produce the forms above.',
        }}
      >
        <DocTable
          head={[
            { ja: '関数', en: 'Function' },
            { ja: '使いどころ', en: 'Use' },
            { ja: '日本語', en: 'Japanese' },
            { ja: '英語', en: 'English' },
          ]}
        >
          {FORMATS.map((format) => (
            <tr key={format.name}>
              <td>
                <TokenName>{format.name}</TokenName>
              </td>
              <td>{t(format.use)}</td>
              <td data-testid={`${format.name}-ja`}>{format.ja}</td>
              <td data-testid={`${format.name}-en`}>{format.en}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'コード', en: 'Code' }}>
        <Code>{CODE}</Code>
      </DocSection>
    </DocPage>
  )
}
