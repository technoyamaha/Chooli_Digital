import { useEffect, useMemo, useRef, useState } from 'react';

const GRAPES_STYLE_MARKER = 'data-flexible-grapes-css';

const TEXT_COLORS = [
  { value: '#000000', label: 'Black' },
  { value: '#ffffff', label: 'White' },
  { value: 'rgb(240, 112, 39)', label: 'Orange' },
  { value: '#31A347', label: 'Green' },
];

const BLOCK_FORMATS = [
  { value: 'p', label: 'Paragraph' },
  { value: 'h1', label: 'Heading 1' },
  { value: 'h2', label: 'Heading 2' },
  { value: 'h3', label: 'Heading 3' },
  { value: 'h4', label: 'Heading 4' },
  { value: 'h5', label: 'Heading 5' },
  { value: 'blockquote', label: 'Quote' },
];

const splitHtmlAndCss = (value = '') => {
  const styleRegex = new RegExp(
    `<style\\s+${GRAPES_STYLE_MARKER}(?:=["'][^"']*["'])?>([\\s\\S]*?)<\\/style>`,
    'i',
  );
  const match = String(value).match(styleRegex);

  return {
    html: String(value).replace(styleRegex, '').trim(),
    css: match?.[1] || '',
  };
};

const combineHtmlAndCss = (html, css) => {
  const trimmedCss = String(css || '').trim();
  const trimmedHtml = String(html || '').trim();

  if (!trimmedCss) return trimmedHtml;

  return `<style ${GRAPES_STYLE_MARKER}>${trimmedCss}</style>${trimmedHtml}`;
};

const escapeAttribute = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const cleanEditorHtml = (html) => {
  if (typeof document === 'undefined') return String(html || '').trim();

  const template = document.createElement('template');
  template.innerHTML = String(html || '');

  template.content
    .querySelectorAll('[data-buffer], [data-metadata], [data-figma-id]')
    .forEach((element) => element.remove());

  const removableSelector = [
    'p',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'blockquote',
    'span',
    'strong',
    'b',
    'em',
    'i',
    'u',
    's',
    'div',
  ].join(',');
  const meaningfulSelector =
    'img,video,audio,iframe,svg,table,ul,ol,li,br,input,textarea,select,button';

  [...template.content.querySelectorAll(removableSelector)].reverse().forEach((element) => {
    const hasManualMarkup = element.attributes.length > 0;
    const hasText = element.textContent.trim().length > 0;
    const hasMeaningfulChild = Boolean(element.querySelector(meaningfulSelector));

    if (!hasManualMarkup && !hasText && !hasMeaningfulChild) {
      element.remove();
    }
  });

  return template.innerHTML.trim();
};

const stripClipboardArtifacts = (html) => {
  if (typeof document === 'undefined') return String(html || '');

  const template = document.createElement('template');
  template.innerHTML = String(html || '');
  template.content
    .querySelectorAll('[data-buffer], [data-metadata], [data-figma-id]')
    .forEach((element) => element.remove());

  return template.innerHTML;
};

