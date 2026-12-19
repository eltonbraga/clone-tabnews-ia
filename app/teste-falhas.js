import { useState } from "react"

export default function TesteFalhas() {
    const [contador, setContador] = useState(0)
    if (contador > 1) {
      return null
    }
    const [outro] = useState(1)
  return <div>
      <img src="/logo.png" />
      <a href="/">inicio</a>
      {outro}
    </div>
}
