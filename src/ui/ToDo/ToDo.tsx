import type { Dispatch, FC } from 'react'
import { Task } from './_components/Task'
import type { Task as TaskType } from '../../core/domain/Task'
import { AnimatePresence } from 'framer-motion'
import { motion } from 'framer-motion'

interface Props {
  task: TaskType
  tasks: TaskType[]
  editingId: string | null
  cancelEdit: () => void
  completeTask: (id: string) => void
  deleteTask: (id: string) => void
  startEdit: (taskToEdit: TaskType) => void
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  handleCompleteListItem: (taskId: string, itemIndex: number) => void
  setTask: Dispatch<React.SetStateAction<TaskType>>
}

export const ToDo: FC<Props> = ({
  cancelEdit,
  completeTask,
  deleteTask,
  editingId,
  handleChange,
  handleSubmit,
  handleCompleteListItem,
  startEdit,
  task,
  tasks,
  setTask,
}) => {
  return (
    <div className="mx-4">
      <h1 className="text-4xl font-black my-2 text-cyan-100">My ToDo List</h1>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          className="bg-slate-100 p-2"
          name="title"
          value={task.title}
          onChange={handleChange}
          type="text"
          placeholder="Title"
        />
        <div className="flex">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isList"
              checked={task.isList || false}
              onChange={(e) => setTask((prev) => ({ ...prev, isList: e.target.checked }))}
              className="accent-green-300 w-5 h-5"
            />
            List
          </label>
        </div>
        <textarea
          className="bg-slate-100 p-2 resize-none h-24"
          name="description"
          value={task.description}
          onChange={handleChange}
          placeholder={task.isList ? 'Write each item on a separate line' : 'Describe the task'}
        />

        <div className="flex gap-2 self-center">
          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            disabled={!task.title.trim() || !task.description.trim()}
            className={`w-auto px-3 py-1 font-semibold rounded transition mb-5 ${
              !task.title.trim() || !task.description.trim()
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white text-cyan-300 hover:text-cyan-500 cursor-pointer'
            }`}
          >
            {editingId ? 'Save Task' : 'Add Task'}
          </motion.button>

          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="w-auto px-3 py-1 bg-white text-amber-300 font-semibold hover:text-amber-500 cursor-pointer rounded transition mb-5"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      <div className="flex flex-col gap-4 mb-2">
        <AnimatePresence>
          {tasks.map((t) => (
            <Task
              key={t.id}
              task={t}
              handleComplete={completeTask}
              handleDelete={deleteTask}
              handleEdit={startEdit}
              handleCompleteListItem={handleCompleteListItem}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
