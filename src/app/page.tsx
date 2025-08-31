import { Rating } from "@/components/ui/rating";
import Link from "next/link";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
export const courses = [
    {
        id: "course-1",
        title: "Next.js 15 & React - The Complete Guide",
        instructor: "Academind by Maximilian Schwarzmüller",
        price: 799,
        rating: 4.7,
        students: 62074,
        category: "Web Development",
        image: "https://picsum.photos/seed/course1/400/250",
    },
    {
        id: "course-2",
        title: "Understanding TypeScript",
        instructor: "Maximilian Schwarzmüller",
        price: 799,
        rating: 4.7,
        students: 62074,
        category: "Programming Languages",
        image: "https://picsum.photos/seed/course2/400/250",
    },
    {
        id: "course-3",
        title: "Complete Web & Mobile Designer: UI/UX, Figma, +more",
        instructor: "Andrei Neagoie, Daniel Schifano",
        price: 509,
        rating: 4.7,
        students: 62074,
        category: "Design",
        image: "https://picsum.photos/seed/course3/400/250",
    },
    {
        id: "course-4",
        title: "PMP Certification Exam Prep Course 35 PDU Contact Hours",
        instructor: "Technical Institute of America",
        price: 479,
        rating: 4.7,
        students: 62074,
        category: "Project Management",
        image: "https://picsum.photos/seed/course4/400/250",
    },
    {
        id: "course-5",
        title: "Complete Web Design from Figma to Webflow to Freelancing",
        instructor: "Flux Academy",
        price: 509,
        rating: 4.7,
        students: 62074,
        category: "Design",
        image: "https://picsum.photos/seed/course5/400/250",
    },
    {
        id: "course-6",
        title: "Cursor AI Beginner to Pro: Build Production Web Apps",
        instructor: "Tibi Tiberiu Popa",
        price: 479,
        rating: 4.8,
        students: 3214,
        category: "AI Development",
        image: "https://picsum.photos/seed/course6/400/250",
    },
    {
        id: "course-7",
        title: "Cursor Course: FullStack Development with Cursor Vibe",
        instructor: "Jonas Schmedtmann",
        price: 519,
        rating: 4.8,
        students: 2845,
        category: "FullStack Development",
        image: "https://picsum.photos/seed/course7/400/250",
    },
    {
        id: "course-8",
        title: "Complete Cursor AI Vibe Code a Full-Stack NextJS App",
        instructor: "Andrei Neagoie",
        price: 519,
        rating: 4.9,
        students: 5429,
        category: "Web Development",
        image: "https://picsum.photos/seed/course8/400/250",
    },
    {
        id: "course-9",
        title: "Cursor AI: Web Design with AI Coding for Total Beginners",
        instructor: "Academind",
        price: 479,
        rating: 4.7,
        students: 4156,
        category: "AI + Web Design",
        image: "https://picsum.photos/seed/course9/400/250",
    },
    {
        id: "course-10",
        title: "Cursor Course: MCPI Full Stack | Five SaaS Boilerplate",
        instructor: "Andrei Neagoie, Anthony Sistilli",
        price: 519,
        rating: 4.9,
        students: 6102,
        category: "FullStack Development",
        image: "https://picsum.photos/seed/course10/400/250",
    },
];

export default function HomePage() {
    return (
        <main>
            <section className="max-w-7xl mx-auto p-4 space-y-4">
                <h2 className="font-heading font-semibold text-xl">Learners are viewing</h2>
                <Carousel opts={{ dragFree: true }}>
                    <CarouselContent className="-ml-2 md:-ml-4">
                        {courses.map((course) => (
                            <CarouselItem className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5" key={course.id}>
                                <Link href={`caurses/${course.id}`} className="space-y-1">
                                    <img src={course.image} alt={course.title} className="w-full aspect-video" />
                                    <h2 className="font-heading font-semibold text-secondary-foreground line-clamp-2">
                                        {course.title}
                                    </h2>
                                    <div className="text-xs text-muted-foreground">{course.instructor}</div>
                                    <div className="flex gap-1 items-center text-sm ">
                                        <span className="text-orange-600">{course.rating}</span>
                                        <Rating rating={course.rating} size={"sm"} />
                                        <span>{`(${course.students})`}</span>
                                    </div>
                                </Link>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </section>
        </main>
    );
}
