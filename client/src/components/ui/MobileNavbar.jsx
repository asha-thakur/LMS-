import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Darkmode } from "../../darkmode"

export const MobileNavbar = () => {
  const user = true; // baad me actual state se replace karna

  return (
    <div className="flex md:hidden items-center justify-between px-4 h-full w-full">
      <h1 className="font-extrabold text-xl">E-Learning</h1>
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline">
            <Menu />
          </Button>
        </SheetTrigger>

        {/* flex-col + h-full + p-0 -> poora sheet ek column banega */}
        <SheetContent side="right" className="flex flex-col h-full p-0">
          <SheetHeader className="flex flex-row items-center justify-between px-4 py-4 border-b">
            <SheetTitle>E-Learning</SheetTitle>
            <Darkmode />
          </SheetHeader>

          {/* Middle section - flex-1 taaki bacha hua space le, aur scroll ho sake */}
          <nav className="flex flex-col gap-2 px-4 py-4 flex-1 overflow-y-auto">
            {user ? (
              <>
                <Button variant="ghost" className="justify-start">My Learning</Button>
                <Button variant="ghost" className="justify-start">Edit Profile</Button>
                <Button variant="ghost" className="justify-start">Logout</Button>
              </>
            ) : (
              <>
                <Button variant="outline" className="justify-start">Login</Button>
                <Button variant="default" className="justify-start">Sign up</Button>
              </>
            )}
          </nav>

          {/* Bottom - Dashboard hamesha niche pinned, mt-auto se */}
          {user && (
            <div className="p-4 border-t mt-auto">
              <Button className="w-full h-12 text-base font-semibold">
                Dashboard
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}