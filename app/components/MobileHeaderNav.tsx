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
      <div className={`absolute z-50 ${open ? "left-0" : "left-[100vh]"} w-full h-full top-0 bg-blue-300 transition-all duration-500 ease-in-out`}>
        <p onClick={() => setOpen(false)}>voltar</p>
        <div className="w-full flex flex-col gap-2 underline">
        { categories && categories.map((category: any) => (
          <a key={category.slug} href={`/c/${category.slug}`}>{category.name}</a>
        ))}
        </div>
      </div>
    </div>
  )
}
