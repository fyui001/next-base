import { useState } from 'react'
import type { DateRange } from 'react-day-picker'
import { enUS, ja } from 'react-day-picker/locale'
import { Calendar } from '@/components/ui/calendar'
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
    ja: '予約や締め切りのように、曜日や前後の日との並びを見ながら日付を選んでもらうときに使います。',
    en: 'Use a calendar when people pick a date while looking at the weekday and the days around it, such as a booking or a deadline.',
  },
  {
    ja: '生年月日のように、遠い日付をよく知っているときは、Input で直接入れてもらうほうが速く済みます。',
    en: 'When people already know a distant date, such as their date of birth, typing it into an Input is faster.',
  },
  {
    ja: 'フォームの中では、ボタンから Popover で開くと場所を取りません。',
    en: 'Inside a form, open it from a button in a Popover so that it does not take up space.',
  },
  {
    ja: '宿泊の期間のような始まりと終わりは、mode="range" で 1 つのカレンダーから選んでもらいます。',
    en: 'For a start and an end, such as the nights of a stay, use mode="range" to pick both on one calendar.',
  },
]

const OPTIONS: { name: string; use: Text }[] = [
  {
    name: 'mode',
    use: {
      ja: 'single(1 日)、range(期間)、multiple(何日でも)。selected と onSelect で値を扱います',
      en: 'single (one day), range (a period) or multiple (any number of days). selected and onSelect hold the value',
    },
  },
  {
    name: 'locale',
    use: {
      ja: 'react-day-picker/locale の言語。月の名前、曜日、週の始まり、読み上げの言葉が、その言語になります',
      en: 'A language from react-day-picker/locale. It sets the month names, weekdays, first day of the week and the spoken words',
    },
  },
  {
    name: 'labels',
    use: {
      ja: '読み上げの言葉を 1 つずつ差し替えます(labelNext、labelPrevious、labelDayButton など)。初めは英語です',
      en: 'Replaces spoken words one by one (labelNext, labelPrevious, labelDayButton and others). They are English by default',
    },
  },
  {
    name: 'disabled',
    use: {
      ja: '選べない日。{ dayOfWeek: [0, 6] } で土日、{ before: today } で過去の日を外します',
      en: 'Days that cannot be picked. { dayOfWeek: [0, 6] } removes weekends and { before: today } removes past days',
    },
  },
  {
    name: 'numberOfMonths',
    use: {
      ja: '並べる月の数。期間を選ぶときは 2 にすると月をまたぎやすくなります。md より狭い画面では縦に積みます',
      en: 'How many months to show. Two makes it easier to pick a period across months. Below md they stack',
    },
  },
  {
    name: 'captionLayout',
    use: {
      ja: 'label(初めの値)か dropdown。dropdown にすると年と月を選ぶ欄が出ます。startMonth と endMonth で範囲を決めます',
      en: 'label (the default) or dropdown. dropdown shows selects for the year and month, limited by startMonth and endMonth',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '画面の言葉に合う locale を必ず渡します。日本語の画面に英語の月の名前を出しません。',
    en: 'Always pass the locale that matches the screen. Do not show English month names on a Japanese screen.',
  },
  {
    ja: 'カレンダーの近くに、選んだ日付を文字でも出します(「12 月 15 日(火)」)。',
    en: 'Show the chosen date as text near the calendar too (“Tue, Dec 15”).',
  },
]

const A11Y: Text[] = [
  {
    ja: '日付の表は Tab で 1 回だけ止まり、選んだ日か今日にフォーカスが入ります。',
    en: 'The grid of days takes one Tab stop, landing on the selected day or today.',
  },
  {
    ja: '左右の矢印キーで 1 日、上下で 1 週間、Page Up / Page Down で 1 か月、Shift + Page Up / Page Down で 1 年動きます。Home と End で週の初めと終わりへ移ります。',
    en: 'The left and right arrow keys move a day, up and down move a week, Page Up / Page Down move a month and Shift + Page Up / Page Down a year. Home and End go to the start and end of the week.',
  },
  {
    ja: 'Enter か Space で選びます。月をまたぐと、表示している月も変わります。',
    en: 'Enter or Space picks the day. Moving past the month changes the month shown.',
  },
  {
    ja: '表は grid として、その月の名前で読み上げられます。日付は曜日を含めた形で読み上げられ、選んだ日は aria-selected で伝わります。',
    en: 'The table is announced as a grid named after its month. Each day is read with its weekday, and the chosen ones carry aria-selected.',
  },
]

const CODE = `import { ja } from 'react-day-picker/locale'
import { Calendar } from '@/components/ui/calendar'

<Calendar
  mode="single"
  locale={ja}
  selected={date}
  onSelect={setDate}
  disabled={{ before: new Date() }}
/>

<Calendar
  mode="range"
  locale={ja}
  numberOfMonths={2}
  selected={range}
  onSelect={setRange}
/>`

const EXAMPLE_DAY = new Date(2026, 11, 15)

function SingleKind() {
  const t = useT()
  const [date, setDate] = useState<Date | undefined>(EXAMPLE_DAY)
  const locale = t({ ja: 'ja', en: 'en' }) === 'ja' ? ja : enUS
  return (
    <div className="flex flex-col items-center gap-2">
      <Calendar
        mode="single"
        locale={locale}
        selected={date}
        onSelect={setDate}
        defaultMonth={EXAMPLE_DAY}
        className="rounded-lg border"
      />
      <p className="text-sm text-muted-foreground">
        {date
          ? date.toLocaleDateString(locale.code, {
              month: 'long',
              day: 'numeric',
              weekday: 'short',
            })
          : t({ ja: '未選択', en: 'Not chosen' })}
      </p>
    </div>
  )
}

function RangeKind() {
  const t = useT()
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 11, 8),
    to: new Date(2026, 11, 12),
  })
  const locale = t({ ja: 'ja', en: 'en' }) === 'ja' ? ja : enUS
  return (
    <Calendar
      mode="range"
      locale={locale}
      selected={range}
      onSelect={setRange}
      defaultMonth={EXAMPLE_DAY}
      className="rounded-lg border"
    />
  )
}

