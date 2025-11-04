import { AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Avatar } from "@radix-ui/react-avatar";
import Image from "next/image";

export default function Home() {
  return (
    <div>

      <div className="flex justify-center bg-rosy-brown">
        <div className="p-20 grid lg:grid-cols-2 grid-cols-1 text-left w-400">
          <div className="flex-col content-center">
              <h1 className="text-cream text-6xl">Start Your Wellness Journey With Confidence </h1>
              <p className="text-cream mt-5 mb-5">Founded by holistic coach Sarah Bennett, Luna Wellness Co. helps clients nourish their bodies and calm their minds through balanced nutrition, mindful movement, and self-care.</p>
              <Button size="lg">Book Your Service</Button>
          </div>
          <div className="flex justify-center">
            <Image src="/images/cta.png" alt="Graphic Image with plants and sun" width={400} height={100}/>
          </div>
        </div>
      </div>
      

      <div className="p-20">
        <h1 className="text-4xl text-center">Our Services</h1>
        <div className="mt-5 grid lg:grid-cols-3 md:grid-cols-1">  
          <Card className="p-5 m-3">
            <CardTitle>Nutrition Coaching</CardTitle>
            <CardDescription>A personalized program designed to help you build healthier eating habits, manage weight naturally, and improve your relationship with food.</CardDescription>
            <CardAction>
              <Button>Book Now</Button>
            </CardAction>
          </Card>
          <Card className="p-5 m-3">
            <CardTitle>Yoga & Movement</CardTitle>
            <CardDescription>Gentle, restorative, or power sessions that meet you where you are — focused on reconnecting the body and mind through breath and movement.</CardDescription>
            <CardAction>
              <Button>Book Now</Button>
            </CardAction>
          </Card>
          <Card className="p-5 m-3">
            <CardTitle>Midnfulness Coaching</CardTitle>
            <CardDescription>Learn practical mindfulness tools to bring peace into your daily life. Perfect for stress management, clarity, and emotional resilience.</CardDescription>
            <CardAction>
              <Button>Book Now</Button>
            </CardAction>
          </Card>
        </div>
      </div>

      <div className="flex justify-center bg-caput">
        <div className="p-20 w-10xl grid lg:grid-cols-2 md:grid-cols-1">
          <div className="content-center mr-10 lg:text-start md:text-center text-center">
            <h1 className="text-cream text-5xl">Let’s grow together</h1>
              <p className="text-cream mt-5">Join our community for gentle reminders, nutrition tips, and calm living inspiration.</p>
          </div>
        
          <div className="bg-cream rounded-md p-10 mt-5 w-full justify-self-center">
            <FieldSet>
            <FieldGroup>
              <Field>
                <Input id="text" placeholder="First Name"/>
              </Field>
            </FieldGroup>
            <FieldGroup>
              <Field>
                <Input id="email" placeholder="Email"/>
              </Field>
            </FieldGroup>
            <Button>Submit</Button>
            </FieldSet>
          </div>
        </div>
      </div>
      

      <div className="p-20">
        <h1 className="text-4xl text-center">Client Testimonials</h1>
        <p className="mt-5 text-md text-center text-muted-foreground">See how others have transformed their health and rediscovered peace of mind through Luna Wellness Co.</p>
        <Carousel className="mt-10 flex">
          <CarouselContent className="lg:flex-row flex-col">
            <CarouselItem className="basis-1/3">
              <Card className="p-5 m-3">
                <div className="flex">
                  <div>
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" className="rounded-full size-15 mr-5" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="content-center">
                    <CardTitle>Emily R.</CardTitle>
                    <CardDescription className="text-sm">Nutrition Coaching Client</CardDescription>
                  </div>
                </div>
                <CardContent className="px-0">Before working with Sarah, I felt overwhelmed by food — always bouncing between diets and feeling like nothing worked. Through her gentle approach, I learned to actually listen to my body and find balance without guilt. I now enjoy meals again and feel energized throughout my day. Luna Wellness helped me heal my relationship with food — and with myself.”</CardContent>
              </Card>
            </CarouselItem>
            
            <CarouselItem className="basis-1/3">
              <Card className="p-5 m-3">
                <div className="flex">
                  <div>
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" className="rounded-full size-15 mr-5" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="content-center">
                    <CardTitle>Jason M.</CardTitle>
                    <CardDescription className="text-sm">Mindfulness & Movement Program</CardDescription>
                  </div>
                </div>
                <CardContent className="px-0">Sarah has a way of making wellness feel simple and sustainable. Her mindfulness sessions helped me slow down for the first time in years, and her yoga guidance was approachable even as a beginner. I’m more grounded, focused, and calm in both work and life. It’s not just about health — it’s about presence.</CardContent>
              </Card>
            </CarouselItem>

            <CarouselItem className="basis-1/3">
              <Card className="p-5 m-3">
                <div className="flex">
                  <div>
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" className="rounded-full size-15 mr-5" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="content-center">
                    <CardTitle>Mia L.</CardTitle>
                    <CardDescription className="text-sm">Holistic Wellness Package</CardDescription>
                  </div>
                </div>
                <CardContent className="px-0">Luna Wellness truly lives up to its name — everything about this experience felt soothing and intentional. The personalized nutrition plan, journaling prompts, and weekly check-ins helped me reconnect with what my body actually needs. I’ve never felt more balanced. Sarah doesn’t just teach wellness — she embodies it.</CardContent>
              </Card>
            </CarouselItem>

          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>

    </div>
  );
}
