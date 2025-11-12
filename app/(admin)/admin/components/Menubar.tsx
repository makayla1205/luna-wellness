
import React from 'react'
import {
  Bold,
  Italic,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Heading2,
  Heading3,
  Undo,
  Redo,
  Minus,
} from "lucide-react";

export default function Menubar({ editor }) {
    if (!editor) {
    return null
  }

  const Button = ({
    onClick,
    isActive,
    icon: Icon,
    label,
  }: {
    onClick: () => void;
    isActive?: boolean;
    icon: any;
    label?: string;
  }) => (
    <button
      onClick={onClick}
      title={label}
      type="button"
      className={`flex items-center justify-center rounded-md p-2 text-sm transition-all hover:bg-gray-100 dark:hover:bg-gray-800 ${
        isActive ? "bg-gray-200 dark:bg-gray-700" : ""
      }`}
    >
      <Icon className="h-4 w-4" />
    </button>
  );

   return (
    <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-white px-2 py-1 dark:border-gray-700 dark:bg-gray-900 rounded-t-lg">
      {/* Text styles */}
      <Button
        onClick={() => editor.chain().focus().toggleBold().run()}
        isActive={editor.isActive("bold")}
        icon={Bold}
        label="Bold"
      />
      <Button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        isActive={editor.isActive("italic")}
        icon={Italic}
        label="Italic"
      />
      <Button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        isActive={editor.isActive("strike")}
        icon={Strikethrough}
        label="Strikethrough"
      />

      {/* Divider */}
      <span className="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-600" />

      {/* Headings */}
      <Button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        isActive={editor.isActive("heading", { level: 2 })}
        icon={Heading2}
        label="Heading 2"
      />
      <Button
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        isActive={editor.isActive("heading", { level: 3 })}
        icon={Heading3}
        label="Heading 3"
      />

      {/* Lists */}
      <Button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        isActive={editor.isActive("bulletList")}
        icon={List}
        label="Bullet List"
      />
      <Button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        isActive={editor.isActive("orderedList")}
        icon={ListOrdered}
        label="Numbered List"
      />

      {/* Divider */}
      <span className="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-600" />

      {/* Quotes / Horizontal line */}
      <Button
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        isActive={editor.isActive("blockquote")}
        icon={Quote}
        label="Blockquote"
      />
      <Button
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        icon={Minus}
        label="Horizontal Rule"
      />

      {/* Undo / Redo */}
      <span className="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-600" />
      <Button
        onClick={() => editor.chain().focus().undo().run()}
        icon={Undo}
        label="Undo"
      />
      <Button
        onClick={() => editor.chain().focus().redo().run()}
        icon={Redo}
        label="Redo"
      />
    </div>
  ) 
}