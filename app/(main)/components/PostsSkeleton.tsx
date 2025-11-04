
import { Card } from "@/components/ui/card";

export default function PostsSkeleton() {
    return (
        <div className='flex justify-center'>
            <div className='grid lg:grid-cols-3 grid-cols-1 gap-5 p-10 w-3/4'>
                <Card className="h-100 bg-white"></Card>
                <Card className="h-100 bg-white"></Card>
                <Card className="h-100 bg-white"></Card>
                <Card className="h-100 bg-white"></Card>
                <Card className="h-100 bg-white"></Card>
                <Card className="h-100 bg-white"></Card>

            </div>
        </div>
    )
}