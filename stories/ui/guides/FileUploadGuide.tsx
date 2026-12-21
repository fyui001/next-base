import { FileUpload } from '@/components/ui/file-upload'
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

function sample(name: string, size: number, type: string) {
  return new File([new Uint8Array(size)], name, { type })
}

const WHEN: Text[] = [
  {
    ja: '書類や画像を送る画面で、利用者の手元のファイルを選んでもらうときに使います。',
    en: 'Use it where people send documents or images, to pick files from their own device.',
  },
  {
    ja: '置き場の全体がラベルになっていて、押しても、ファイルを引きずって置いても選べます。',
    en: 'The whole drop area is a label, so pressing it or dragging files onto it both work.',
  },
  {
    ja: '送ったあとの進み具合を見せるのはこの部品の役目ではありません。送信中の表示は画面の側で出します。',
    en: 'Showing upload progress is not this component’s job; the screen shows that while sending.',
  },
]

const PROPS: { name: string; use: Text }[] = [
  {
    name: 'value / onValueChange',
    use: {
      ja: '選んだファイルの配列(File[])。defaultValue でも始められます',
      en: 'The chosen files as File[]. defaultValue also works',
    },
  },
  {
    name: 'accept',
    use: {
      ja: '受け付ける種類。input の accept と同じ書き方(image/*、.pdf など)で、置いたファイルにも同じ判定をします',
      en: 'The accepted types, written as for the input’s accept (image/*, .pdf …). Dropped files are checked the same way',
    },
  },
  {
    name: 'multiple',
    use: {
      ja: '複数を選べるようにします。無いときは、選び直すと前のファイルと入れ替わります',
      en: 'Allows several files. Without it, a new choice replaces the earlier file',
    },
  },
  {
    name: 'maxSize',
    use: {
      ja: '1 ファイルの上限(バイト)。超えたファイルは理由と一緒に別の一覧に出ます',
      en: 'The size limit for one file, in bytes. Files over it are listed apart with the reason',
    },
  },
  {
    name: 'labels',
    use: {
      ja: '置き場の文、補足、一覧の名前、外すボタンの名前、断った理由、大きさの書き方',
      en: 'The prompt, the hint, the list names, the remove button name, the rejection reasons and the size format',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'focus-visible',
    look: {
      ja: 'Tab で移ると、置き場に輪が出ます。Enter か Space でファイルを選ぶ窓が開きます',
      en: 'Reached with Tab, the drop area gets a ring. Enter or Space opens the file chooser',
    },
  },
  {
    name: 'data-dragging',
    look: {
      ja: 'ファイルを引きずって上に来ると、枠と背景の色が変わります',
      en: 'While files are dragged over it, the border and background change',
    },
  },
  {
    name: 'disabled',
    look: {
      ja: '全体が薄くなり、選ぶことも置くこともできません',
      en: 'Everything fades; nothing can be chosen or dropped',
    },
  },
  {
    name: 'aria-invalid',
    look: {
      ja: '置き場の枠が destructive の色になります',
      en: 'The drop area’s border takes the destructive color',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '置き場の文は、何をすればよいかを書きます(「ここにファイルを置くか、選んでください」)。',
    en: 'The prompt says what to do: “Drop files here or choose files”.',
  },
  {
    ja: '受け付ける種類と上限は hint で先に伝えます。断ってから知らせるより親切です。',
    en: 'Say the accepted types and the limit up front in hint; it is kinder than refusing afterwards.',
  },
  {
    ja: '断った理由は、直し方が分かる言葉にします(「5 MB を超えています」)。',
    en: 'Write rejection reasons so the fix is clear: “Larger than 5 MB”.',
  },
]

const A11Y: Text[] = [
  {
    ja: '中身は本物の <input type="file"> で、見た目だけ隠しています。Tab で止まり、読み上げではファイルの選択欄として伝わります。',
    en: 'Inside is a real <input type="file">, hidden only visually. Tab stops on it, and screen readers announce it as a file chooser.',
  },
  {
    ja: '補足の文は名前に混ぜず、説明(aria-describedby)として読まれます。',
    en: 'The hint is read as the description (aria-describedby), not mixed into the name.',
  },
  {
    ja: '外すボタンにはファイル名入りの名前が付きます。外したあとは置き場に戻ります。',
    en: 'Each remove button is named with the file name. After removing, focus returns to the drop area.',
  },
  {
    ja: '断ったファイルは、理由と一緒に読み上げの知らせ(aria-live)でも伝えます。',
    en: 'Rejected files and their reasons are also announced through a live region.',
  },
  {
    ja: '長いファイル名は途中で切りますが、拡張子は残し、全体は title と読み上げで分かります。',
    en: 'A long file name is cut short but keeps its extension; the full name is in title and is read out.',
  },
]

const CODE = `import { FileUpload } from '@/components/ui/file-upload'

<FileUpload
  value={files}
  onValueChange={setFiles}
  accept="image/*,.pdf"
  multiple
  maxSize={5 * 1024 * 1024}
  labels={{ hint: 'PNG, JPEG or PDF, up to 5 MB each' }}
/>`

export function FileUploadGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ファイルの選択', en: 'File upload' }}
      lead={{
        ja: 'ファイルを選ぶか置いて、送る前の一覧にする部品です。部品も動きも next-base が書いています。',
        en: 'A component for choosing or dropping files and listing them before they are sent. next-base writes both the behavior and the look.',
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
        <div className="grid gap-6 sm:grid-cols-2">
          <FileUpload
            multiple
            labels={{
              prompt: t({
                ja: 'ここにファイルを置くか、選んでください',
                en: 'Drop files here or choose files',
              }),
              hint: t({ ja: '複数を選べます', en: 'You can choose several' }),
            }}
            defaultValue={[
              sample('invoice-2026-12.pdf', 240 * 1024, 'application/pdf'),
            ]}
          />
          <FileUpload
            accept="image/*"
            labels={{
              prompt: t({
                ja: '写真を 1 枚選んでください',
                en: 'Choose one photo',
              }),
              hint: t({ ja: '画像だけ', en: 'Images only' }),
            }}
          />
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="grid gap-6 sm:grid-cols-2">
          <FileUpload
            disabled
            labels={{ prompt: t({ ja: '使えない', en: 'Disabled' }) }}
          />
          <FileUpload
            aria-invalid
            labels={{ prompt: t({ ja: 'エラー', en: 'Invalid' }) }}
          />
        </div>
        <DocTable
          head={[
            { ja: '属性', en: 'Attribute' },
            { ja: '見た目', en: 'Look' },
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
            source={{
              label: 'Carbon Design System — File uploader',
              href: 'https://carbondesignsystem.com/components/file-uploader/usage/',
            }}
            caption={{
              ja: '受け付ける種類と大きさの上限を書きます。',
              en: 'State the accepted file types and the size limit.',
            }}
          >
            <FileUpload
              accept=".pdf"
              maxSize={5 * 1024 * 1024}
              className="w-64"
              labels={{
                prompt: t({ ja: 'PDF を選ぶ', en: 'Choose a PDF' }),
                hint: t({ ja: '5 MB まで', en: 'Up to 5 MB' }),
              }}
            />
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Carbon Design System — File uploader',
              href: 'https://carbondesignsystem.com/components/file-uploader/usage/',
            }}
            caption={{
              ja: '種類や大きさの条件が書かれていないと、何を選べばよいか分かりません。',
              en: 'Without the file types and size limit stated, people cannot tell what they may choose.',
            }}
          >
            <FileUpload
              accept=".pdf"
              className="w-64"
              labels={{
                prompt: t({ ja: 'ファイルを選ぶ', en: 'Choose a file' }),
              }}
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
