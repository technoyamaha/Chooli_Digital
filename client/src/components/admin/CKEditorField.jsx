import { useEffect, useRef, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'

// All editor fields share one download, started only when a field mounts.
let editorScriptPromise
const loadEditorScript = () => {
  if (window.DecoupledEditor) return Promise.resolve()
  if (editorScriptPromise) return editorScriptPromise

  editorScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://cdn.ckeditor.com/ckeditor5/41.4.2/decoupled-document/ckeditor.js'
    script.async = true
    const timeout = setTimeout(() => fail(), 20000)
    const cleanup = () => {
      clearTimeout(timeout)
      script.onload = null
      script.onerror = null
    }
    const fail = () => {
      cleanup()
      script.remove()
      editorScriptPromise = undefined
      reject(new Error('CKEditor failed to load.'))
    }
    script.onload = () => {
      if (!window.DecoupledEditor) return fail()
      cleanup()
      resolve()
    }
    script.onerror = fail
    document.head.appendChild(script)
  })
  return editorScriptPromise
}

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
  const previewRef = useRef(null)
  const isPreviewEditing = useRef(false)
  const instanceRef = useRef(null)
  const isUpdating = useRef(false)
  const modeRef = useRef('visual')
  const visualAppendBaseRef = useRef('')
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)
  const [mode, setMode] = useState('visual')
  const [htmlPreviewMode, setHtmlPreviewMode] = useState(false)
  const [visualAppendBase, setVisualAppendBase] = useState('')

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    let active = true
    loadEditorScript().then(() => {
      if (active) setReady(true)
    }).catch(err => {
      if (active) setError(err.message)
    })
    return () => {
      active = false
    }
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
        if (isUpdating.current) return

        const editorData = editor.getData()
        if (modeRef.current === 'visual_append') {
          onChange(`${visualAppendBaseRef.current}${editorData}`)
          return
        }

        onChange(editorData)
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
    if (mode === 'visual_append') return

    const current = instanceRef.current.getData()
    if (current !== value) {
      isUpdating.current = true
      instanceRef.current.setData(value || '')
      isUpdating.current = false
    }
  }, [value])

  useEffect(() => {
    if (!htmlPreviewMode || !previewRef.current || isPreviewEditing.current) return
    if (previewRef.current.innerHTML !== (value || '')) {
      previewRef.current.innerHTML = value || ''
    }
  }, [htmlPreviewMode, value])

  const setEditorMode = (nextMode) => {
    setMode(nextMode)
    setHtmlPreviewMode(false)
    setVisualAppendBase('')
    visualAppendBaseRef.current = ''
    if (nextMode === 'visual' && instanceRef.current) {
      isUpdating.current = true
      instanceRef.current.setData(value || '')
      isUpdating.current = false
    }
  }

  const startVisualAppendMode = () => {
    const baseHtml = value || ''

    setMode('visual_append')
    modeRef.current = 'visual_append'
    setHtmlPreviewMode(false)
    setVisualAppendBase(baseHtml)
    visualAppendBaseRef.current = baseHtml

    if (instanceRef.current) {
      isUpdating.current = true
      instanceRef.current.setData('')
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
          onClick={() => {
            if (mode === 'html' || htmlPreviewMode) {
              startVisualAppendMode()
              return
            }

            setEditorMode('visual')
          }}
          style={{
            padding: '4px 10px', fontSize: '12px',
            border: '1px solid #ccc', borderRadius: '3px',
            background: mode === 'visual' || mode === 'visual_append' ? '#2271b1' : '#fff',
            color: mode === 'visual' || mode === 'visual_append' ? '#fff' : '#333',
            cursor: 'pointer'
          }}
        >
          Visual Editor
        </button>
        <button
          type="button"
          onClick={() => setEditorMode('html')}
          style={{
            padding: '4px 10px', fontSize: '12px',
            border: '1px solid #ccc', borderRadius: '3px',
            background: mode === 'html' && !htmlPreviewMode ? '#2271b1' : '#fff',
            color: mode === 'html' && !htmlPreviewMode ? '#fff' : '#333',
            cursor: 'pointer'
          }}
        >
          HTML
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('html')
            setHtmlPreviewMode(true)
          }}
          style={{
            padding: '4px 10px', fontSize: '12px',
            border: '1px solid #ccc', borderRadius: '3px',
            background: htmlPreviewMode ? '#2271b1' : '#fff',
            color: htmlPreviewMode ? '#fff' : '#333',
            cursor: 'pointer'
          }}
        >
          Preview
        </button>
      </div>

      {/* CKEditor Toolbar */}
      <div
        ref={toolbarRef}
        style={{
          display: mode === 'visual' || mode === 'visual_append' ? 'block' : 'none',
          borderBottom: '1px solid #ddd',
          background: '#f9f9f9'
        }}
      />

      {/* Color Buttons */}
      <div style={{
        display: mode === 'visual' || mode === 'visual_append' ? 'flex' : 'none', alignItems: 'center', gap: '6px',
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

      {mode === 'visual_append' && (
        <>
          <div style={{
            borderBottom: '1px solid #ddd',
            background: '#fff8e6',
            padding: '8px 10px',
            color: '#6c5600',
            fontSize: '12px',
          }}>
            Existing raw HTML is protected below. Add new content in the Visual Editor area after it.
          </div>
          <div
            className="ck-content"
            style={{
              maxHeight: 260,
              overflow: 'auto',
              padding: '12px 16px',
              borderBottom: '1px solid #ddd',
              background: '#fff',
              fontSize: '14px',
              lineHeight: '1.6',
            }}
            dangerouslySetInnerHTML={{ __html: visualAppendBase }}
          />
        </>
      )}

      {/* Editable area */}
      <div
        ref={editorRef}
        style={{
          display: mode === 'visual' || mode === 'visual_append' ? 'block' : 'none',
          minHeight,
          padding: '12px 16px',
          fontSize: '14px',
          lineHeight: '1.6'
        }}
      />
      {mode === 'html' && (
        <>
          {!htmlPreviewMode && (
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
          )}
          <div style={{
            borderTop: '1px solid #ddd',
            background: '#f9f9f9',
            padding: '8px 10px',
            color: '#666',
            fontSize: '12px',
            fontWeight: 600,
          }}>
            {htmlPreviewMode ? 'Preview' : 'Visual Preview'}
          </div>
          {htmlPreviewMode && (
            <div style={{
              padding: '8px 10px',
              borderTop: '1px solid #eee',
              background: '#fff8e6',
              color: '#6c5600',
              fontSize: '12px',
            }}>
              Editable HTML preview. Text edits here update the same HTML while preserving existing classes/markup better than CKEditor.
            </div>
          )}
          <div
            ref={htmlPreviewMode ? previewRef : null}
            className="ck-content"
            contentEditable={htmlPreviewMode}
            suppressContentEditableWarning={htmlPreviewMode}
            onFocus={() => {
              isPreviewEditing.current = true
            }}
            onBlur={(event) => {
              isPreviewEditing.current = false
              onChange(event.currentTarget.innerHTML)
            }}
            onInput={(event) => {
              if (htmlPreviewMode) onChange(event.currentTarget.innerHTML)
            }}
            style={{
              minHeight: htmlPreviewMode ? minHeight : Math.max(120, Math.floor(minHeight / 2)),
              padding: '12px 16px',
              background: '#fff',
              fontSize: '14px',
              lineHeight: '1.6',
              outline: htmlPreviewMode ? '2px solid transparent' : 'none',
              cursor: htmlPreviewMode ? 'text' : 'default',
            }}
            dangerouslySetInnerHTML={{ __html: value || '' }}
          />
        </>
      )}
    </div>
  )
}

export default CKEditorField
