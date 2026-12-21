import {
  Carousel,
  CarouselContent,
  CarouselFullscreen,
  CarouselMarkers,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  type CarouselLabels,
} from '@/components/ui/carousel'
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
    ja: '写真やカードのように、同じ種類のものを数枚、横に送りながら見せるときに使います。',
    en: 'Use a carousel to show a handful of items of the same kind, such as photos or cards, by moving sideways through them.',
  },
  {
    ja: '全部を見比べてほしいものは、送らずに並べます。2 枚目より後ろは見られないことが多いからです。',
    en: 'When people should compare everything, lay the items out without a carousel. Slides after the first are often never seen.',
  },
  {
    ja: '大事な知らせや、必ず押してほしいボタンを 2 枚目より後ろに置きません。',
    en: 'Do not put an important notice, or a button that must be pressed, on a slide after the first.',
  },
  {
    ja: '手順を順に進めるものには使いません。手順は 1 画面ずつ、ボタンで進めます。',
    en: 'Do not use it for steps that are followed in order. Show a step per screen and move on with a button.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Carousel',
    use: {
      ja: '全体。aria-label で何の並びかを名付けます。loop、perView、align、orientation、labels を受けます',
      en: 'The whole section. Name what it shows with aria-label. Takes loop, perView, align, orientation and labels',
    },
  },
  {
    name: 'CarouselPrevious / CarouselNext',
    use: {
      ja: '前後へ送るボタン。CarouselContent より前に書きます。中身は Button です',
      en: 'The buttons that move back and forward. Write them before CarouselContent. They are Buttons',
    },
  },
  {
    name: 'CarouselContent',
    use: {
      ja: '横に流れる枠。指でなぞる、マウスでつまんで動かす、ホイール、矢印キーのどれでも送れます。はみ出している隣のスライドを押すと、そこへ送ります',
      en: 'The frame that scrolls. It moves by swiping, by dragging with the mouse, by the wheel and by the arrow keys. Pressing a slide that is partly out of view brings it in',
    },
  },
  {
    name: 'CarouselSlide',
    use: {
      ja: '1 枚。CarouselContent の直接の子にします',
      en: 'One slide. Make it a direct child of CarouselContent',
    },
  },
  {
    name: 'CarouselFullscreen',
    use: {
      ja: '全画面に切り替えるボタン。Esc で戻ります。全画面のあいだは矢印キーで送れます',
      en: 'The button that switches to full screen. Esc leaves it. In full screen the arrow keys move the slides',
    },
  },
  {
    name: 'CarouselMarkers',
    use: {
      ja: '位置を示す点。押すとその位置へ移ります',
      en: 'The dots that show the position. Pressing one moves there',
    },
  },
]

