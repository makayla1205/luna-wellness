import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function About() {
  return (
    <div>
        <div className="flex justify-center bg-rosy-brown">
            <div className="p-20 text-center w-7xl">
                <h1 className="text-cream text-6xl">Our Services</h1>
                <p className="text-cream mt-5">Discover personalized wellness services designed to help you nourish your body, calm your mind, and reconnect with your best self. Whether through mindful nutrition, movement, or meditation, Luna Wellness Co. offers holistic guidance tailored to your unique journey.</p>
            </div>
        </div>

        <div className="p-20 flex lg:flex-row flex-col justify-center">
        <div className="mt-5 lg:grid lg:grid-cols-3">  
          <Card className="p-5 m-3">
            <CardTitle className="text-center">Nutrition Coaching</CardTitle>
            <CardDescription>A personalized program designed to help you build healthier eating habits, manage weight naturally, and improve your relationship with food.</CardDescription>
            <ul className="list-disc list-inside text-sm text-muted-foreground">
            <li>Customized meal plans</li>
            <li>Habit tracking</li> 
            <li>Grocery guidance & mindful eating strategies</li>
            </ul>
            <CardAction>
                <Button>Book Now</Button>
            </CardAction>
          </Card>
          <Card className="p-5 m-3">
            <CardTitle className="text-center">Yoga & Movement</CardTitle>
            <CardDescription>Gentle, restorative, or power sessions that meet you where you are — focused on reconnecting the body and mind through breath and movement.</CardDescription>
            <ul className="list-disc list-inside text-sm text-muted-foreground">
            <li>Private or group sessions (in-person & virtual)</li>
            <li>Flexible class packages</li> 
            <li>Focus on posture, balance, and stress relief</li>
            </ul>
            <CardAction>
              <Button>Book Now</Button>
            </CardAction>
          </Card>
          <Card className="p-5 m-3">
            <CardTitle>Midnfulness Coaching</CardTitle>
            <CardDescription>Learn practical mindfulness tools to bring peace into your daily life. Perfect for stress management, clarity, and emotional resilience.</CardDescription>
            <ul className="list-disc list-inside text-sm text-muted-foreground">
            <li>Guided meditation sessions</li>
            <li>Daily mindfulness routines</li> 
            <li>ournaling and reflection practices</li>
            </ul>
            <CardAction>
              <Button>Book Now</Button>
            </CardAction>
          </Card>
        </div>
      </div>
        
    </div>
  )
}
