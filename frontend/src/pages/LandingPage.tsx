import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import img from "@/assets/hero-img.svg";

const LandingPage = () => {
    return (
        <main className="relative">
            <div className="min-height-screen container-xl flex items-center">
                <div className="-translate-y-[57px] md:-translate-y-[40px] space-y-5 sm:space-y-10">
                    <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold">
                        Lorem, <br /> ipsum dolor.
                    </h1>
                    <p className="text-sm md:text-base">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                    <Button className="rounded-full" asChild>
                        <Link to="/home">Start reading</Link>
                    </Button>
                </div>
            </div>
            <img
                src={img}
                alt="ladning page background image"
                className="w-full max-w-[600px] 2xl:max-w-[800px] absolute bottom-0 right-0 -z-10 hidden lg:block"
            />
        </main>
    );
};
export default LandingPage;
