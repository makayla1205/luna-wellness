"use client";

import { useEffect, useRef } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Heading from '@tiptap/extension-heading'
import Link from "@tiptap/extension-link";
import Menubar from "./Menubar";
import { cn } from "@/lib/utils";

const TiptapEditor = ({ initialValue, onChange }) => {
      const editor = useEditor({
        extensions: [
          StarterKit, 
          Heading.configure({
            levels: [1, 2, 3],
          }),
        ],
        editorProps: {
          attributes: {
            class: cn(
              'prose max-w-none [&_ol]:list-decimal [&_ul]:list-disc'
            ),
          },
        },
        content: initialValue,
        immediatelyRender: false,
        onUpdate: ({ editor }) => {
          onChange(editor.getHTML()); // Pass the HTML content to the form
        },
      });

      useEffect(() => {
        if (editor && initialValue !== editor.getHTML()) {
          editor.commands.setContent(initialValue, false);
        }
      }, [initialValue, editor]);

      return (
        <div>
          <Menubar editor={editor} />
          <EditorContent editor={editor} className="bg-white border px-3 py-2 min-h-[300px] rounded-b-lg"/>
        </div>
      ) 
    };

  export default TiptapEditor;