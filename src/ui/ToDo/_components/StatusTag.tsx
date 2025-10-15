import { AnimatePresence, motion } from 'framer-motion'
import type { FC } from 'react'

interface Props {
  completed: boolean
}

export const StatusTag: FC<Props> = ({ completed }) => {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={completed ? 'completed' : 'not-completed'}
        initial={{ opacity: 0, y: 5 }}
        animate={{
          opacity: 1,
          y: 0,
          backgroundColor: completed ? '#86efac' : '#fee2e2',
          color: completed ? '#15803d' : '#b91c1c',
        }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.3 }}
        className="px-2 py-1 rounded-md text-sm font-semibold inline-block"
      >
        {completed ? '✔ Completed' : '✖ Not Completed'}
      </motion.span>
    </AnimatePresence>
  )
}
