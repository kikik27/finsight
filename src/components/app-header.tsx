import { SidebarTrigger } from "./ui/sidebar"

const AppHeader = () => {
  return (
    <header className=" sticky top-0 flex h-16 items-center justify-between gap-4 borderob bg-gray-50 px-4 z-10">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <h1 className="text-lg font-semibold">Finsight</h1>
      </div>
    </header>
  )
}

export default AppHeader