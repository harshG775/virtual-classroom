import { Button } from "@/components/ui/button";

export default function HomePage() {
    return (
        <main className="max-w-2xl mx-auto p-6 space-y-8">
            {/* Title */}
            <h1 className="font-heading text-4xl text-primary">Virtual Classroom</h1>

            {/* Subtitle */}
            <h2 className="font-heading text-2xl text-foreground">Welcome to your online learning platform</h2>

            {/* Body Text */}
            <p className="font-body text-base text-secondary-foreground">
                This is a paragraph using the Roboto font. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            {/* Another example */}
            <p className="font-body text-sm text-muted-foreground">
                Smaller text example using Roboto. Perfect for descriptions, notes, and instructional content.
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-4">
                <Button className="font-serif">Primary Button</Button>
                <Button variant={"secondary"} className="font-serif">
                    Secondary Button
                </Button>
            </div>
        </main>
    );
}
