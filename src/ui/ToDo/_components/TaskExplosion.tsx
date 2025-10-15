import { motion } from 'framer-motion'
import type { FC } from 'react'

interface Props {
  trigger: boolean
  squares?: number
  duration?: number
  maxDistance?: number
}

export const TaskExplosion: FC<Props> = ({
  trigger,
  squares = 100,
  duration = 0.8,
  maxDistance = 200,
}) => {
  if (!trigger) return null

  const squareArray = Array.from({ length: squares })

  return (
    <div className="absolute top-1/2 left-1/2 w-0 h-0 pointer-events-none">
      {squareArray.map((_, index) => {
        const xDir = Math.random() * 2 - 1
        const yDir = Math.random() * 2 - 1
        const rotate = Math.random() * 360
        const scale = Math.random() * 0.8 + 0.2
        const distance = 50 + Math.random() * maxDistance
        const delay = Math.random() * 0.3

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale,
              x: xDir * distance,
              y: yDir * distance,
              rotate,
              backgroundColor: '#f87171',
            }}
            exit={{ opacity: 0 }}
            transition={{ duration, delay, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              width: 12,
              height: 12,
              top: '-6px',
              left: '-6px',
              borderRadius: 2,
            }}
          />
        )
      })}
    </div>
  )
}
