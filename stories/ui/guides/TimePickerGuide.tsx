import { Label } from '@/components/ui/label'
import { TimePicker } from '@/components/ui/time-picker'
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
    ja: '予約の開始や通知の時刻のように、時と分を決めるときに使います。24 時間制です。',
    en: 'Use it to set an hour and a minute, such as a booking start or a reminder time. It uses the 24-hour clock.',
  },
  {
    ja: '「朝」「昼」「夜」のように選択肢が少ないなら、RadioGroup か Select にします。',
    en: 'When there are only a few choices, such as morning, noon and evening, use RadioGroup or Select.',
  },
  {
    ja: '日付も一緒に決めるときは、日付の入力と並べて置きます。',
    en: 'When a date is chosen too, place it next to the date input.',
  },
]

const PROPS: { name: string; use: Text }[] = [
  {
    name: 'value / onValueChange',
    use: {
      ja: '"HH:mm" の文字列。時と分の両方がそろうまでは空文字です',
      en: 'A "HH:mm" string. It is empty until both the hour and the minute are set',
    },
  },
  {
    name: 'minuteStep',
    use: {
      ja: '矢印キーで分が動く幅(既定 1)。15 なら 00、15、30、45 と動きます。打ち込んだ分はそのまま入ります',
      en: 'How far the arrow keys move the minutes (1 by default). With 15 they go 00, 15, 30, 45. Typed minutes are kept as typed',
    },
  },
  {
    name: 'labels',
    use: {
      ja: '時と分の読み上げ名と、空のときの読み上げ。既定は Hours、Minutes、Empty',
      en: 'The spoken names of the two parts and of an empty part. Hours, Minutes and Empty by default',
    },
  },
  {
    name: 'aria-labelledby / aria-label',
    use: {
      ja: '全体(group)の名前。見えるラベルの id を渡すか、文字で渡します',
      en: 'The name of the whole group: the id of a visible label, or the text itself',
    },
  },
  {
    name: 'name',
    use: {
      ja: '付けると、隠し input でフォームに "HH:mm" を送ります',
      en: 'When set, a hidden input submits "HH:mm" with the form',
    },
  },
]

