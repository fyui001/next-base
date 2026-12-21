import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'
import { QuestionnaireGuide } from './guides/QuestionnaireGuide'

const meta = {
  title: 'UI/Questionnaire',
  component: Questionnaire,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Questionnaire>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <QuestionnaireGuide />,
}

const submitted = fn()

export const Default: Story = {
  render: () => (
    <Questionnaire
      shortcuts="letters"
      className="mx-auto max-w-lg"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        submitted({
          role: data.get('role'),
          tools: data.getAll('tools'),
          note: data.get('note'),
        })
      }}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="role" required>
        <QuestionnaireTitle>What is your role?</QuestionnaireTitle>
        <QuestionnaireDescription>
          We use it to choose the first examples.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="design">
            Design
            <QuestionnaireChoiceDescription>
              Screens, flows and visuals
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="engineering">
            Engineering
            <QuestionnaireChoiceDescription>
              Code, tests and releases
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="other">
            Something else
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>Choose one answer.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="tools" multiple>
        <QuestionnaireTitle>Which tools do you use?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="figma">Figma</QuestionnaireChoice>
          <QuestionnaireChoice value="storybook">Storybook</QuestionnaireChoice>
          <QuestionnaireChoice value="github">GitHub</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="note">
        <QuestionnaireTitle>Anything else?</QuestionnaireTitle>
        <QuestionnaireInput
          placeholder="Optional"
          aria-label="Anything else?"
        />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
  play: async ({ canvasElement }) => {
    submitted.mockClear()
    const canvas = within(canvasElement)
    const progress = canvas.getByRole('progressbar', {
      name: 'Questionnaire progress',
    })
    await expect(progress).toHaveTextContent('Question 1 of 3')

    const design = canvas.getByRole('radio', { name: /Design/ })
    design.focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(
      canvas.getByRole('radio', { name: /Engineering/ }),
    ).toHaveFocus()
    await userEvent.keyboard('c')
    await expect(
      canvas.getByRole('radio', { name: /Something else/ }),
    ).toBeChecked()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(progress).toHaveTextContent('Question 2 of 3'))

    canvas.getByRole('checkbox', { name: 'Figma' }).focus()
    await userEvent.keyboard('ab')
    await expect(canvas.getByRole('checkbox', { name: 'Figma' })).toBeChecked()
    await expect(
      canvas.getByRole('checkbox', { name: 'Storybook' }),
    ).toBeChecked()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(progress).toHaveTextContent('Question 3 of 3'))

    const note = canvas.getByRole('textbox', { name: 'Anything else?' })
    await userEvent.tab()
    await expect(note).toHaveFocus()
    await userEvent.keyboard('Thanks')
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Send answers' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(submitted).toHaveBeenCalledWith(
        expect.objectContaining({
          role: 'other',
          tools: ['figma', 'storybook'],
        }),
      ),
    )
  },
}

export const Required: Story = {
  render: () => (
    <Questionnaire
      className="mx-auto max-w-lg"
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="size" required>
        <QuestionnaireTitle>How big is your team?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="small">1–10</QuestionnaireChoice>
          <QuestionnaireChoice value="large">More than 10</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>Choose one answer.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="when">
        <QuestionnaireTitle>When do you start?</QuestionnaireTitle>
        <QuestionnaireInput type="date" aria-label="When do you start?" />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const next = canvas.getByRole('button', { name: 'Next' })
    next.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(canvas.getByText('Choose one answer.')).toBeVisible(),
    )
    await expect(canvas.getByRole('progressbar')).toHaveTextContent(
      'Question 1 of 2',
    )
  },
}

export const Japanese: Story = {
  render: () => (
    <Questionnaire
      shortcuts="numbers"
      className="mx-auto max-w-lg"
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireProgress
        labels={{
          progress: 'アンケートの進み具合',
          status: (current, total) => `${total} 問中 ${current} 問目`,
        }}
      />
      <QuestionnaireItem name="frequency" required>
        <QuestionnaireTitle>どのくらい使いますか</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="daily">毎日</QuestionnaireChoice>
          <QuestionnaireChoice value="weekly">週に数回</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="reason">
        <QuestionnaireTitle>使う理由を教えてください</QuestionnaireTitle>
        <QuestionnaireInput aria-label="使う理由" />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious>戻る</QuestionnairePrevious>
        <QuestionnaireSkip>飛ばす</QuestionnaireSkip>
        <QuestionnaireNext>次へ</QuestionnaireNext>
        <QuestionnaireSubmit>回答を送る</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const progress = canvas.getByRole('progressbar', {
      name: 'アンケートの進み具合',
    })
    await expect(progress).toHaveTextContent('2 問中 1 問目')
    await expect(progress).toHaveAttribute('aria-valuetext', '2 問中 1 問目')
    canvas.getByRole('radio', { name: /毎日/ }).focus()
    await userEvent.keyboard('2')
    await expect(canvas.getByRole('radio', { name: /週に数回/ })).toBeChecked()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(progress).toHaveTextContent('2 問中 2 問目'))
    await expect(canvas.getByRole('button', { name: '戻る' })).toBeVisible()
  },
}
