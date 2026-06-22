import { useEffect, useRef, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'

const COLORS = [
  { label: 'Black', value: '#000000' },
  { label: 'White', value: '#ffffff' },
  { label: 'Orange', value: 'rgb(240, 112, 39)' },
]

const HEADING_OPTIONS = [
  { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
  { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
  { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
  { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' },
  { model: 'heading4', view: 'h4', title: 'Heading 4', class: 'ck-heading_heading4' },
  { model: 'heading5', view: 'h5', title: 'Heading 5', class: 'ck-heading_heading5' },
  { model: 'heading6', view: 'h6', title: 'Heading 6', class: 'ck-heading_heading6' },
]

class UploadAdapter {
  constructor(loader) { this.loader = loader }

  upload() {
    return this.loader.file.then(file => {
      const formData = new FormData()
      formData.append('file', file)
      const token = localStorage.getItem('token')
      return fetch(`${API_BASE}/media/upload`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      })
        .then(res => res.json())
        .then(data => {
          if (data.success && (data.file?.url || data.file?.path)) {
            const serverBase = API_BASE.replace('/api', '')
            const filePath = data.file.url || data.file.path
            const url = filePath.startsWith('http') ? filePath : `${serverBase}${filePath}`
            return { default: url }
          }
          throw new Error(data.message || 'Upload failed')
        })
    })
  }

  abort() {}
}

function UploadAdapterPlugin(editor) {
  editor.plugins.get('FileRepository').createUploadAdapter = loader => new UploadAdapter(loader)
}

const CKEditorField = ({ value, onChange, minHeight = 300 }) => {
  const toolbarRef = useRef(null)
  const editorRef = useRef(null)
  const instanceRef = useRef(null)
  const isUpdating = useRef(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)
  const [mode, setMode] = useState('visual')

  useEffect(() => {
    let attempts = 0
    const check = () => {
      attempts++
      if (window.DecoupledEditor) setReady(true)
      else if (attempts < 100) setTimeout(check, 200)
      else setError('CKEditor failed to load.')
    }
    check()
  }, [])

  useEffect(() => {
    if (!ready || !editorRef.current || instanceRef.current) return

    window.DecoupledEditor.create(editorRef.current, {
      extraPlugins: [UploadAdapterPlugin],
      toolbar: {
        items: [
          'heading', '|',
          'bold', 'italic', 'underline', 'strikethrough', 'fontColor', '|',
          'bulletedList', 'numberedList', '|',
          'link', 'uploadImage', '|',
          'insertTable', '|',
          'blockQuote', '|',
          'undo', 'redo'
        ]
      },
      heading: {
        options: HEADING_OPTIONS,
      },
      fontColor: {
        colors: COLORS.map(color => ({
          color: color.value,
          label: color.label,
        })),
        columns: COLORS.length,
        documentColors: 8,
      },
      table: {
        contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells', 'tableProperties', 'tableCellProperties']
      },
      image: {
        toolbar: ['imageStyle:inline', 'imageStyle:block', 'imageStyle:side', '|', 'toggleImageCaption', 'imageTextAlternative']
      },
      htmlSupport: {
        allow: [
          {
            name: /.*/,
            attributes: true,
            classes: true,
            styles: true,
          },
        ],
      },
    }).then(editor => {
      instanceRef.current = editor
      if (toolbarRef.current) toolbarRef.current.appendChild(editor.ui.view.toolbar.element)
      if (value) editor.setData(value)
      editor.model.document.on('change:data', () => {
        if (!isUpdating.current) onChange(editor.getData())
      })
    }).catch(err => {
      console.error('CKEditor init error:', err)
      setError('Editor init failed: ' + err.message)
    })

    return () => {
      if (instanceRef.current) {
        instanceRef.current.destroy().catch(() => {})
        instanceRef.current = null
      }
    }
  }, [ready])

  useEffect(() => {
    if (!instanceRef.current || value === undefined) return
    const current = instanceRef.current.getData()
    if (current !== value) {
      isUpdating.current = true
      instanceRef.current.setData(value || '')
      isUpdating.current = false
    }
  }, [value])

  const setEditorMode = (nextMode) => {
    setMode(nextMode)
    if (nextMode === 'visual' && instanceRef.current) {
      isUpdating.current = true
      instanceRef.current.setData(value || '')
      isUpdating.current = false
    }
  }

  // Apply color to selected text
  const applyColor = (color) => {
    if (!instanceRef.current) return
    const editor = instanceRef.current

    editor.editing.view.focus()

    if (editor.commands.get('fontColor')) {
      editor.execute('fontColor', { value: color })
      onChange(editor.getData())
      return
    }

    // Fallback for editor builds without the FontColor plugin.
    document.execCommand('styleWithCSS', false, true)
    document.execCommand('foreColor', false, color)
    setTimeout(() => {
      if (!isUpdating.current) onChange(editor.getData())
    }, 50)
  }

  const removeColor = () => {
    if (!instanceRef.current) return
    const editor = instanceRef.current

    editor.editing.view.focus()

    if (editor.commands.get('fontColor')) {
      editor.model.change(writer => {
        const selection = editor.model.document.selection

        if (selection.isCollapsed) {
          writer.removeSelectionAttribute('fontColor')
          return
        }

        for (const range of selection.getRanges()) {
          writer.removeAttribute('fontColor', range)
        }
      })
      onChange(editor.getData())
      return
    }

    document.execCommand('styleWithCSS', false, true)
    document.execCommand('foreColor', false, 'inherit')
    setTimeout(() => {
      if (!isUpdating.current) onChange(editor.getData())
    }, 50)
  }

  if (error) return (
    <div style={{ padding: '12px', border: '1px solid #f00', borderRadius: '4px', color: '#c00', fontSize: '13px' }}>{error}</div>
  )

  if (!ready) return (
    <div style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '4px', color: '#888', fontSize: '13px' }}>Loading editor...</div>
  )

  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '4px', overflow: 'hidden' }}>
      <div style={{
        display: 'flex', justifyContent: 'flex-end', gap: '6px',
        padding: '6px 10px', borderBottom: '1px solid #ddd',
        background: '#f9f9f9'
      }}>
        <button
          type="button"
          onClick={() => setEditorMode('visual')}
          style={{
            padding: '4px 10px', fontSize: '12px',
            border: '1px solid #ccc', borderRadius: '3px',
            background: mode === 'visual' ? '#2271b1' : '#fff',
            color: mode === 'visual' ? '#fff' : '#333',
            cursor: 'pointer'
          }}
        >
          Visual
        </button>
        <button
          type="button"
          onClick={() => setEditorMode('html')}
          style={{
            padding: '4px 10px', fontSize: '12px',
            border: '1px solid #ccc', borderRadius: '3px',
            background: mode === 'html' ? '#2271b1' : '#fff',
            color: mode === 'html' ? '#fff' : '#333',
            cursor: 'pointer'
          }}
        >
          HTML
        </button>
      </div>

      {/* CKEditor Toolbar */}
      <div
        ref={toolbarRef}
        style={{
          display: mode === 'visual' ? 'block' : 'none',
          borderBottom: '1px solid #ddd',
          background: '#f9f9f9'
        }}
      />

      {/* Color Buttons */}
      <div style={{
        display: mode === 'visual' ? 'flex' : 'none', alignItems: 'center', gap: '6px',
        padding: '6px 10px', borderBottom: '1px solid #ddd',
        background: '#f9f9f9', flexWrap: 'wrap'
      }}>
        <span style={{ fontSize: '12px', color: '#666', marginRight: '4px' }}>Text Color:</span>
        {COLORS.map(c => (
          <button
            key={c.value}
            type="button"
            title={c.label}
            onClick={() => applyColor(c.value)}
            style={{
              width: '22px', height: '22px',
              background: c.value,
              border: '2px solid #aaa',
              borderRadius: '3px',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          />
        ))}
        <button
          type="button"
          title="Remove color"
          onClick={removeColor}
          style={{
            padding: '2px 8px', fontSize: '11px',
            border: '1px solid #ccc', borderRadius: '3px',
            background: '#fff', cursor: 'pointer', color: '#555'
          }}
        >
          ✕ Remove
        </button>
      </div>

      {/* Editable area */}
      <div
        ref={editorRef}
        style={{
          display: mode === 'visual' ? 'block' : 'none',
          minHeight,
          padding: '12px 16px',
          fontSize: '14px',
          lineHeight: '1.6'
        }}
      />
      {mode === 'html' && (
        <>
          <textarea
            value={value || ''}
            onChange={(event) => onChange(event.target.value)}
            spellCheck={false}
            style={{
              display: 'block',
              width: '100%',
              minHeight,
              padding: '12px 16px',
              border: 0,
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
              fontSize: '13px',
              lineHeight: '1.6',
              color: '#1a1a1a',
              background: '#fff'
            }}
          />
          <div style={{
            borderTop: '1px solid #ddd',
            background: '#f9f9f9',
            padding: '8px 10px',
            color: '#666',
            fontSize: '12px',
            fontWeight: 600,
          }}>
            Visual Preview
          </div>
          <div
            className="ck-content"
            style={{
              minHeight: Math.max(120, Math.floor(minHeight / 2)),
              padding: '12px 16px',
              background: '#fff',
              fontSize: '14px',
              lineHeight: '1.6',
            }}
            dangerouslySetInnerHTML={{ __html: value || '' }}
          />
        </>
      )}
    </div>
  )
}

export default CKEditorField
