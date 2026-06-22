import { useEffect, useRef, useState } from 'react';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';

const GRAPES_STYLE_MARKER = 'data-flexible-grapes-css';
const COLOR_OPTIONS = [
  { id: '#000000', name: 'Black' },
  { id: '#ffffff', name: 'White' },
  { id: 'rgb(240, 112, 39)', name: 'Orange' },
];

const TEXT_COLOR_ACTIONS = [
  { id: 'text-black', label: 'Black', color: '#000000' },
  { id: 'text-white', label: 'White', color: '#ffffff' },
  { id: 'text-orange', label: 'Orange', color: 'rgb(240, 112, 39)' },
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

const GrapesJSEditor = ({ value, onChange, minHeight = 420 }) => {
  const editorContainerRef = useRef(null);
  const editorRef = useRef(null);
  const isInternalUpdate = useRef(false);
  const lastEmittedRef = useRef(value || '');
  const [showCode, setShowCode] = useState(false);
  const renderedEditorHeight = Math.max(minHeight, 240);

  useEffect(() => {
    if (!editorContainerRef.current || editorRef.current) return undefined;

    const initial = splitHtmlAndCss(value);
    const editorHeight = Math.max(minHeight, 240);
    const editor = grapesjs.init({
      container: editorContainerRef.current,
      height: `${editorHeight}px`,
      storageManager: false,
      fromElement: false,
      components: initial.html,
      style: initial.css,
      colorPicker: {
        appendTo: 'parent',
      },
      styleManager: {
        sectors: [
          {
            name: 'Text',
            open: true,
            properties: [
              'font-size',
              'font-weight',
              'line-height',
              'text-align',
              {
                property: 'color',
                type: 'select',
                options: COLOR_OPTIONS,
              },
            ],
          },
          {
            name: 'Spacing',
            open: false,
            properties: ['margin', 'padding'],
          },
          {
            name: 'Decoration',
            open: false,
            properties: [
              {
                property: 'background-color',
                type: 'select',
                options: COLOR_OPTIONS,
              },
              'border-radius',
            ],
          },
        ],
      },
      canvas: {
        styles: ['/css/bootstrap.min.css', '/css/custom.css', '/css/inner-pages.css'],
      },
      blockManager: {
        appendTo: undefined,
        blocks: [
          {
            id: 'section',
            label: 'Section',
            category: 'Layout',
            content: '<section class="bussiness-block define_float"><div class="container"><h2>Section title</h2><p>Section content</p></div></section>',
          },
          {
            id: 'two-column',
            label: 'Two Columns',
            category: 'Layout',
            content: '<div class="business-inner-grid"><div class="ryt-content-td"><p>Left content</p></div><div class="white-box"><p>Right content</p></div></div>',
          },
          {
            id: 'white-box',
            label: 'White Box',
            category: 'Components',
            content: '<div class="white-box"><h3>Box title</h3><p>Box content</p></div>',
          },
          {
            id: 'check-list',
            label: 'Check List',
            category: 'Components',
            content: '<ul class="seo-benefits-list"><li><span class="tick-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="12" fill="#31A347"></rect><path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" stroke-width="1.2"></path></svg></span><span class="list-text">Better targeting</span></li><li><span class="tick-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="12" fill="#31A347"></rect><path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" stroke-width="1.2"></path></svg></span><span class="list-text">Ad copywriting</span></li></ul>',
          },
        ],
      },
    });

    editorRef.current = editor;

    const emitChange = () => {
      if (isInternalUpdate.current) return;
      const nextValue = combineHtmlAndCss(editor.getHtml(), editor.getCss());
      if (nextValue === lastEmittedRef.current) return;

      lastEmittedRef.current = nextValue;
      onChange(nextValue);
    };

    TEXT_COLOR_ACTIONS.forEach((action) => {
      editor.RichTextEditor.add(action.id, {
        icon: `<span class="flexible-rte-color-action"><span style="background:${action.color}"></span>${action.label}</span>`,
        attributes: {
          title: `Apply ${action.label} text color`,
        },
        result: (rte) => {
          rte.exec('foreColor', action.color);
          setTimeout(emitChange, 0);
        },
      });
    });

    editor.on('update', () => emitChange());
    editor.on('component:add component:remove component:update style:property:update', () =>
      emitChange(),
    );
    editor.on('rte:disable', emitChange);
    editor.on('run:preview stop:preview', emitChange);

    return () => {
      emitChange();
      editor.destroy();
      editorRef.current = null;
    };
  }, []);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || isInternalUpdate.current) return;

    const currentValue = combineHtmlAndCss(editor.getHtml(), editor.getCss());
    if (currentValue === (value || '').trim()) return;

    const next = splitHtmlAndCss(value);
    isInternalUpdate.current = true;
    lastEmittedRef.current = value || '';
    editor.setComponents(next.html);
    editor.setStyle(next.css);
    isInternalUpdate.current = false;
  }, [value]);

  return (
    <div>
      <style>
        {`
          .flexible-grapes-editor .gjs {
            border: 0;
            font-family: inherit;
          }
          .flexible-grapes-editor .gjs-cv-canvas {
            width: calc(100% - 260px);
            min-height: 420px;
          }
          .flexible-grapes-editor .gjs-pn-views-container,
          .flexible-grapes-editor .gjs-pn-options,
          .flexible-grapes-editor .gjs-pn-views {
            width: 260px;
          }
          .flexible-grapes-editor .gjs-block {
            width: 45%;
            min-height: 72px;
          }
          .flexible-grapes-editor .gjs-sm-sector .gjs-sm-property {
            box-sizing: border-box;
          }
          .flexible-grapes-editor .gjs-rte-action {
            min-width: auto;
            padding: 7px 8px;
          }
          .flexible-grapes-editor .flexible-rte-color-action {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            font-size: 12px;
            line-height: 1;
          }
          .flexible-grapes-editor .flexible-rte-color-action span {
            display: inline-block;
            width: 12px;
            height: 12px;
            border: 1px solid #999;
            border-radius: 999px;
          }
        `}
      </style>
      <div
        ref={editorContainerRef}
        className="flexible-grapes-editor"
        style={{
          border: '1px solid #d8dee4',
          borderRadius: '6px',
          overflow: 'hidden',
          minHeight: renderedEditorHeight,
        }}
      />
      <div style={{ marginTop: '0.75rem' }}>
        <button
          type="button"
          onClick={() => setShowCode((current) => !current)}
          style={{
            border: '1px solid #2271b1',
            borderRadius: '4px',
            padding: '0.5rem 0.75rem',
            background: showCode ? '#2271b1' : '#fff',
            color: showCode ? '#fff' : '#2271b1',
            cursor: 'pointer',
          }}
        >
          {showCode ? 'Hide HTML' : 'Show HTML'}
        </button>
      </div>
      {showCode && (
        <textarea
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
          style={{
            width: '100%',
            minHeight: 220,
            marginTop: '0.75rem',
            padding: '0.75rem',
            border: '1px solid #d8dee4',
            borderRadius: '6px',
            fontFamily: 'SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
            fontSize: '0.9rem',
            lineHeight: 1.6,
          }}
        />
      )}
    </div>
  );
};

export default GrapesJSEditor;