const KEYS: { name: string; use: Text }[] = [
  {
    name: '↑ / ↓',
    use: {
      ja: '時は 1、分は minuteStep ずつ増減します。端を越えると反対の端へ回ります',
      en: 'Change the hour by 1 and the minute by minuteStep, wrapping around at the ends',
    },
  },
  {
    name: '0–9',
    use: {
      ja: '数字で入れます。時を 2 桁入れるか、3 以上を 1 桁入れると分へ移ります',
      en: 'Type digits. After two hour digits, or one digit of 3 or more, focus moves to the minutes',
    },
  },
  {
    name: '← / →',
    use: {
      ja: '時と分のあいだを移ります',
      en: 'Move between the hour and the minute',
    },
  },
  {
    name: 'Home / End',
    use: {
      ja: 'いちばん小さい値と大きい値にします',
      en: 'Set the smallest and largest value',
    },
  },
  {
    name: 'Backspace',
    use: {
      ja: 'その部分を空にします',
      en: 'Clear that part',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルには何の時刻かを書きます(「開始時刻」「通知の時刻」)。',
    en: 'Label it with what the time is for: “Start time”, “Reminder time”.',
  },
  {
    ja: '時と分の読み上げ名は labels で画面の言葉にします(「時」「分」)。',
    en: 'Put the names of the two parts in the screen’s language with labels.',
  },
]

const A11Y: Text[] = [
  {
    ja: '全体は group、時と分はそれぞれ spinbutton で、値と範囲(0〜23、0〜59)が読み上げで伝わります。',
    en: 'The whole is a group; the hour and the minute are each a spinbutton, so their value and range (0–23, 0–59) are announced.',
  },
  {
    ja: 'Tab では時と分の 2 か所に止まります。',
    en: 'Tab stops on both the hour and the minute.',
  },
  {
    ja: '全体に名前を付けます。見えるラベルがあるなら、その id を aria-labelledby に渡します。',
    en: 'Name the whole: pass the id of a visible label to aria-labelledby.',
  },
  {
    ja: 'エラーのときは aria-invalid と、理由の文を指す aria-describedby を渡します。',
    en: 'When invalid, pass aria-invalid and aria-describedby pointing at the reason.',
  },
]

const CODE = `import { Label } from '@/components/ui/label'
import { TimePicker } from '@/components/ui/time-picker'

<Label id="start-label">Start time</Label>
<TimePicker
  aria-labelledby="start-label"
  value={start}
  onValueChange={setStart}
  minuteStep={15}
/>`

export function TimePickerGuide() {
  const t = useT()
  const labels = {
    hour: t({ ja: '時', en: 'Hours' }),
    minute: t({ ja: '分', en: 'Minutes' }),
    empty: t({ ja: '未入力', en: 'Empty' }),
  }
  return (
    <DocPage
      title={{ ja: '時刻の入力', en: 'Time picker' }}
      lead={{
        ja: '時と分を、矢印キーか数字で決める入力欄です。部品も動きも next-base が書いています。',
        en: 'A field for setting an hour and a minute with the arrow keys or digits. next-base writes both the behavior and the look.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '指定', en: 'Props' }}>
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {PROPS.map((prop) => (
            <tr key={prop.name}>
              <td>
                <TokenName>{prop.name}</TokenName>
              </td>
              <td>{t(prop.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="flex flex-wrap gap-8">
          <div className="grid gap-2">
            <Label id="guide-time-one">
              {t({ ja: '1 分きざみ', en: 'Every minute' })}
            </Label>
            <TimePicker
              aria-labelledby="guide-time-one"
              defaultValue="09:30"
              labels={labels}
            />
          </div>
          <div className="grid gap-2">
            <Label id="guide-time-fifteen">
              {t({ ja: '15 分きざみ', en: 'Every 15 minutes' })}
            </Label>
            <TimePicker
              aria-labelledby="guide-time-fifteen"
              defaultValue="14:15"
              minuteStep={15}
              labels={labels}
            />
          </div>
          <div className="grid gap-2">
            <Label id="guide-time-empty">{t({ ja: '空', en: 'Empty' })}</Label>
            <TimePicker aria-labelledby="guide-time-empty" labels={labels} />
          </div>
        </div>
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
              <td>
                <TokenName>{key.name}</TokenName>
              </td>
              <td>{t(key.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="flex flex-wrap gap-8">
          <div className="grid gap-2">
            <Label id="guide-time-disabled">
              {t({ ja: '使えない', en: 'Disabled' })}
            </Label>
            <TimePicker
              aria-labelledby="guide-time-disabled"
              defaultValue="09:00"
              disabled
              labels={labels}
            />
          </div>
          <div className="grid gap-2">
            <Label id="guide-time-invalid">
              {t({ ja: 'エラー', en: 'Invalid' })}
            </Label>
            <TimePicker
              aria-labelledby="guide-time-invalid"
              defaultValue="08:00"
              aria-invalid
              labels={labels}
            />
          </div>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '予約の枠が 15 分ごとなら、minuteStep を 15 にします。',
              en: 'If bookings start every 15 minutes, set minuteStep to 15.',
            }}
          >
            <div className="grid gap-2">
              <Label id="guide-time-do">
                {t({ ja: '予約の時刻', en: 'Booking time' })}
              </Label>
              <TimePicker
                aria-labelledby="guide-time-do"
                defaultValue="10:15"
                minuteStep={15}
                labels={labels}
              />
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'ラベルが無いと、何の時刻か分かりません。',
              en: 'Without a label, nobody knows what the time is for.',
            }}
          >
            <TimePicker
              aria-label={t({ ja: '名前の無い時刻', en: 'Unnamed time' })}
              defaultValue="10:15"
              labels={labels}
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
