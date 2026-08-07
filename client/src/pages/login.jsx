import { useEffect, useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CardFooter } from "@/components/ui/card"
import { useLoginUserMutation, useRegisterUserMutation } from "@/features/api/authApi"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { useNavigate } from "react-router-dom"
const Login = () => {
  const [signupInput, setSignupInput] = useState({ name: "", email: "", password: "" });
  const [loginInput, setLoginInput] = useState({ email: "", password: "" });

  const [
    registerUser,
    {
      data: registerData,
      error: registerError,
      isLoading: registerIsLoading,
      isSuccess: registerIsSuccess
    },
  ] = useRegisterUserMutation();
  const [
    loginUser,
    {
      data: loginData,
      error: loginError,
      isLoading: loginIsLoading,
      isSuccess: loginIsSuccess,
    },
  ] = useLoginUserMutation();
const navigate = useNavigate();
  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignupInput({ ...signupInput, [name]: value });
    } else {
      setLoginInput({ ...loginInput, [name]: value });
    }
  };

  const handleRegistration = async (type) => {
    const inputData = type === "signup" ? signupInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser;
    await action(inputData);
  };

  useEffect(() => {
if(registerIsSuccess && registerData){
  toast.success(registerData.message || "Signup successful.")
}
if(registerError){
  toast.error(registerData.data.message || "Signup Failed");
}
if(loginIsSuccess && loginData){
  toast.success(loginData.message || "Login successful.");
navigate("/");
}
if(loginError){
  toast.error(loginData.data.message || "Login Failed");
}
  }, [loginIsLoading, registerIsLoading, loginData, registerData, loginError, registerError]);
  return (
    <div className="flex items-center w-full justify-center mt-20">
      <Tabs defaultValue="overview" className="w-[400px]">
        <TabsList>
          <TabsTrigger value="signup">Signup</TabsTrigger>
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>Signup</CardTitle>
              <CardDescription>
                Create a new account and get started with our platform.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Fill out the form below to create an account
              <div className="space-y-1 mt-2">
                <Label htmlFor="username">Name</Label>
                <Input type="text"
                  name="name"
                  value={signupInput.name}
                  onChange={(e) => changeInputHandler(e, "signup")}
                  placeholder="Eg. john Doe"
                  required />

              </div>
              <div className="space-y-1 mt-2">
                <Label htmlFor="email">Email</Label>
                <Input type="email"
                  name="email"
                  value={signupInput.email}
                  placeholder="Eg.  john Doe@gmail.com"
                  onChange={(e) => changeInputHandler(e, "signup")}
                  required />
              </div>

              <div className="space-y-1 mt-2">
                <Label htmlFor="password">Password</Label>
                <Input type="password"
                  name="password"
                  value={signupInput.password}
                  placeholder="Eg. xyz"
                  onChange={(e) => changeInputHandler(e, "signup")}
                  required />
                <Button disabled={registerIsLoading} onClick={() => handleRegistration("signup")}>
                  {
                    registerIsLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                      </>
                    ) : "Signup"
                  }
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Sign in to your existing account.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  name="email"
                  value={loginInput.email}
                  placeholder="you@example.com"
                  onChange={(e) => changeInputHandler(e, "login")} />
              </div>

              <div className="space-y-1">
                <Label htmlFor="login-password">Password</Label>
                <Input id="login-password"
                  type="password"
                  name="password"
                  value={loginInput.password}
                  placeholder="Enter password"
                  onChange={(e) => changeInputHandler(e, "login")} />
              </div>


            </CardContent>
            <CardFooter>
              <Button disabled={loginIsLoading} onClick={() => handleRegistration("login")}>
                {
                  loginIsLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                    </>
                  ) : "Login"
                }
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>


        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>
                Manage your account preferences and options. Customize your
                experience to fit your needs.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Configure notifications, security, and themes.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

    </div>

  )
}
export default Login;
