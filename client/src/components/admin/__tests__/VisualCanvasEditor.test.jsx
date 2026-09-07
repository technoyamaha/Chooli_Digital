import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import VisualCanvasEditor, { InlineEditableText, InlineImageReplacer } from '../VisualCanvasEditor';

describe('VisualCanvasEditor', () => {
  const mockSections = [
    {
      id: 'sec-1',
      type: 'text_media',
      title: '<h2>Empowering Digital Growth</h2>',
      subtitle: '<p>Subheading description</p>',
      body: '<p>Body text description</p>',
      image: '/uploads/test.jpg',
    },
    {
      id: 'sec-2',
      type: 'cards',
      title: '<h2>Our Core Services</h2>',
      cards: [
        { id: 'card-1', title: '<h3>SEO Strategy</h3>', body: '<p>Organic search optimization</p>' },
      ],
    },
  ];

  it('renders visual canvas with sections and top bar', () => {
    render(
      <MemoryRouter>
        <VisualCanvasEditor
          sections={mockSections}
          onUpdateSection={vi.fn()}
          onUpdateItem={vi.fn()}
          onAddItem={vi.fn()}
          onDeleteItem={vi.fn()}
          onDuplicateSection={vi.fn()}
          onDeleteSection={vi.fn()}
          onMoveSection={vi.fn()}
          onOpenAddModal={vi.fn()}
          setActiveSectionIndex={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(screen.getByText(/VISUAL ON-CANVAS EDITOR/i)).toBeInTheDocument();
    expect(screen.getByText(/Desktop/i)).toBeInTheDocument();
    expect(screen.getByText(/Tablet/i)).toBeInTheDocument();
    expect(screen.getByText(/Mobile/i)).toBeInTheDocument();
  });

  it('switches viewport modes', () => {
    render(
      <MemoryRouter>
        <VisualCanvasEditor
          sections={mockSections}
          onUpdateSection={vi.fn()}
          onUpdateItem={vi.fn()}
          onAddItem={vi.fn()}
          onDeleteItem={vi.fn()}
          onDuplicateSection={vi.fn()}
          onDeleteSection={vi.fn()}
          onMoveSection={vi.fn()}
          onOpenAddModal={vi.fn()}
          setActiveSectionIndex={vi.fn()}
        />
      </MemoryRouter>
    );

    const mobileBtn = screen.getByText(/📱 Mobile/i);
    fireEvent.click(mobileBtn);
    expect(mobileBtn.style.background).toContain('rgb(15, 23, 42)');
  });

  it('allows editing text inline with InlineEditableText', () => {
    const handleTextChange = vi.fn();
    render(
      <InlineEditableText
        value="Initial Heading"
        onChange={handleTextChange}
        tagName="h2"
      />
    );

    const textEl = screen.getByText('Initial Heading');
    expect(textEl).toBeInTheDocument();
    fireEvent.blur(textEl, { target: { innerText: 'Updated Heading' } });
    expect(handleTextChange).toHaveBeenCalled();
  });
});
