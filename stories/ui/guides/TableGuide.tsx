import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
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

type Invoice = { id: string; customer: Text; status: Text; amount: string }

const INVOICES: Invoice[] = [
  {
    id: 'INV-001',
    customer: { ja: '青葉商店', en: 'Aoba Store' },
    status: { ja: '支払い済み', en: 'Paid' },
    amount: '25,000',
  },
  {
    id: 'INV-002',
    customer: { ja: '北山工業', en: 'Kitayama Works' },
    status: { ja: '確認中', en: 'Pending' },
    amount: '8,400',
  },
  {
    id: 'INV-003',
    customer: { ja: '南風書房', en: 'Minamikaze Books' },
    status: { ja: '未払い', en: 'Unpaid' },
    amount: '132,000',
  },
]

const CHOICE: { name: string; when: Text; has: Text }[] = [
  {
    name: 'Table',
    when: {
      ja: '行が少なく、全部を一度に見せる表',
      en: 'A table with few rows that shows everything at once',
    },
    has: {
      ja: '見た目だけです。並べ替えもページ送りもありません',
      en: 'Appearance only. No sorting and no paging',
    },
  },
  {
    name: 'DataTable',
    when: {
      ja: '件数が多く、並べ替え・ページ送り・列の出し分けが要る一覧',
      en: 'A long list that needs sorting, paging or a choice of columns',
    },
    has: {
      ja: '並べ替えの見出し、ページ送りと 1 ページの件数、列の出し分け、行のクリック、読み込み中と 0 件の表示',
      en: 'Sortable headers, paging and page size, column visibility, row click, loading and empty states',
    },
  },
]

const PARTS: { name: string; role: Text }[] = [
  {
    name: 'Table',
    role: {
      ja: 'table と、それを囲む横スクロールの入れ物。入れ物のクラスは containerClassName で渡します',
      en: 'The table and the horizontally scrolling container around it. containerClassName styles the container',
    },
  },
  {
    name: 'TableHeader',
    role: { ja: '見出しの行を入れる thead', en: 'The thead for header rows' },
  },
  {
    name: 'TableBody',
    role: { ja: 'データの行を入れる tbody', en: 'The tbody for data rows' },
  },
  {
    name: 'TableFooter',
    role: {
      ja: '合計などを入れる tfoot',
      en: 'The tfoot for totals and the like',
    },
  },
  {
    name: 'TableRow',
    role: {
      ja: '1 行。data-state="selected" を付けると、選択中の地の色になります',
      en: 'One row. data-state="selected" gives it the selected fill',
    },
  },
  {
    name: 'TableHead',
    role: { ja: '見出しのセル(th)', en: 'A header cell (th)' },
  },
  {
    name: 'TableCell',
    role: { ja: 'データのセル(td)', en: 'A data cell (td)' },
  },
  {
    name: 'TableCaption',
    role: {
      ja: '表の名前(caption)。表の下に出ます',
      en: 'The name of the table (caption). It is shown below the table',
    },
  },
]

const WHEN: Text[] = [
  {
    ja: '同じ項目を持つものを行に並べ、見比べるときに使います。',
    en: 'Use a table to list items that share the same fields in rows and compare them.',
  },
  {
    ja: '並べ替え・ページ送り・列の出し分けが要る一覧には、components/common/DataTable.tsx の DataTable を使います。',
    en: 'For a list that needs sorting, paging or a choice of columns, use DataTable from components/common/DataTable.tsx.',
  },
  {
    ja: '配置をそろえるためだけに表を使いません。',
    en: 'Do not use a table only to line things up.',
  },
  {
    ja: '1 つのものの内容と操作をまとめて見せるときは Card を使います。',
    en: 'Use Card to show the content and actions of a single item together.',
  },
]

