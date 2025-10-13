import type { ComponentProps } from "react";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { cn } from "@/lib/utils";

interface ITextArea extends ComponentProps<"textarea"> {
    label?: string;
    error?: string;
}

const TextAreaField = ({ label, error, ...props }: ITextArea) => {
    return (
        <div className="space-y-2">
            {label && (
                <Label
                    htmlFor={props.name}
                    aria-invalid={!!error}
                    className="aria-invalid:text-destructive w-fit"
                >
                    {label}
                </Label>
            )}
            <Textarea
                {...props}
                id={props.name}
                aria-invalid={!!error}
                className={cn("min-h-24 resize-none", props.className)}
            />
            {error && <p className="text-destructive text-sm">{error}</p>}
        </div>
    );
};
export default TextAreaField;
