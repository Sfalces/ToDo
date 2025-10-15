import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ToDoController } from '../ToDo.controller'
import { cleanup } from '@testing-library/react'

describe('ToDoController', () => {
  beforeEach(() => {
    localStorage.clear()
    cleanup()
  })

  it('renders the title "My ToDo List"', () => {
    render(<ToDoController />)
    const title = screen.getByText('My ToDo List')
    expect(title).toBeInTheDocument()
  })

  it('creates a simple task (non-list)', async () => {
    render(<ToDoController />)

    const titleInput = screen.getByPlaceholderText('Title') as HTMLInputElement
    const descriptionTextarea = screen.getByPlaceholderText(
      'Describe the task',
    ) as HTMLTextAreaElement
    const submitButton = screen.getByRole('button', { name: /add task/i })

    await userEvent.type(titleInput, 'My Task')
    await userEvent.type(descriptionTextarea, 'Task description')
    await userEvent.click(submitButton)

    expect(screen.getByText('My Task')).toBeInTheDocument()
    expect(screen.getByText('Task description')).toBeInTheDocument()
  })

  it('creates 2 simple tasks (non-list) and deletes one', async () => {
    render(<ToDoController />)

    const titleInput = screen.getByPlaceholderText('Title') as HTMLInputElement
    const descriptionTextarea = screen.getByPlaceholderText(
      'Describe the task',
    ) as HTMLTextAreaElement
    const submitButton = screen.getByRole('button', { name: /add task/i })

    await userEvent.type(titleInput, 'Task One')
    await userEvent.type(descriptionTextarea, 'First description')
    await userEvent.click(submitButton)

    await userEvent.type(titleInput, 'Task Two')
    await userEvent.type(descriptionTextarea, 'Second description')
    await userEvent.click(submitButton)

    const taskOneCard = screen.getByTestId('Task One')
    const taskTwoCard = screen.getByTestId('Task Two')

    expect(taskOneCard).toBeInTheDocument()
    expect(taskTwoCard).toBeInTheDocument()

    const deleteButton = within(taskTwoCard).getByRole('button', { name: /delete/i })
    expect(deleteButton).toBeInTheDocument()
    await userEvent.click(deleteButton)

    await waitFor(
      () => {
        expect(screen.queryByTestId('Task Two')).not.toBeInTheDocument()
      },
      { timeout: 1500 },
    )

    expect(screen.queryByTestId('Task Two')).not.toBeInTheDocument()
    expect(screen.getByTestId('Task One')).toBeInTheDocument()
  })

  it('creates a list task', async () => {
    render(<ToDoController />)

    const titleInput = screen.getByPlaceholderText('Title') as HTMLInputElement
    const descriptionTextarea = screen.getByPlaceholderText(
      'Describe the task',
    ) as HTMLTextAreaElement
    const submitButton = screen.getByRole('button', { name: /add task/i })
    const listCheckbox = screen.getByRole('checkbox', { name: /list/i }) as HTMLInputElement

    await userEvent.type(titleInput, 'Shopping List')
    await userEvent.click(listCheckbox)
    await userEvent.type(descriptionTextarea, 'Pan\nLeche\nHuevos')
    await userEvent.click(submitButton)

    const listItems = screen.getAllByRole('listitem')
    expect(listItems).toHaveLength(3)
    expect(listItems[0]).toHaveTextContent('Pan')
    expect(listItems[1]).toHaveTextContent('Leche')
    expect(listItems[2]).toHaveTextContent('Huevos')
  })

  it('complete a list of tasks', async () => {
    render(<ToDoController />)

    const titleInput = screen.getByPlaceholderText('Title') as HTMLInputElement
    const descriptionTextarea = screen.getByPlaceholderText(
      'Describe the task',
    ) as HTMLTextAreaElement
    const submitButton = screen.getByRole('button', { name: /add task/i })
    const listCheckbox = screen.getByRole('checkbox', { name: /list/i }) as HTMLInputElement

    await userEvent.type(titleInput, 'Shopping List')
    await userEvent.click(listCheckbox)
    await userEvent.type(descriptionTextarea, 'Pan\nLeche')
    await userEvent.click(submitButton)

    const listItems = screen.getAllByRole('listitem')
    expect(listItems[0]).toHaveTextContent('Pan')
    expect(listItems[1]).toHaveTextContent('Leche')

    const task1 = screen.getByText('Pan')
    const task2 = screen.getByText('Leche')

    await userEvent.click(task1)
    await userEvent.click(task2)
    const card = screen.getByTestId('Shopping List')
    await waitFor(() => screen.findByText(/✔ Completed/i))

    expect(await within(card).findByText(/✔ Completed/i)).toBeInTheDocument()
  })
})
