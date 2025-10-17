import { LogOut } from "lucide-react";
import { Button } from "./button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "./card";

function UserMenu() {
  function handleLogout() {
    window.localStorage.removeItem('token')
  }
  return (
    <Card className="py-2 flex-row rounded-md items-center justify-between">
      <CardContent className="">
        <CardTitle>User Name</CardTitle>
        <CardDescription className="truncate text-xs">
          exmaple@gmail.com
        </CardDescription>
      </CardContent>
      <CardFooter>
        <Button
          variant={"outline"}
          className="bg-gray-200 hover:bg-gray-300 cursor-pointer"
          onClick={handleLogout}
        >
          <LogOut />
        </Button>
      </CardFooter>
      {/* <div className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-medium">Organiation Name</span>
        <span className="text-muted-foreground truncate text-xs">
          example@mail.com
        </span>
      </div> */}
    </Card>
  );
}

export default UserMenu;