export function CalendarGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'カレンダー', en: 'Calendar' }}
      lead={{
        ja: '月の表から日付や期間を選ぶ部品です。動きは react-day-picker です。',
        en: 'A month grid for picking a date or a period. The behavior is react-day-picker.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="grid justify-items-center gap-8 sm:grid-cols-2">
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm font-medium">
              {t({ ja: '1 日を選ぶ(日本語)', en: 'One day' })}
            </p>
            <SingleKind />
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm font-medium">
              {t({ ja: '期間を選ぶ', en: 'A period' })}
            </p>
            <RangeKind />
          </div>
        </div>
      </DocSection>

      <DocSection title={{ ja: '指定', en: 'Options' }}>
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {OPTIONS.map((option) => (
            <tr key={option.name}>
              <td>
                <TokenName>{option.name}</TokenName>
              </td>
              <td>{t(option.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'MDN — lang',
              href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang',
            }}
            caption={{
              ja: '画面の言葉に合わせて locale を渡します。カレンダーの lang がそろい、読み上げが正しく発音されます。',
              en: 'Pass the locale of the screen. It sets the calendar’s lang, so screen readers pronounce it correctly.',
            }}
          >
            <Calendar
              mode="single"
              locale={ja}
              defaultMonth={EXAMPLE_DAY}
              className="rounded-lg border"
            />
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'MDN — lang',
              href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang',
            }}
            caption={{
              ja: '日本語の画面で locale を渡さないと、カレンダーの lang が英語のままで、読み上げの発音が合いません。',
              en: 'Without a locale on a Japanese screen, the calendar’s lang stays English and screen readers pronounce it wrongly.',
            }}
          >
            <Calendar
              mode="single"
              defaultMonth={EXAMPLE_DAY}
              className="rounded-lg border"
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
