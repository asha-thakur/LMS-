import { School } from "lucide-react";
import React from "react";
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
import { useDispatch } from "react-redux";
import { userLoggedOut } from "@/features/authSlice";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Darkmode } from "../../darkmode";

export const Navbar = () => {
  const user = false;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = () => {
    dispatch(userLoggedOut());
    navigate("/login");
  };

  return (
    <div className="h-16 dark:bg-[#0A0A0A] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 left-0 z-10 w-full">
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
                    src="https://github.com/shadcn.png"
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

                  <DropdownMenuItem
                    onClick={() => navigate("/dashboard")}
                  >
                    Dashboard
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={logoutHandler}>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>

              <Button onClick={() => navigate("/signup")}>
                Signup
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};