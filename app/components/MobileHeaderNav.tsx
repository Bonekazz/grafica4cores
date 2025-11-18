"use client"

import { useState } from "react"

interface Props {
  categories: any[] | undefined;
}
export function MobileHeaderNav({ categories }: Props) {
  const [ open, setOpen ] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(true)}>
        menu
      </button>
    </div>
  )
}
