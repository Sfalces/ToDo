export interface Task {
  id: string
  title: string
  description: string
  completed: boolean
  isList?: boolean
  listItems?: { text: string; completed: boolean }[]
}

export const emptyTask: Task = { id: '', title: '', description: '', completed: false }
