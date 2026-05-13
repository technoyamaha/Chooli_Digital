import { useEffect, useRef, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'

// Custom upload adapter — sends image to our /api/media/upload endpoint
class UploadAdapter {
  constructor(loader) {
    this.loader = loader
  }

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
            const url = filePath.startsWith('http')
              ? filePath
              : `${serverBase}${filePath}`
            return { default: url }
          }
          throw new Error(data.message || 'Upload failed')
        })
    })
  }

  abort() {}
}

function UploadAdapterPlugin(editor) {
  editor.plugins.get('FileRepository').createUploadAdapter = loader => {
    return new UploadAdapter(loader)
  }
}

const CKEditorField = ({ value, onChange }) => {
  const toolbarRef = useRef(null)
  const editorRef = useRef(null)
  const instanceRef = useRef(null)
  const isUpdating = useRef(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)

  // Wait for DecoupledEditor to load
  useEffect(() => {
    let attempts = 0
    const check = () => {
      attempts++
      if (window.DecoupledEditor) {
        setReady(true)
      } else if (attempts < 100) {
        setTimeout(check, 200)
      } else {
        setError('CKEditor failed to load.')
      }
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
        contentToolbar: [
          'tableColumn', 'tableRow', 'mergeTableCells',
          'tableProperties', 'tableCellProperties'
        ]
      },
      image: {
        toolbar: [
          'imageStyle:inline',
          'imageStyle:block',
          'imageStyle:side',
          '|',
          'toggleImageCaption',
          'imageTextAlternative'
        ]
      },
    }).then(editor => {
      instanceRef.current = editor

      // Attach toolbar to toolbar container
      if (toolbarRef.current) {
        toolbarRef.current.appendChild(editor.ui.view.toolbar.element)
      }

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

  // Sync external value (edit mode)
  useEffect(() => {
    if (!instanceRef.current || value === undefined) return
    const current = instanceRef.current.getData()
    if (current !== value) {
      isUpdating.current = true
      instanceRef.current.setData(value || '')
      isUpdating.current = false
    }
  }, [value])

  if (error) return (
    <div style={{ padding: '12px', border: '1px solid #f00', borderRadius: '4px', color: '#c00', fontSize: '13px' }}>
      {error}
    </div>
  )

  if (!ready) return (
    <div style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '4px', color: '#888', fontSize: '13px' }}>
      Loading editor...
    </div>
  )

  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '4px', overflow: 'hidden' }}>
      {/* Toolbar */}
      <div
        ref={toolbarRef}
        style={{ borderBottom: '1px solid #ccc', background: '#f9f9f9' }}
      />
      {/* Editable area */}
      <div
        ref={editorRef}
        style={{ minHeight: '300px', padding: '12px 16px', fontSize: '14px', lineHeight: '1.6' }}
      />
    </div>
  )
}

export default CKEditorField
