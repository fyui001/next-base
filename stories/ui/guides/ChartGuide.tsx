import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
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
    ja: '数の大きさの比べや、時間による変化を一目で見せるときに使います。大きさの比べは棒、変化は線にします。',
    en: 'Use a chart to show at a glance how amounts compare or how they change over time. Bars compare amounts; lines show change.',
  },
  {
    ja: '数が 1 つだけなら図にせず、大きな数字で見せます。',
    en: 'For a single number, show the number in large type instead of a chart.',
  },
  {
    ja: '正確な値を読み比べてもらうなら、Table を使います。',
    en: 'When people need to read and compare exact values, use Table.',
  },
  {
    ja: '縦の軸は 1 本にします。単位の違う 2 つの量は、図を 2 つに分けます。',
    en: 'Keep to one vertical axis. Two measures with different units go in two charts.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'ChartContainer',
    use: {
      ja: '図の入れ物。config に系列ごとの名前と色を渡し、中に recharts の図を置きます。初めは 16:9 なので、高さを決めるときは aspect-auto と h-64 のように渡します',
      en: 'The container. Pass each series’ label and color in config, and put a recharts chart inside. It is 16:9 by default; to set a height, pass aspect-auto and, for example, h-64',
    },
  },
  {
    name: 'ChartConfig',
    use: {
      ja: '系列の設定。color に 1 つの色を、theme に { light, dark } でモードごとの色を渡します。色は var(--color-<系列>) として図の中で使えます',
      en: 'The series settings. Pass one color in color, or a color per mode in theme as { light, dark }. Each becomes var(--color-<series>) inside the chart',
    },
  },
  {
    name: 'ChartTooltip / ChartTooltipContent',
    use: {
      ja: 'マウスを載せるか、キーボードで移った点の値を出す吹き出し',
      en: 'The tooltip with the values at the point under the pointer or reached with the keyboard',
    },
  },
  {
    name: 'ChartLegend / ChartLegendContent',
    use: {
      ja: '系列の名前と色の対応。系列が 2 つ以上のときに置きます',
      en: 'The key from colors to series names. Include it with two or more series',
    },
  },
]

