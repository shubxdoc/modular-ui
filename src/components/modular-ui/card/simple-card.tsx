import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SimpleCard() {
  return (
    <Card className="max-w-md shadow-none">
      <CardHeader>
        <CardTitle>Shubhankar</CardTitle>
        <CardDescription>Frontend Developer</CardDescription>
        <CardAction>
          <Avatar>
            <AvatarImage
              src="https://avatars.githubusercontent.com/u/129772728?v=4"
              alt="@shubxdocs"
            />
            <AvatarFallback>SP</AvatarFallback>
          </Avatar>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-sm">
          frontend developer who enjoys building cool things for the web.
        </p>
      </CardContent>
      <CardFooter className="flex-col justify-between gap-2 sm:flex-row [&_button]:w-full sm:[&_button]:w-fit">
        <Button variant="outline" size="sm">
          View Profile
        </Button>
        <Button size="sm">Connect</Button>
      </CardFooter>
    </Card>
  );
}
