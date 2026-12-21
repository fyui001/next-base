import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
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

type Direction = 'down' | 'up' | 'left' | 'right'

const WHEN: Text[] = [
  {
    ja: '電話の幅で、画面の下から出して短い操作や選択をしてもらうときに使います。指で下へ払うと閉じます。',
    en: 'Use a drawer on phones to slide a short task or a choice up from the bottom of the screen. A downward swipe closes it.',
  },
  {
    ja: 'パソコンの幅で詳細や長いフォームを出すなら Sheet、1〜2 項目の入力なら Dialog を使います。',
    en: 'On wide screens, use Sheet for details or a long form and Dialog for one or two fields.',
  },
  {
    ja: '開いているあいだ、後ろの画面は操作できません。',
    en: 'The page behind it cannot be used while it is open.',
  },
]

const DIRECTIONS: { direction: Direction; use: Text }[] = [
  {
    direction: 'down',
    use: {
      ja: '初めの値。下から出て、下へ払うと閉じます。電話の幅で使います',
      en: 'The default. Comes up from the bottom and closes with a downward swipe. For phones',
    },
  },
  {
    direction: 'right',
    use: {
      ja: '右から出ます。幅は 75%、sm より広い画面では 24rem です',
      en: 'Comes in from the right. 75% wide, 24rem from sm up',
    },
  },
  {
    direction: 'left',
    use: {
      ja: '左から出ます。電話の幅のナビゲーションに使えます',
      en: 'Comes in from the left. Suits navigation on phones',
    },
  },
  {
    direction: 'up',
    use: {
      ja: '上から出ます。通知の一覧のように、上に置くものに使います',
      en: 'Comes down from the top, for things that belong there such as a list of notifications',
    },
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Drawer',
    use: {
      ja: '全体。swipeDirection で出る向きを、showSwipeHandle で上の取っ手を、snapPoints で途中で止まる高さを決めます',
      en: 'The whole. swipeDirection sets where it comes from, showSwipeHandle adds the grip at the top, and snapPoints sets heights it rests at',
    },
  },
  {
    name: 'DrawerTrigger',
    use: {
      ja: '開くボタン。render に Button を渡します',
      en: 'The button that opens it. Pass a Button in render',
    },
  },
  {
    name: 'DrawerContent',
    use: {
      ja: '出てくる面。後ろを暗くする幕も一緒に出ます',
      en: 'The panel that slides in, with the backdrop behind it',
    },
  },
  {
    name: 'DrawerHeader / DrawerTitle / DrawerDescription',
    use: {
      ja: '見出しと説明。DrawerTitle は読み上げの名前、DrawerDescription は説明になります',
      en: 'The heading and description. DrawerTitle becomes the spoken name and DrawerDescription the description',
    },
  },
  {
    name: 'DrawerFooter / DrawerClose',
    use: {
      ja: '下のボタンの並び。DrawerClose は押すと閉じるボタンです',
      en: 'The row of buttons at the bottom. DrawerClose closes the drawer when pressed',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'DrawerTitle は、この面ですることを短く書きます(「1 日の目標」)。',
    en: 'DrawerTitle says briefly what the panel is for (“Daily goal”).',
  },
  {
    ja: '決めるボタンは動詞にし(「保存」)、閉じるボタンは「キャンセル」にします。',
    en: 'The confirming button is a verb (“Save”) and the closing one says “Cancel”.',
  },
]

const A11Y: Text[] = [
  {
    ja: '開くとフォーカスが面の中に移り、Tab は面の中を回ります。Esc か外側を押すと閉じ、フォーカスは開いたボタンに戻ります。',
    en: 'When it opens, focus moves inside and Tab stays within it. Esc or a press outside closes it, and focus goes back to the button that opened it.',
  },
  {
    ja: '面は dialog として読み上げられ、DrawerTitle が名前、DrawerDescription が説明になります。DrawerTitle は必ず置きます。',
    en: 'The panel is announced as a dialog, with DrawerTitle as its name and DrawerDescription as its description. Always include a DrawerTitle.',
  },
  {
    ja: '払って閉じられない人のために、DrawerClose のボタンを必ず置きます。取っ手は飾りで、読み上げには伝わりません。',
    en: 'Always include a DrawerClose button for people who cannot swipe. The grip is decoration and is hidden from screen readers.',
  },
]

const CODE = `import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'

<Drawer showSwipeHandle>
  <DrawerTrigger render={<Button variant="outline">Set goal</Button>} />
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Daily goal</DrawerTitle>
      <DrawerDescription>Set how many steps to walk a day.</DrawerDescription>
    </DrawerHeader>
    <GoalPicker />
    <DrawerFooter>
      <Button onClick={save}>Save</Button>
      <DrawerClose render={<Button variant="outline">Cancel</Button>} />
    </DrawerFooter>
  </DrawerContent>
</Drawer>`

function GoalDrawer({
  direction,
  trigger,
  withClose,
  withHandle,
}: {
  direction: Direction
  trigger: string
  withClose: boolean
  withHandle: boolean
}) {
  const t = useT()
  return (
    <Drawer swipeDirection={direction} showSwipeHandle={withHandle}>
      <DrawerTrigger render={<Button variant="outline">{trigger}</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t({ ja: '1 日の目標', en: 'Daily goal' })}</DrawerTitle>
          <DrawerDescription>
            {t({
              ja: '1 日に歩く歩数を決めます。',
              en: 'Set how many steps to walk a day.',
            })}
          </DrawerDescription>
        </DrawerHeader>
        <p className="p-4 text-center text-4xl font-medium tabular-nums">
          8,000
        </p>
        <DrawerFooter>
          <Button>{t({ ja: '保存', en: 'Save' })}</Button>
          {withClose && (
            <DrawerClose
              render={
                <Button variant="outline">
                  {t({ ja: 'キャンセル', en: 'Cancel' })}
                </Button>
              }
            />
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export function DrawerGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ドロワー', en: 'Drawer' }}
      lead={{
        ja: '画面の端から出てきて、払うと閉じる面です。動きは Base UI の Drawer です。',
        en: 'A panel that slides in from an edge of the screen and closes with a swipe. The behavior is Base UI’s Drawer.',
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

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <DocTable
          head={[
            { ja: 'swipeDirection', en: 'swipeDirection' },
            { ja: '使いどころ', en: 'Use' },
            { ja: '見本', en: 'Example' },
          ]}
        >
          {DIRECTIONS.map((item) => (
            <tr key={item.direction}>
              <td>
                <TokenName>{item.direction}</TokenName>
              </td>
              <td>{t(item.use)}</td>
              <td>
                <GoalDrawer
                  direction={item.direction}
                  trigger={t({ ja: '開く', en: 'Open' })}
                  withClose
                  withHandle={false}
                />
              </td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'Nielsen Norman Group — Bottom Sheets',
              href: 'https://www.nngroup.com/articles/bottom-sheet/',
            }}
            caption={{
              ja: '払えば閉じられることを知らない人のために、閉じるボタンを置きます。',
              en: 'Add a close button for people who do not know they can swipe it away.',
            }}
          >
            <GoalDrawer
              direction="down"
              trigger={t({ ja: '目標を決める', en: 'Set goal' })}
              withClose
              withHandle
            />
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Nielsen Norman Group — Bottom Sheets',
              href: 'https://www.nngroup.com/articles/bottom-sheet/',
            }}
            caption={{
              ja: '閉じるボタンが無いと、払う操作を知らない人は閉じ方が分かりません。',
              en: 'Without a close button, people who do not know the swipe cannot find a way out.',
            }}
          >
            <GoalDrawer
              direction="down"
              trigger={t({ ja: '目標を決める', en: 'Set goal' })}
              withClose={false}
              withHandle={false}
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
