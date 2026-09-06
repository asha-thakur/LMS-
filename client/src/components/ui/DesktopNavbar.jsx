import { School } from "lucide-react";
import React, { useEffect } from "react";
import { Button } from "./button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import { userLoggedOut } from "@/features/authSlice";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Darkmode } from "../../darkmode";
import { useLogoutUserMutation } from "@/features/api/authApi";
import { toast } from "sonner";

export const DesktopNavbar = () => {
  const { user } = useSelector(store => store.auth);

  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();



  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message || "User log out.");
      navigate("/login");
    }
  }, [isSuccess])

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    await logoutUser();
    dispatch(userLoggedOut());
    navigate("/login");
  };

  return (
    <div className="hidden md:block h-full w-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full px-4">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <School size={30} />
          <h1 className="font-bold text-2xl">E-Learning</h1>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Darkmode />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage
                    src={user?.photoUrl || "https://github.com/shadcn.png"}
                    alt="@shadcn"
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>

                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() => navigate("/my-learning")}
                  >
                    My Learning

                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => navigate("/profile")}
                  >
                    Edit Profile
                  </DropdownMenuItem>
                  {
                    user.role === "instructor" && (
                      <>
                        <DropdownMenuItem
                          onClick={() => navigate("/dashboard")}
                        >
                          Dashboard
                        </DropdownMenuItem>
                      </>
                    )
                  }

                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={logoutHandler}>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="outline" className="justify-start" onClick={() => { console.log("Login clicked"); navigate("/login"); }}>
                Login
              </Button>
              <Button onClick={() => navigate("/login")}>
                Signup
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};