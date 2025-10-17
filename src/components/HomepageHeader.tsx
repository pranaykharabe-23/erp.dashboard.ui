import AddOrgDialog from "./homePage/AddOrgDialog";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";

function HomepageHeader() {
  return (
    <header className="flex shrink-0  h-16  bg-card ">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-8"
        />
        <h1 className="text-base font-medium">Organization</h1>
        <div className="ml-auto flex items-center gap-2">
          <AddOrgDialog />
        </div>
      </div>
    </header>
  );
}

export default HomepageHeader;
