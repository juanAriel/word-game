import { useEffect } from "react"
import { Accelerometer } from "expo-sensors"

export default function useShake(onShake: () => void) {

  useEffect(() => {

    const sub = Accelerometer.addListener(data => {

      const total =
        Math.abs(data.x) +
        Math.abs(data.y) +
        Math.abs(data.z)

      if (total > 2.2) {
        onShake()
      }

    })

    return () => sub.remove()

  }, [])
}