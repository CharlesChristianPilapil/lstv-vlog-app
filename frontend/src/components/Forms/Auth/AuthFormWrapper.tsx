import { Card } from "@/components/ui/card";
import type { ReactNode } from "react";

interface AuthFormProps {
    imgSrc: string;
    imgAlt: string;
    children: ReactNode;
}

const AuthFormWrapper = ({ imgSrc, imgAlt, children }: AuthFormProps) => {
    return (
        <Card className="max-w-[800px] grid md:grid-cols-2 md:py-0 rounded-md overflow-hidden">
            {children}
            <div className="aspect-[4/5] hidden md:block relative">
                <div className="text-slate-100 absolute top-0 left-0 w-full h-full bg-slate-950/50 flex justify-center flex-col gap-4 px-4">
                    <h1 className="font-semibold text-3xl">
                        Lorem, ipsum dolor.
                    </h1>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Laborum, minus.
                    </p>
                </div>
                <img
                    src={imgSrc}
                    alt={imgAlt}
                    className="w-full h-full object-cover"
                />
            </div>
        </Card>
    );
};
export default AuthFormWrapper;