const OPTIONS: { name: string; use: Text }[] = [
  {
    name: 'perView',
    use: {
      ja: '1 画面に並べる枚数。初めの値は 1 です',
      en: 'How many slides share the view. 1 by default',
    },
  },
  {
    name: 'loop',
    use: {
      ja: '端が無くなり、同じ向きに送り続けると最初に戻ってきます。ボタンでもドラッグでも指でも同じです。付けないと、端でボタンが押せなくなります',
      en: 'There are no ends: moving on in the same direction comes back round to the first slide, with the buttons, a drag or a swipe alike. Without it the buttons turn off at the ends',
    },
  },
  {
    name: 'align',
    use: {
      ja: 'start は左端に、center は中央に止まります。隣を少し見せたいときは center と、スライドの幅(basis-4/5 など)を合わせて使います',
      en: 'start stops a slide at the left edge, center in the middle. To let the neighbours peek in, combine center with a slide width such as basis-4/5',
    },
  },
  {
    name: 'orientation',
    use: {
      ja: 'vertical で縦に送ります。CarouselContent に高さを付けます',
      en: 'vertical moves up and down. Give CarouselContent a height',
    },
  },
  {
    name: 'aspect',
    use: {
      ja: '"video" で各スライドの中身を 16:9 にします。全画面でも 16:9 のまま画面に収まります',
      en: '"video" makes the content of each slide 16:9, and keeps it 16:9 and fitted to the screen in full screen',
    },
  },
  {
    name: 'tapToMove',
    use: {
      ja: 'スライドの左側 3 分の 1 を押すと前へ、右側 3 分の 1 を押すと次へ送ります。初めは有効です。リンクやボタンを押したときは送りません',
      en: 'Pressing the left third of a slide goes back and the right third goes on. On by default. Pressing a link or a button inside does not move',
    },
  },
  {
    name: 'labels',
    use: {
      ja: 'ボタンと読み上げの言葉。初めの値は英語なので、画面の言葉で渡します',
      en: 'The words for the buttons and announcements. They default to English, so pass the language of the screen',
    },
  },
  {
    name: 'onSlideChange',
    use: {
      ja: '止まった位置が変わったときに、先頭のスライドの番号(0 始まり)で呼ばれます',
      en: 'Called with the index (from 0) of the leading slide when the resting position changes',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'aria-label には、並んでいるものを名詞で書きます(「料金プラン」「新着の記事」)。「カルーセル」とは書きません。読み上げソフトが自分で言います。',
    en: 'Write a noun for what is shown as aria-label (“Plans”, “Latest posts”). Leave out the word “carousel”: screen readers say it themselves.',
  },
  {
    ja: '日本語の画面では labels を全部渡します。渡さないものは英語のまま読まれます。',
    en: 'On a screen in another language, pass every label. Any you leave out is read in English.',
  },
  {
    ja: '画像には、何が写っているかを alt に書きます。下に見出しを添えるときは figure と figcaption で包みます。画像は next/image で置き、縦横の大きさを持たせます。',
    en: 'Give every image an alt that says what it shows. Wrap an image and its caption in figure and figcaption. Place images with next/image so they carry their width and height.',
  },
  {
    ja: '文字だけのスライドは、長さが違っても同じ高さにそろいます。中身に h-full を付け、送るたびに枠の高さが変わらないようにします。',
    en: 'Text-only slides line up at the same height even when their lengths differ. Give the content h-full so the frame does not change height as it moves.',
  },
]

const A11Y: Text[] = [
  {
    ja: '前後のボタンと点は、ふつうの button です。Tab で移り、Enter か Space で押せます。',
    en: 'The buttons and the dots are ordinary buttons: reach them with Tab and press them with Enter or Space.',
  },
  {
    ja: '枠そのものにも Tab で移れ、矢印キーで送れます。',
    en: 'The frame itself takes focus too, and the arrow keys scroll it.',
  },
  {
    ja: '止まった位置が変わると、「5 枚中 2 枚目」のように読み上げられます。開いた直後は読み上げません。',
    en: 'When the resting position changes, it is announced, as in “Slide 2 of 5”. Nothing is announced on load.',
  },
  {
    ja: 'いまの位置の点は、色だけでなく幅も変えています。',
    en: 'The dot for the current position changes its width as well as its color.',
  },
  {
    ja: '端でボタンが押せなくなるとき、フォーカスは反対側のボタンへ移ります。',
    en: 'When a button turns off at an end, focus moves to the opposite button.',
  },
  {
    ja: '「視差効果を減らす」を選んでいる人には、なめらかに流さず、すぐに切り替えます。',
    en: 'For people who ask for reduced motion, slides switch at once instead of gliding.',
  },
  {
    ja: '自動で送る機能はありません。読んでいる途中で動くと読めなくなるためです。',
    en: 'There is no autoplay. Content that moves while it is being read cannot be read.',
  },
]

const CODE = `import {
  Carousel,
  CarouselContent,
  CarouselMarkers,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
} from '@/components/ui/carousel'

<Carousel aria-label="Plans" perView={3}>
  <CarouselPrevious />
  <CarouselNext />
  <CarouselContent>
    {plans.map((plan) => (
      <CarouselSlide key={plan.id}>
        <PlanCard plan={plan} />
      </CarouselSlide>
    ))}
  </CarouselContent>
  <CarouselMarkers />
</Carousel>`

const JA_LABELS: CarouselLabels = {
  previous: '前へ',
  next: '次へ',
  slides: 'スライド',
  markers: 'スライドを選ぶ',
  slide: (position, total) => `${total} 枚中 ${position} 枚目`,
  goTo: (position) => `${position} 枚目へ`,
  status: (position, total) => `${total} 枚中 ${position} 枚目`,
  enterFullscreen: '全画面',
  exitFullscreen: '全画面を終える',
}

const ITEMS: Text[] = [
  { ja: 'スターター', en: 'Starter' },
  { ja: 'チーム', en: 'Team' },
  { ja: 'ビジネス', en: 'Business' },
  { ja: 'エンタープライズ', en: 'Enterprise' },
  { ja: '教育機関', en: 'Education' },
]

const DECK: { kicker: Text; title: Text; body: Text }[] = [
  {
    kicker: { ja: '四半期の振り返り', en: 'Quarterly review' },
    title: { ja: '2026 年 第 3 四半期の結果', en: 'Q3 2026 results' },
    body: {
      ja: '製品、伸び、次の四半期の計画',
      en: 'Product, growth and the plan for next quarter',
    },
  },
  {
    kicker: { ja: '売上', en: 'Revenue' },
    title: { ja: '前の四半期から 18% 増', en: '+18% from last quarter' },
    body: {
      ja: '新しい料金のプランが伸びを支えました',
      en: 'The new pricing plans carried the growth',
    },
  },
  {
    kicker: { ja: '次の四半期', en: 'Next quarter' },
    title: { ja: '第 4 四半期の計画', en: 'Plan for Q4' },
    body: {
      ja: '請求の作り直し、採用の遅れの解消、返答までの時間を半分に',
      en: 'Ship the new billing, close the hiring gap, cut response time in half',
    },
  },
]

function Sample({
  name,
  count = ITEMS.length,
  ...props
}: Omit<React.ComponentProps<typeof Carousel>, 'children' | 'aria-label'> & {
  name: Text
  count?: number
}) {
  const t = useT()
  const japanese = t({ ja: 'ja', en: 'en' }) === 'ja'
  return (
    <Carousel
      aria-label={t(name)}
      labels={japanese ? JA_LABELS : undefined}
      {...props}
    >
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent
        className={props.orientation === 'vertical' ? 'h-40' : undefined}
      >
        {ITEMS.slice(0, count).map((item) => (
          <CarouselSlide
            key={item.en}
            className={props.align === 'center' ? 'basis-4/5' : undefined}
          >
            <div className="flex h-40 items-center justify-center rounded-2xl bg-muted text-base font-medium">
              {t(item)}
            </div>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  )
}

export function CarouselGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'カルーセル', en: 'Carousel' }}
      lead={{
        ja: '同じ種類のものを、横に送りながら見せる部品です。動きはブラウザのスクロールで作ってあり、ライブラリは使っていません。',
        en: 'A component that shows items of one kind by moving sideways through them. It is built on the browser’s own scrolling, with no library.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '部品', en: 'Parts' }}
        lead={{
          ja: 'Carousel の中に、この順で書きます。',
          en: 'Write them inside Carousel in this order.',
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
        <figure className="flex min-w-0 flex-col gap-2">
          <Carousel
            aria-label={t({ ja: '資料', en: 'Slide deck' })}
            aspect="video"
            labels={t({ ja: 'ja', en: 'en' }) === 'ja' ? JA_LABELS : undefined}
          >
            <CarouselPrevious size="icon-lg" />
            <CarouselNext size="icon-lg" />
            <CarouselFullscreen size="icon-lg" />
            <CarouselContent>
              {DECK.map((slide) => (
                <CarouselSlide key={slide.title.en}>
                  <article className="@container flex flex-col justify-between gap-[3cqw] rounded-2xl border bg-card px-[max(3.5rem,6cqw)] py-[max(1.5rem,5cqw)] text-card-foreground">
                    <div className="flex flex-col gap-2">
                      <p className="text-[max(0.75rem,1.6cqw)] font-medium text-muted-foreground">
                        {t(slide.kicker)}
                      </p>
                      <h3 className="font-heading text-[max(1.25rem,4.5cqw)] leading-tight font-medium">
                        {t(slide.title)}
                      </h3>
                    </div>
                    <p className="text-[max(0.875rem,2.2cqw)] text-muted-foreground">
                      {t(slide.body)}
                    </p>
                  </article>
                </CarouselSlide>
              ))}
            </CarouselContent>
            <CarouselMarkers />
          </Carousel>
          <figcaption className="text-sm text-muted-foreground">
            {t({
              ja: '資料のように 1 枚を大きく見せる形。aspect="video" で 16:9 になり、右上のボタンで全画面にできます。中の字と余白は cqw(スライドの幅に対する割合)で書いて、画面の大きさに合わせて伸び縮みさせています。スライドの左側 3 分の 1 を押すと前へ、右側 3 分の 1 を押すと次へ送ります',
              en: 'One large slide at a time, like a slide deck. aspect="video" makes it 16:9, and the button in the top right corner opens it full screen. The text and spacing inside are written in cqw (a share of the slide width), so they grow and shrink with the screen. Pressing the left third of a slide goes back; the right third goes on',
            })}
          </figcaption>
        </figure>
        <div className="grid gap-8 sm:grid-cols-2">
          <figure className="flex min-w-0 flex-col gap-2">
            <Sample name={{ ja: '1 枚ずつ', en: 'One at a time' }} />
            <figcaption className="text-sm text-muted-foreground">
              {t({ ja: '1 枚ずつ(初めの形)', en: 'One at a time (default)' })}
            </figcaption>
          </figure>
          <figure className="flex min-w-0 flex-col gap-2">
            <Sample name={{ ja: '2 枚ずつ', en: 'Two per view' }} perView={2} />
            <figcaption className="text-sm text-muted-foreground">
              {t({ ja: 'perView={2}', en: 'perView={2}' })}
            </figcaption>
          </figure>
          <figure className="flex min-w-0 flex-col gap-2">
            <Sample
              name={{ ja: '隣を少し見せる', en: 'Peeking neighbours' }}
              align="center"
            />
            <figcaption className="text-sm text-muted-foreground">
              {t({
                ja: 'align="center" とスライドに basis-4/5',
                en: 'align="center" with basis-4/5 on the slides',
              })}
            </figcaption>
          </figure>
          <figure className="flex min-w-0 flex-col gap-2">
            <Sample name={{ ja: '端でつながる', en: 'Looping' }} loop />
            <figcaption className="text-sm text-muted-foreground">
              {t({ ja: 'loop', en: 'loop' })}
            </figcaption>
          </figure>
          <figure className="flex min-w-0 flex-col gap-2">
            <Sample
              name={{ ja: '縦に送る', en: 'Vertical' }}
              orientation="vertical"
            />
            <figcaption className="text-sm text-muted-foreground">
              {t({
                ja: 'orientation="vertical"',
                en: 'orientation="vertical"',
              })}
            </figcaption>
          </figure>
        </div>
      </DocSection>

      <DocSection title={{ ja: '指定', en: 'Options' }}>
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '働き', en: 'What it does' },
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
              label: 'Nielsen Norman Group — Designing Effective Carousels',
              href: 'https://www.nngroup.com/articles/designing-effective-carousels/',
            }}
            caption={{
              ja: '前後のボタンと点の両方を出し、あと何枚あるかが分かるようにします。',
              en: 'Show both the buttons and the dots, so that people can tell how many slides there are.',
            }}
          >
            <div className="w-64">
              <Sample name={{ ja: '料金プラン', en: 'Plans' }} count={3} />
            </div>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Nielsen Norman Group — Designing Effective Carousels',
              href: 'https://www.nngroup.com/articles/designing-effective-carousels/',
            }}
            caption={{
              ja: 'ボタンも点も無いと、続きがあることに気づけません。',
              en: 'With neither buttons nor dots, nobody notices that there is more.',
            }}
          >
            <div className="w-64">
              <Carousel
                aria-label={t({ ja: '続きに気づけない例', en: 'Hidden rest' })}
              >
                <CarouselContent>
                  {ITEMS.slice(0, 3).map((item) => (
                    <CarouselSlide key={item.en}>
                      <div className="flex h-40 items-center justify-center rounded-2xl bg-muted text-base font-medium">
                        {t(item)}
                      </div>
                    </CarouselSlide>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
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
