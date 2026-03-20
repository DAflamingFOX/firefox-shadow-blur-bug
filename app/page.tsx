import React from "react"

interface CardProps {
  title: string,
  subtitle: string,
  children?: React.ReactNode
}

export function Card({ title, subtitle, children }: CardProps) {
  return (
    <>
      {/* <div className="relative max-w-md aspect-3/2 w-full h-full"> */}
      <div className="relative max-w-md aspect-3/2 w-full h-full drop-shadow-2xl">
        <div className="relative z-10 py-2 h-full flex flex-col items-center justify-between">

          <div className="py-2 px-4 bg-purple-500/50 backdrop-blur-xs">
            <div className="text-4xl">{title}</div>
          </div>

          <div className="py-2 px-4">
            <div className="text-4xl">{subtitle}</div>
          </div>
        </div>
        <div className="absolute z-0 inset-0">
          {children}
        </div>
      </div>
    </>
  )
}

export default function Page() {
  return (
    <>
      <div className="flex flex-wrap gap-8 justify-center">
        <Card title="Title" subtitle="Subtitle">
          <div className="h-full w-full bg-blue-500" />
        </Card>
      </div>
    </>
  )
}