const DATA_TABLE: Text[] = [
  {
    ja: 'columns と data は必ず渡します。列は DataTableColumnDef<TData>[] で書きます。',
    en: 'columns and data are required. Write the columns as DataTableColumnDef<TData>[].',
  },
  {
    ja: '並べ替え: 列の meta.sortingField と onSortChange の両方があると、その見出しがボタンになります。今の並びは sortState で渡します。',
    en: 'Sorting: a header becomes a button when the column has meta.sortingField and onSortChange is given. Pass the current order in sortState.',
  },
  {
    ja: 'ページ送り: pagination と onPageChange を渡すと下の段が出ます。onPageSizeChange も渡すと、1 ページの件数を選べます。',
    en: 'Paging: the footer appears when pagination and onPageChange are given. Adding onPageSizeChange lets people choose the page size.',
  },
  {
    ja: '並べ替えとページ送りは DataTable の中では行いません。onSortChange と onPageChange で受け取り、呼ぶ側がデータを取り直して data に渡します。',
    en: 'DataTable does not sort or page the rows itself. Handle onSortChange and onPageChange, fetch the rows again and pass them as data.',
  },
  {
    ja: '列の出し分け: columnPicker を付けると、列を選ぶメニューが出ます。メニューの名前は列の header です。外せない列には meta.hideable: false、初めは隠す列には meta.defaultHidden: true を付けます。storageKey も渡すと、選んだ結果が localStorage に残ります。',
    en: 'Column visibility: columnPicker adds a menu for choosing columns, named by each column’s header. Give a column that must stay meta.hideable: false, and one hidden at first meta.defaultHidden: true. With storageKey the choice is kept in localStorage.',
  },
  {
    ja: '行から詳しい画面へ移るときは、行そのものを押せるようにせず、名前などのセルに Link を置きます。行をボタンにすると、表の行として読まれなくなるためです。',
    en: 'To open a detail screen from a row, put a Link in a cell such as the name, rather than making the row pressable. A row turned into a button is no longer read as a table row.',
  },
  {
    ja: 'loading を true にすると、1 秒たってから各セルが骨組み(Skeleton)に替わります。1 秒より早く終われば何も出ません。行がまだ無いときは骨組みの行が出ます。',
    en: 'With loading true, each cell turns into a skeleton after one second; a load that ends sooner shows nothing. When there are no rows yet, skeleton rows are shown.',
  },
  {
    ja: 'data が空のときは empty に渡した部品(Empty)が表の場所に出ます。渡さなければ labels.empty の文が出ます。決まりは Patterns/States のページです。',
    en: 'When data is empty, the element passed in empty (an Empty) takes the table’s place; without it, the text in labels.empty is shown. The rules are on the Patterns/States page.',
  },
  {
    ja: 'title と headerActions は表の上の段に、trackBy は行の key に使われます。',
    en: 'title and headerActions go in the area above the table, and trackBy gives each row its key.',
  },
  {
    ja: '列の meta には、ほかに truncate(長い字を省く)、sticky(左に固定)、minWidthPx、stickyOffsetPx があります。',
    en: 'Column meta also takes truncate (shorten long text), sticky (pin to the left), minWidthPx and stickyOffsetPx.',
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しは名詞で短く書きます。',
    en: 'Write headers as short nouns.',
  },
  {
    ja: '1 つの列の中では、書き方と単位をそろえます。',
    en: 'Within one column, keep the format and the unit the same.',
  },
  {
    ja: 'TableCaption には、何の表かを 1 文で書きます。',
    en: 'In TableCaption, say what the table is in one sentence.',
  },
  {
    ja: 'DataTable の labels.empty には、0 件であることを文で書きます。',
    en: 'In DataTable’s labels.empty, say in a sentence that there is nothing to show.',
  },
  {
    ja: 'DataTable が出す言葉(読み込み中、件数、ページ送り、列のメニュー)は初めは英語です。画面の言葉で labels に渡します。',
    en: 'The words DataTable shows (loading, the count, paging, the column menu) are English by default. Pass the screen’s language in labels.',
  },
]

const A11Y: Text[] = [
  {
    ja: '部品は table・thead・tbody・tfoot・tr・th・td・caption をそのまま出します。見出しのセルには TableHead を使います。',
    en: 'The parts render table, thead, tbody, tfoot, tr, th, td and caption as they are. Use TableHead for header cells.',
  },
  {
    ja: 'TableCaption を置くと、その文が表の名前として読まれます。',
    en: 'With a TableCaption, its text is read as the name of the table.',
  },
  {
    ja: 'セルの字は折り返しません。入りきらない表は、入れ物の中で横にスクロールします。',
    en: 'Cell text does not wrap. A table that does not fit scrolls sideways inside its container.',
  },
  {
    ja: '行の中にアイコンだけのボタンを置くときは、aria-label で名前を付けます。',
    en: 'Give an icon-only button inside a row a name with aria-label.',
  },
  {
    ja: 'DataTable の並べ替えられる見出しには aria-sort が付き、今の並びの向きが読まれます。',
    en: 'In DataTable, sortable headers carry aria-sort, so the current direction is read out.',
  },
]

const CODE = `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

<Table>
  <TableCaption>Invoices issued this month.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {invoices.map((invoice) => (
      <TableRow key={invoice.id}>
        <TableCell>{invoice.id}</TableCell>
        <TableCell className="text-right tabular-nums">
          {invoice.amount}
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`

const DATA_TABLE_CODE = `import DataTable, {
  type DataTableColumnDef,
} from '@/components/common/DataTable'

const columns: DataTableColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    meta: { sortingField: 'name', hideable: false },
  },
  { accessorKey: 'email', header: 'Email', meta: { truncate: true } },
]

<DataTable
  title="Users"
  columns={columns}
  data={users}
  trackBy="id"
  loading={loading}
  sortState={sortState}
  onSortChange={onSortChange}
  pagination={pagination}
  onPageChange={onPageChange}
  onPageSizeChange={onPageSizeChange}
  columnPicker
  storageKey="users"
  labels={{ empty: 'No users match your search.' }}
/>`

