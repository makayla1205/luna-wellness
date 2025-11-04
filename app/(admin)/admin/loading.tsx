import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
    return (
        <div className="h-screen flex justify-center content-center">
            <div className="self-center flex">
                <p className="text-4xl mr-3">Loading</p>
                <Spinner className="size-15" />
            </div>
        </div>
    )
}