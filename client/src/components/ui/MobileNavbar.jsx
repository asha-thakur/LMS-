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
import { useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { userLoggedOut } from "@/features/authSlice"

export const MobileNavbar = () => {
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const logoutHandler = async () => {
  await logoutUser();        // ye backend /logout call karega, cookie clear karega
  dispatch(userLoggedOut());
  navigate("/login");
};

  return (
    <div className="flex md:hidden items-center justify-between px-4 h-full w-full">
      <h1 className="font-extrabold text-xl">E-Learning</h1>
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline">
            <Menu />
          </Button>
        </SheetTrigger>

        <SheetContent side="right" className="flex flex-col h-full p-0">
          <SheetHeader className="flex flex-row items-center justify-between px-4 py-4 border-b">
            <SheetTitle>E-Learning</SheetTitle>
            <Darkmode />
          </SheetHeader>

          <nav className="flex flex-col gap-2 px-4 py-4 flex-1 overflow-y-auto">
            {user ? (
              <>
                <Button variant="ghost" className="justify-start" onClick={() => navigate("/my-learning")}>
                  My Learning
                </Button>
                <Button variant="ghost" className="justify-start" onClick={() => navigate("/profile")}>
                  Edit Profile
                </Button>
                <Button variant="ghost" className="justify-start" onClick={logoutHandler}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" className="justify-start" onClick={() => navigate("/login")}>
                  Login
                </Button>
                <Button variant="default" className="justify-start" onClick={() => navigate("/login")}>
                  Sign up
                </Button>
              </>
            )}
          </nav>

          {user && (
            <div className="p-4 border-t mt-auto">
              <Button className="w-full h-12 text-base font-semibold" onClick={() => navigate("/dashboard")}>
                Dashboard
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}