export function TableGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '表', en: 'Table' }}
      lead={{
        ja: '同じ項目を持つものを行に並べて、見比べるための部品です。',
        en: 'Rows of items that share the same fields, laid out for comparison.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{
          ja: 'Table と DataTable の使い分け',
          en: 'Table or DataTable',
        }}
        lead={{
          ja: 'DataTable は、Table と Card を組み合わせて作った一覧用の部品です。見本は Common / DataTable にあります。',
          en: 'DataTable is a list component built from Table and Card. See Common / DataTable for a sample.',
        }}
      >
        <DocTable
          head={[
            { ja: '部品', en: 'Component' },
            { ja: '向いている場面', en: 'Suited to' },
            { ja: '持っているもの', en: 'Provides' },
          ]}
        >
          {CHOICE.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
              </td>
              <td>{t(item.when)}</td>
              <td>{t(item.has)}</td>
            </tr>
          ))}
        </DocTable>
        <Rules items={DATA_TABLE} />
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
        <Table>
          <TableCaption>
            {t({
              ja: '今月に出した請求書です。',
              en: 'Invoices issued this month.',
            })}
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>{t({ ja: '請求書', en: 'Invoice' })}</TableHead>
              <TableHead>{t({ ja: '取引先', en: 'Customer' })}</TableHead>
              <TableHead>{t({ ja: '状態', en: 'Status' })}</TableHead>
              <TableHead className="text-right">
                {t({ ja: '金額(円)', en: 'Amount (JPY)' })}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {INVOICES.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>{t(invoice.customer)}</TableCell>
                <TableCell>{t(invoice.status)}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {invoice.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>
                {t({ ja: '合計', en: 'Total' })}
              </TableCell>
              <TableCell className="text-right tabular-nums">165,400</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
        <DocTable
          head={[
            { ja: '部品', en: 'Part' },
            { ja: '役割', en: 'Role' },
          ]}
        >
          {PARTS.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
              </td>
              <td>{t(item.role)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '数は右に揃えます。',
              en: 'Align numbers to the right.',
            }}
            source={{
              label: 'GOV.UK Design System — Table',
              href: 'https://design-system.service.gov.uk/components/table/',
            }}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t({ ja: '品名', en: 'Item' })}</TableHead>
                  <TableHead className="text-right">
                    {t({ ja: '数量', en: 'Quantity' })}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{t({ ja: 'ノート', en: 'Notebook' })}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    1,200
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>{t({ ja: '鉛筆', en: 'Pencil' })}</TableCell>
                  <TableCell className="text-right tabular-nums">85</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '数を左にそろえると、桁の違いが見比べにくくなります。',
              en: 'Left-aligned numbers make it hard to compare their size.',
            }}
            source={{
              label: 'GOV.UK Design System — Table',
              href: 'https://design-system.service.gov.uk/components/table/',
            }}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t({ ja: '商品', en: 'Product' })}</TableHead>
                  <TableHead>{t({ ja: '個数', en: 'Count' })}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{t({ ja: '消しゴム', en: 'Eraser' })}</TableCell>
                  <TableCell>1,200</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>{t({ ja: '定規', en: 'Ruler' })}</TableCell>
                  <TableCell>85</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '補助の操作は ghost にします。',
              en: 'Use ghost buttons for supplementary actions.',
            }}
            source={{
              label: 'Carbon Design System — Button usage',
              href: 'https://carbondesignsystem.com/components/button/usage/',
            }}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t({ ja: '名前', en: 'Name' })}</TableHead>
                  <TableHead className="text-right">
                    {t({ ja: '操作', en: 'Actions' })}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    {t({ ja: '山田 太郎', en: 'Taro Yamada' })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      {t({ ja: '編集', en: 'Edit' })}
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    {t({ ja: '佐藤 花子', en: 'Hanako Sato' })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      {t({ ja: '編集', en: 'Edit' })}
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '行ごとに主な操作のボタンを置くと、どの行も同じ強さで目を引きます。',
              en: 'A primary button on every row makes every row pull the eye equally.',
            }}
            source={{
              label: 'Carbon Design System — Button usage',
              href: 'https://carbondesignsystem.com/components/button/usage/',
            }}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t({ ja: '氏名', en: 'Full name' })}</TableHead>
                  <TableHead className="text-right">
                    {t({ ja: '変更', en: 'Change' })}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    {t({ ja: '鈴木 一郎', en: 'Ichiro Suzuki' })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm">{t({ ja: '編集', en: 'Edit' })}</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    {t({ ja: '高橋 次郎', en: 'Jiro Takahashi' })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm">{t({ ja: '編集', en: 'Edit' })}</Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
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
        <Code>{DATA_TABLE_CODE}</Code>
      </DocSection>
    </DocPage>
  )
}