const COLORS: { name: string; use: Text }[] = [
  {
    name: '--chart-1 … --chart-5',
    use: {
      ja: '系列の色。1 番から順に使い、飛ばしたり並びを変えたりしません。並べ替えや絞り込みで系列が減っても、残った系列の色は変えません',
      en: 'The series colors. Use them in order from 1 without skipping or reordering. When sorting or filtering removes series, the remaining ones keep their colors',
    },
  },
  {
    name: '6 つ目から',
    use: {
      ja: '色を増やさず、「その他」にまとめるか、図を分けます',
      en: 'Do not add colors. Fold the rest into “Other” or split the chart',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '図の見出しには、図から読み取ってほしいことを文で書きます(「デスクトップの訪問は 2 月に 305 で最も多かった」)。',
    en: 'Write the caption as the sentence people should take away (“Desktop visits peaked in February at 305.”).',
  },
  {
    ja: '軸と系列の名前には単位を付けます(「訪問数」「円」)。',
    en: 'Give axes and series their units (“Visits”, “Yen”).',
  },
  {
    ja: '値や名前の文字は文字の色(foreground・muted-foreground)にし、系列の色にしません。',
    en: 'Text for values and names uses the text colors (foreground, muted-foreground), not the series color.',
  },
]

const A11Y: Text[] = [
  {
    ja: '図は figure で囲み、読み取ってほしいことを figcaption に書きます。figure の aria-labelledby に figcaption の id を渡すと、それが図の名前になります。',
    en: 'Wrap the chart in a figure and write the takeaway in its figcaption. Pass the figcaption’s id to aria-labelledby on the figure so it becomes the chart’s name.',
  },
  {
    ja: '同じ数を表でも出します。figure の中に details を置き、開くと Table が出るようにします。読み上げや、色で見分けにくい人は、表で数を読みます。',
    en: 'Give the same numbers as a table. Put a details element in the figure that opens to a Table. Screen reader users and people who cannot tell the colors apart read the numbers there.',
  },
  {
    ja: '図そのものは Tab で 1 回止まり、左右の矢印キーで点を移ると吹き出しに値が出ます。これは見える人のための動きで、読み上げには伝わりません。',
    en: 'The chart itself takes one Tab stop, and the left and right arrow keys move between points, showing the values in the tooltip. This helps sighted keyboard users; it is not announced.',
  },
  {
    ja: '系列が 2 つなら、色に加えて形でも見分けられるようにします(2 本目の線を破線に、積んだ棒のあいだに背景色の線)。凡例も置きます。',
    en: 'With two series, add a second cue besides color: a dashed second line, or a line of background color between stacked bars. Include the legend too.',
  },
]

const CODE = `import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const config = {
  desktop: { label: 'Desktop', color: 'var(--chart-2)' },
} satisfies ChartConfig

<figure aria-labelledby="visits-caption">
  <figcaption id="visits-caption">
    Desktop visits peaked in February at 305.
  </figcaption>
  <ChartContainer config={config} className="aspect-auto h-64 w-full">
    <BarChart data={visits}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="month" tickLine={false} axisLine={false} />
      <ChartTooltip content={<ChartTooltipContent />} />
      <Bar dataKey="desktop" fill="var(--color-desktop)" radius={[4, 4, 0, 0]} />
    </BarChart>
  </ChartContainer>
  <details>
    <summary>Show the numbers</summary>
    <VisitsTable rows={visits} />
  </details>
</figure>`

const DATA = [
  { month: 1, value: 186 },
  { month: 2, value: 305 },
  { month: 3, value: 237 },
  { month: 4, value: 73 },
  { month: 5, value: 209 },
  { month: 6, value: 214 },
]

function SmallBar({ color, label }: { color: string; label: string }) {
  const config = { value: { label, color } } satisfies ChartConfig
  return (
    <ChartContainer config={config} className="aspect-auto h-40 w-64">
      <BarChart data={DATA} margin={{ left: 0, right: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="value" fill="var(--color-value)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  )
}

export function ChartGuide() {
  const t = useT()
  const visits = t({ ja: '訪問数', en: 'Visits' })
  return (
    <DocPage
      title={{ ja: 'チャート', en: 'Chart' }}
      lead={{
        ja: '数を棒や線で見せる図です。図は recharts で描き、色と吹き出しと凡例を next-base の見た目にそろえます。',
        en: 'Charts that show numbers as bars or lines. recharts draws them; these parts give them next-base’s colors, tooltip and legend.',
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
              <td>
                <TokenName>{part.name}</TokenName>
              </td>
              <td>{t(part.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection
        title={{ ja: '色', en: 'Colors' }}
        lead={{
          ja: '--chart-1〜5 は青・橙・青緑・黄・赤紫の 5 色です。色の見分けにくい人でも隣どうしを区別できることを、ライトとダークのそれぞれで検算してあります。ライトでは 2〜5 番が背景との差 3:1 に届かないので、凡例か値の文字を必ず添えます。',
          en: '--chart-1 to 5 are blue, orange, teal, yellow and magenta. In light and dark alike, each neighbouring pair has been checked to stay distinguishable for people with color vision deficiencies. In light mode slots 2 to 5 fall short of 3:1 against the background, so always add a legend or value labels.',
        }}
      >
        <DocTable
          head={[
            { ja: 'トークン', en: 'Token' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {COLORS.map((color) => (
            <tr key={color.name}>
              <td>
                <TokenName>{color.name}</TokenName>
              </td>
              <td>{t(color.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'WCAG 2.2 — Understanding Non-text Contrast',
              href: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html',
            }}
            caption={{
              ja: '1 つの系列には、背景との差が 3:1 以上ある --chart-1 を使います。',
              en: 'For a single series, use --chart-1, which keeps at least 3:1 contrast with the background.',
            }}
          >
            <SmallBar color="var(--chart-1)" label={visits} />
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'WCAG 2.2 — Understanding Non-text Contrast',
              href: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html',
            }}
            caption={{
              ja: '1 つの系列に --chart-4 を選ぶと、ライトの背景との差が足りず棒が見えにくくなります。',
              en: 'Picking --chart-4 for a single series leaves too little contrast with the light background, so the bars are hard to see.',
            }}
          >
            <SmallBar color="var(--chart-4)" label={visits} />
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
