import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h2 className='font-bold text-3xl text-center mb-8'>About</h2>
    </div>
  )
}
