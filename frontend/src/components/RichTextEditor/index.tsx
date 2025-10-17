import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import MenuBar from "./MenuBar";
import Highlight from "@tiptap/extension-highlight";
import Youtube from "@tiptap/extension-youtube";
import clsx from "clsx";
import { useEffect } from "react";

interface Props {
    content: string;
    onChange: (e: string) => void;
    error?: string;
}

const RichTextEditor = ({ content, onChange, error }: Props) => {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                bulletList: {
                    HTMLAttributes: {
                        class: "list-disc ml-3",
                    },
                },
                orderedList: {
                    HTMLAttributes: {
                        class: "list-decimal ml-3",
                    },
                },
            }),
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
            Highlight.configure({ multicolor: true }),
            Youtube,
        ],
        content: content,
        editorProps: {
            attributes: {
                class: clsx(
                    "min-h-[156px] border rounded-md bg-slate-50 py-2 px-3 focus-within:ring-4",
                    error
                        ? "border-destructive focus-within:ring-destructive/40"
                        : "focus-within:ring-ring/50"
                ),
            },
        },
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
    });

    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content || "", { emitUpdate: false });
        }
    }, [content, editor]);

    return (
        <div className="space-y-2">
            <MenuBar editor={editor} />
            <EditorContent editor={editor} className="rich-content" />
            {!!error && <p className="text-destructive text-sm "> {error} </p>}
        </div>
    );
};
export default RichTextEditor;
