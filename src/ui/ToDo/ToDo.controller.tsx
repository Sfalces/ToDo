import { useEffect, useState } from 'react'
import { emptyTask, type Task } from '../../core/domain/Task'
import { ToDo } from './ToDo'
import toast from 'react-hot-toast'

export const ToDoController = () => {
  const initialToDo = () => {
    const localStorageToDo = localStorage.getItem('tasks')
    return localStorageToDo ? JSON.parse(localStorageToDo) : []
  }
  const [tasks, setTasks] = useState<Task[]>(initialToDo)
  const [task, setTask] = useState<Task>(emptyTask)
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task: Task) => {
    setTasks([...tasks, task])
    toast('Task added', {
      icon: '✅',
      style: {
        background: '#10b981',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        fontWeight: 600,
      },
      position: 'top-center',
    })
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
    toast('Task deleted', {
      icon: '🗑️',
      style: {
        background: '#ef4444',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        fontWeight: 600,
      },
      position: 'top-center',
    })
  }

  const startEdit = (taskToEdit: Task) => {
    setTask(taskToEdit)
    setEditingId(taskToEdit.id)
  }

  const resetForm = () => {
    setTask(emptyTask)
    setEditingId(null)
  }

  const cancelEdit = () => resetForm()

  const updateTask = (id: string, updatedTask: Task) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)))
    toast('Task edited', {
      icon: '✏️',
      style: {
        background: '#06b6d4',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        fontWeight: 600,
      },
      position: 'top-center',
    })
  }

  const completeTask = (id: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const handleCompleteListItem = (taskId: string, itemIndex: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => {
        if (t.id !== taskId || !t.listItems) return t

        const updatedList = t.listItems.map((item, index) =>
          index === itemIndex ? { ...item, completed: !item.completed } : item,
        )

        const allCompleted = updatedList.every((item) => item.completed)

        return { ...t, listItems: updatedList, completed: allCompleted }
      }),
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTask((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!task.title.trim() || !task.description.trim()) return

    if (editingId) {
      const updatedTask =
        task.isList && task.description
          ? {
              ...task,
              id: editingId,
              listItems: task.description
                .split('\n')
                .filter((line) => line.trim() !== '')
                .map((line) => ({
                  text: line,
                  completed: false,
                })),
            }
          : { ...task, id: editingId }

      updateTask(editingId, updatedTask)
      resetForm()
      return
    }

    const newTask: Task = task.isList
      ? {
          ...task,
          id: Date.now().toString(),
          listItems: task.description
            .split('\n')
            .filter((line) => line.trim() !== '')
            .map((line) => ({
              text: line,
              completed: false,
            })),
        }
      : {
          ...task,
          id: Date.now().toString(),
        }

    addTask(newTask)
    resetForm()
  }

  const sortedTasks = [...tasks].sort((a, b) => Number(a.completed) - Number(b.completed))

  return (
    <ToDo
      cancelEdit={cancelEdit}
      completeTask={completeTask}
      deleteTask={deleteTask}
      editingId={editingId}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      setTask={setTask}
      startEdit={startEdit}
      task={task}
      tasks={sortedTasks}
      handleCompleteListItem={handleCompleteListItem}
    />
  )
}
