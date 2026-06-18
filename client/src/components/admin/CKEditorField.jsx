import { useEffect, useRef, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'

const COLORS = [
  { label: 'Black', value: '#000000' },
  { label: 'White', value: '#ffffff' },
  { label: 'Orange', value: 'rgb(240, 112, 39)' },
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
          'bold', 'italic', 'underline', 'strikethrough', '|',
          'bulletedList', 'numberedList', '|',
          'link', 'uploadImage', '|',
          'insertTable', '|',
          'blockQuote', '|',
          'undo', 'redo'
        ]
      },
      table: {
        contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells', 'tableProperties', 'tableCellProperties']
      },
      image: {
        toolbar: ['imageStyle:inline', 'imageStyle:block', 'imageStyle:side', '|', 'toggleImageCaption', 'imageTextAlternative']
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

  // Apply color to selected text
  const applyColor = (color) => {
    if (!instanceRef.current) return
    const editor = instanceRef.current
    // Use native execCommand as fallback — works in contenteditable
    editor.editing.view.focus()
    document.execCommand('styleWithCSS', false, true)
    document.execCommand('foreColor', false, color)
    // Trigger onChange
    setTimeout(() => {
      if (!isUpdating.current) onChange(editor.getData())
    }, 50)
  }

  const removeColor = () => {
    if (!instanceRef.current) return
    const editor = instanceRef.current
    editor.editing.view.focus()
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
      {/* CKEditor Toolbar */}
      <div ref={toolbarRef} style={{ borderBottom: '1px solid #ddd', background: '#f9f9f9' }} />

      {/* Color Buttons */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px',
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
        style={{ minHeight, padding: '12px 16px', fontSize: '14px', lineHeight: '1.6' }}
      />
    </div>
  )
}

export default CKEditorField