const GrapesJSEditor = ({ value, onChange, minHeight = 420 }) => {
  const editorRef = useRef(null);
  const isInternalUpdate = useRef(false);
  const lastEmittedValue = useRef(null);
  const [showCode, setShowCode] = useState(false);
  const renderedEditorHeight = Math.max(minHeight, 240);
  const splitValue = useMemo(() => splitHtmlAndCss(value), [value]);
  const initialEditorHtml = useRef({ __html: splitValue.html });

  const emitHtmlChange = () => {
    if (isInternalUpdate.current || !editorRef.current) return;

    const nextValue = combineHtmlAndCss(cleanEditorHtml(editorRef.current.innerHTML), splitValue.css);
    lastEmittedValue.current = nextValue;
    onChange(nextValue);
  };

  const focusEditor = () => {
    editorRef.current?.focus();
  };

  const runCommand = (command, commandValue = null) => {
    focusEditor();
    document.execCommand(command, false, commandValue);
    emitHtmlChange();
  };

  const insertHtml = (html) => {
    runCommand('insertHTML', html);
  };

  const handlePaste = (event) => {
    const html = event.clipboardData?.getData('text/html');
    if (!html) return;

    const cleanedHtml = stripClipboardArtifacts(html);
    if (cleanedHtml === html) return;

    event.preventDefault();
    insertHtml(cleanedHtml || event.clipboardData.getData('text/plain'));
  };

  const addLink = () => {
    const url = window.prompt('Enter link URL');
    if (!url) return;
    runCommand('createLink', url);
  };

  const addImage = () => {
    const url = window.prompt('Enter image URL');
    if (!url) return;
    insertHtml(`<img src="${escapeAttribute(url)}" alt="" />`);
  };

  const addTable = () => {
    insertHtml(
      '<table><tbody><tr><td>Column 1</td><td>Column 2</td></tr><tr><td>Column 1</td><td>Column 2</td></tr></tbody></table>',
    );
  };

  useEffect(() => {
    if (!editorRef.current || isInternalUpdate.current) return;

    const incomingValue = (value || '').trim();
    const currentValue = combineHtmlAndCss(
      cleanEditorHtml(editorRef.current.innerHTML),
      splitValue.css,
    );

    if (lastEmittedValue.current === incomingValue || currentValue === incomingValue) {
      return;
    }

    isInternalUpdate.current = true;
    editorRef.current.innerHTML = splitValue.html;
    isInternalUpdate.current = false;
  }, [value, splitValue.css, splitValue.html]);

  return (
    <div className="flexible-rich-editor">
      <style>
        {`
          .flexible-rich-editor {
            border: 1px solid #d8dee4;
            border-radius: 6px;
            overflow: hidden;
            background: #fff;
          }
          .flexible-rich-editor-toolbar {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            align-items: center;
            padding: 8px;
            border-bottom: 1px solid #d8dee4;
            background: #f6f8fa;
          }
          .flexible-rich-editor-toolbar button,
          .flexible-rich-editor-toolbar select {
            min-height: 34px;
            border: 1px solid #c9d1d9;
            border-radius: 4px;
            background: #fff;
            color: #24292f;
            font: inherit;
            font-size: 13px;
          }
          .flexible-rich-editor-toolbar button {
            min-width: 34px;
            padding: 0 10px;
            cursor: pointer;
            font-weight: 600;
          }
          .flexible-rich-editor-toolbar button:hover,
          .flexible-rich-editor-toolbar select:hover {
            border-color: #8c959f;
          }
          .flexible-rich-editor-toolbar select {
            padding: 0 8px;
          }
          .flexible-rich-editor-toolbar .toolbar-divider {
            width: 1px;
            height: 24px;
            background: #d8dee4;
          }
          .flexible-rich-editor-body {
            min-height: ${renderedEditorHeight}px;
            padding: 0;
            outline: none;
            overflow: auto;
            line-height: 1.6;
          }
          .flexible-rich-editor-body:empty::before {
            content: 'Start typing...';
            color: #8c959f;
          }
          .flexible-rich-editor-body table {
            width: 100%;
            border-collapse: collapse;
          }
          .flexible-rich-editor-body td,
          .flexible-rich-editor-body th {
            border: 1px solid #d8dee4;
            padding: 0;
          }
          .flexible-rich-editor-body img {
            max-width: 100%;
            height: auto;
          }
          .flexible-rich-editor-source-toggle {
            border-top: 1px solid #d8dee4;
            padding: 8px;
            background: #fff;
          }
          .flexible-rich-editor-source-toggle button {
            border: 1px solid #2271b1;
            border-radius: 4px;
            padding: 0.5rem 0.75rem;
            background: #fff;
            color: #2271b1;
            cursor: pointer;
          }
          .flexible-rich-editor-source-toggle button.active {
            background: #2271b1;
            color: #fff;
          }
          .flexible-rich-editor-source {
            width: 100%;
            min-height: 220px;
            padding: 0.75rem;
            border: 0;
            border-top: 1px solid #d8dee4;
            outline: none;
            font-family: SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
            font-size: 0.9rem;
            line-height: 1.6;
            resize: vertical;
          }
        `}
      </style>

      <div className="flexible-rich-editor-toolbar" aria-label="Editor toolbar">
        <select
          aria-label="Format"
          defaultValue="p"
          onChange={(event) => runCommand('formatBlock', event.target.value)}
        >
          {BLOCK_FORMATS.map((format) => (
            <option key={format.value} value={format.value}>
              {format.label}
            </option>
          ))}
        </select>

        <span className="toolbar-divider" />

        <button type="button" onClick={() => runCommand('bold')} title="Bold">
          B
        </button>
        <button type="button" onClick={() => runCommand('italic')} title="Italic">
          I
        </button>
        <button type="button" onClick={() => runCommand('underline')} title="Underline">
          U
        </button>
        <button type="button" onClick={() => runCommand('strikeThrough')} title="Strikethrough">
          S
        </button>

        <select
          aria-label="Text color"
          defaultValue=""
          onChange={(event) => {
            if (!event.target.value) return;
            runCommand('foreColor', event.target.value);
            event.target.value = '';
          }}
        >
          <option value="">Color</option>
          {TEXT_COLORS.map((color) => (
            <option key={color.value} value={color.value}>
              {color.label}
            </option>
          ))}
        </select>

        <span className="toolbar-divider" />

        <button type="button" onClick={() => runCommand('insertUnorderedList')} title="Bullet list">
          UL
        </button>
        <button type="button" onClick={() => runCommand('insertOrderedList')} title="Numbered list">
          OL
        </button>
        <button type="button" onClick={() => runCommand('justifyLeft')} title="Align left">
          Left
        </button>
        <button type="button" onClick={() => runCommand('justifyCenter')} title="Align center">
          Center
        </button>
        <button type="button" onClick={() => runCommand('justifyRight')} title="Align right">
          Right
        </button>

        <span className="toolbar-divider" />

        <button type="button" onClick={addLink} title="Add link">
          Link
        </button>
        <button type="button" onClick={() => runCommand('unlink')} title="Remove link">
          Unlink
        </button>
        <button type="button" onClick={addImage} title="Add image">
          Image
        </button>
        <button type="button" onClick={addTable} title="Insert table">
          Table
        </button>

        <span className="toolbar-divider" />

        <button type="button" onClick={() => runCommand('undo')} title="Undo">
          Undo
        </button>
        <button type="button" onClick={() => runCommand('redo')} title="Redo">
          Redo
        </button>
        <button type="button" onClick={() => runCommand('removeFormat')} title="Clear formatting">
          Clear
        </button>
      </div>

      <div
        ref={editorRef}
        className="flexible-rich-editor-body"
        contentEditable
        dangerouslySetInnerHTML={initialEditorHtml.current}
        onInput={emitHtmlChange}
        onBlur={emitHtmlChange}
        onPaste={handlePaste}
        suppressContentEditableWarning
      />

      <div className="flexible-rich-editor-source-toggle">
        <button
          type="button"
          className={showCode ? 'active' : ''}
          onClick={() => setShowCode((current) => !current)}
        >
          {showCode ? 'Hide HTML' : 'Show HTML'}
        </button>
      </div>

      {showCode && (
        <textarea
          className="flexible-rich-editor-source"
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
        />
      )}
    </div>
  );
};

export default GrapesJSEditor;
