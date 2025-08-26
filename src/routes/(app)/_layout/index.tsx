import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(app)/_layout/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
    <h1>Hallo</h1>
    </>
  )
}
