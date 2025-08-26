import useTheme from '@/stores/theme';
import { Outlet, createRootRoute } from '@tanstack/react-router'

const RootComponent = () => {
  const {isLoading} = useTheme();
  return (
    <>
      {isLoading && <div>Loading...</div>}
      <Outlet />
    </>
  )
}



export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent() {
    return (
      <div>
        <h1>404 - Not Found</h1>
      </div>
    )
  },
})
