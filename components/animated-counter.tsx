"use client"

import { useState, useEffect, useRef } from "react"
import { useInView, useMotionValue, useSpring } from "framer-motion"

interface AnimatedCounterProps {
  from: number
  to: number
  duration?: number
  className?: string
}

export default function AnimatedCounter({ from, to, duration = 2, className = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(from)
  const springValue = useSpring(motionValue, { duration: duration * 1000 })
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [displayValue, setDisplayValue] = useState(from)
  const isDecimal = !Number.isInteger(to)

  useEffect(() => {
    if (isInView) {
      motionValue.set(to)
    }
  }, [motionValue, isInView, to])

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(isDecimal ? Math.round(latest * 10) / 10 : Math.round(latest))
    })
    return unsubscribe
  }, [springValue, isDecimal])

  return (
    <span ref={ref} className={className}>
      {isDecimal ? displayValue.toFixed(1) : displayValue}
    </span>
  )
}
