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
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>E-Learning</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-4 mt-6">
            <Darkmode />
            {user ? (
              <>
                <Button variant="ghost">Dashboard</Button>
                <Button variant="ghost">Logout</Button>
              </>
            ) : (
              <>
                <Button variant="outline">Login</Button>
                <Button>Signup</Button>
              </>
            )}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}