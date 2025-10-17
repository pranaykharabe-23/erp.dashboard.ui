import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
const getAvatar = (name: string) => {
  return (name && <span className="bg-gray-900 text-gray-50 p-1 px-3 rounded-full">{name.charAt(0).toLocaleUpperCase()}</span>)
}
function OrgCard() {
  const orgDetails = {
    ownerName: 'John Doe',
    orgName: "Pinnacle TeleServices",
    email: "email@gmail.com"
  }
  return (
      <Card className="w-full">
        <CardHeader className="font-bold flex items-center gap-2"> {getAvatar(orgDetails.orgName)}  {orgDetails.orgName}</CardHeader>
        <CardContent className="font-bold">
          
          <div className="flex-row">
                Owner Name: {' '}
              <span className="font-normal">
                {orgDetails.ownerName}
              </span>
          </div>
          <div className="flex-row">
              Email: {' '}
            <span className="font-normal">
              {orgDetails.email}
            </span>
          </div>
        </CardContent>
        <CardFooter className="self-end">
          <Button>Launch</Button>
        </CardFooter>
      </Card>
  );
}

const HomePageContent = () => {
  return (
    <section className="grid grid-cols-3 gap-4">
    {[1, 2, 3, 4, 5].map((item, index) => {
      return <OrgCard key={index} />;
    })}

    </section>
  )
}
export default HomePageContent 


