import AddOrgDailog from "./homePage/AddOrgDailog";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";

function HompageHeader() {
  return (
    <header className="flex shrink-0  h-16  bg-card ">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-8"
        />
        <h1 className="text-base font-medium">Organiation</h1>
        <div className="ml-auto flex items-center gap-2">
          <AddOrgDailog />
        </div>
      </div>
    </header>
  );
}

export default HompageHeader;
