import AppHeader from '@/components/app-header'
import { AppSidebar } from '@/components/app-sidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { NuqsAdapter } from 'nuqs/adapters/tanstack-router'

export const Route = createFileRoute('/(app)/_layout')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <NuqsAdapter>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset >
            <main className="flex-1 p-4">
              <AppHeader />
              <Outlet />
            </main>
          </SidebarInset>
        </SidebarProvider>
      </NuqsAdapter>
    </>
  )
}
