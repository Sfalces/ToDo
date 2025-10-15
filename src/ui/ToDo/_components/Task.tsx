import type { FC } from 'react'
import type { Task as TaskType } from '../../../core/domain/Task'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { StatusTag } from './StatusTag'
import { TaskExplosion } from './TaskExplosion'

interface Props {
  task: TaskType
  handleDelete: (id: string) => void
  handleEdit: (task: TaskType) => void
  handleComplete: (id: string) => void
  handleCompleteListItem: (taskId: string, itemIndex: number) => void
}

export const Task: FC<Props> = ({
  task,
  handleDelete,
  handleEdit,
  handleComplete,
  handleCompleteListItem,
}) => {
  const [deleted, setDeleted] = useState(false)

  const handleDeleteWithAnimation = () => {
    if (process.env.NODE_ENV === 'test') {
      handleDelete(task.id)
      return
    }
    setDeleted(true)
    setTimeout(() => handleDelete(task.id), 1200)
  }

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: deleted ? 0 : 1, y: deleted ? -20 : 0 }}
        transition={{ duration: 1 }}
        className={`rounded-md p-2 relative z-10 ${task.completed ? 'bg-green-100' : 'bg-white'}`}
        data-testid={task.title}
      >
        <div className="flex flex-row justify-between">
          <h2 className="text-2xl text-slate-500">{task.title}</h2>
          <StatusTag completed={task.completed} />
        </div>

        {task.isList ? (
          <ul className="list-disc list-inside text-gray-700 my-2">
            {task.listItems?.map((item, index) => (
              <li key={index}>
                <button
                  className={`cursor-pointer ${
                    item.completed ? 'line-through text-gray-400' : 'text-gray-700'
                  }`}
                  onClick={() => handleCompleteListItem(task.id, index)}
                >
                  {item.text}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-700 my-2 whitespace-pre-line">{task.description}</p>
        )}

        <div className="flex justify-center mt-2">
          <div className="flex gap-4 w-1/4">
            <button
              className="bg-red-500 hover:bg-red-700 text-white p-2 rounded-md flex-1 cursor-pointer"
              onClick={handleDeleteWithAnimation}
            >
              Delete
            </button>
            <button
              className="bg-cyan-500 hover:bg-cyan-700 text-white p-2 rounded-md flex-1 cursor-pointer"
              onClick={() => handleEdit(task)}
            >
              Edit
            </button>
            {!task.isList && (
              <button
                className="bg-green-500 hover:bg-green-700 text-white p-2 rounded-md flex-1 cursor-pointer"
                onClick={() => handleComplete(task.id)}
              >
                Complete
              </button>
            )}
          </div>
        </div>
      </motion.div>

      <TaskExplosion trigger={deleted} squares={100} maxDistance={250} duration={0.8} />
    </div>
  )
}
