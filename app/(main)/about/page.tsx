
import Image from "next/image";

export default function About() {
  return (
    <div>
        <div className="flex justify-center bg-rosy-brown">
            <div className="p-20 text-center w-7xl">
                <h1 className="text-cream text-6xl">About Us</h1>
                <p className="text-cream mt-5">At Luna Wellness Co., we believe that true wellness begins with balance — between body, mind, and spirit. Founded by holistic health coach Sarah Bennett, our mission is to guide you toward sustainable wellness through mindful nutrition, movement, and self-care practices. Whether you’re seeking more energy, clarity, or peace in your daily life, Luna Wellness provides the tools and personalized guidance to help you realign with your healthiest, happiest self.</p>
            </div>
        </div>
        <div className="flex justify-center">
           <div className="p-20 flex lg:flex-row flex-col lg:w-7xl w-full lg:justify-center md:content-center">
                <div className="mr-5 lg:w-2/6 self-center mr-10">
                    <Image src="/images/Sarah Profile Image.png" alt="Profile Image of Sarah Bennett" width={600} height={600} className="rounded-4xl"/>
                </div>
                <div className="text-muted-foreground lg:w-4/6 self-center mt-5">
                    <p>Sarah Bennett is a certified holistic nutritionist, yoga instructor, and mindfulness coach with over eight years of experience helping clients transform their health from the inside out. Combining evidence-based nutrition with mindful living techniques, Sarah empowers each client to create routines that support not just physical health, but emotional and spiritual well-being.</p>
                    <br/>
                    <p>When she’s not guiding clients, you’ll find her in her garden, experimenting with plant-based recipes, or leading local yoga sessions at sunrise.</p>
                    <br/>
                    <p className="text-lg underline underline-offset-4">Certifications</p>
                    <ul className="list-disc list-inside">
                        <li>Certified Holistic Nutritionist (Institute for Integrative Nutrition)</li>
                        <li>Registered Yoga Teacher (RYT-200, Yoga Alliance)</li>
                        <li>Certified Mindfulness and Meditation Instructor (Mindful Schools)</li>
                        <li>Bachelor’s in Health & Human Sciences, University of Oregon</li>
                    </ul>
                    <br/>
                    <p>Sarah’s wellness journey began after years of burnout working in a fast-paced corporate job. Struggling with fatigue, stress, and anxiety, she realized that her lifestyle was out of alignment with the calm and balance she craved. Through nutrition, yoga, and mindfulness, she rebuilt her health from the ground up — and discovered a new calling: helping others find the same peace she once sought.</p>
                    <br/>
                    <p>Luna Wellness Co. was born from that transformation — a safe space where healing, nourishment, and personal growth come together in one supportive community.</p>
                </div>
            </div> 
        </div>
        
    </div>
  )
}
