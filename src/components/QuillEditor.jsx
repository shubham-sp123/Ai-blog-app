'use client'

import { useEffect, useRef } from 'react'

function QuillEditor({ value, onChange }) {
    const editorRef = useRef(null)
    const quillRef = useRef(null)

    useEffect(() => {
        let mounted = true

        const setupEditor = async () => {
            if (!quillRef.current) {
                const { default: Quill } = await import('quill')

                if (!mounted || !editorRef.current) return

                quillRef.current = new Quill(editorRef.current, {
                    theme: 'snow',
                    modules: {
                        toolbar: [
                            [{ header: [1, 2, 3, false] }],
                            ['bold', 'italic', 'underline'],
                            [{ list: 'ordered' }, { list: 'bullet' }],
                            ['link', 'image', 'code-block'],
                            ['clean'],
                        ],
                    },
                })

                quillRef.current.on('text-change', () => {
                    onChange(quillRef.current.root.innerHTML)
                })
            }

            if (value && quillRef.current?.root.innerHTML !== value) {
                quillRef.current.root.innerHTML = value
            }
        }

        setupEditor()

        return () => {
            mounted = false
        }
    }, [value, onChange])

    return (
        <div className="rounded-lg border border-gray-300">
            <div ref={editorRef} />
        </div>
    )
}

export default QuillEditor
