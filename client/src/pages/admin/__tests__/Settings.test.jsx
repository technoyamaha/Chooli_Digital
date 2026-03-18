import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Settings from '../Settings';
import settingService from '../../../services/settingService';
import * as themeLoader from '../../../utils/themeLoader';

// Mock the services
vi.mock('../../../services/settingService');
vi.mock('../../../utils/themeLoader');

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock useAuth hook
const mockUseAuth = vi.fn();
vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => mockUseAuth(),
}));

const mockSettings = {
  siteTitle: 'Chooli Digital',
  siteDescription: 'A modern CMS built with React',
  activeTheme: 'default',
};

const renderWithAuth = (component, authValue = { user: { id: 1, role: 'Admin' } }) => {
  mockUseAuth.mockReturnValue(authValue);
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Settings', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders settings form correctly', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByText('Site Settings')).toBeInTheDocument();
      expect(screen.getByLabelText(/site title/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/site description/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/active theme/i)).toBeInTheDocument();
    });
  });

  it('fetches and displays settings data', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(settingService.getSettings).toHaveBeenCalled();
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
      expect(screen.getByDisplayValue('A modern CMS built with React')).toBeInTheDocument();
    });

    const themeSelect = screen.getByLabelText(/active theme/i);
    expect(themeSelect.value).toBe('default');
  });

  it('displays loading state while fetching', () => {
    settingService.getSettings.mockImplementation(() => new Promise(() => {}));
    
    renderWithAuth(<Settings />);

    expect(screen.getByText(/loading settings/i)).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
    });

    // Clear the site title
    const siteTitleInput = screen.getByLabelText(/site title/i);
    fireEvent.change(siteTitleInput, { target: { value: '' } });

    const submitButton = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/site title is required/i)).toBeInTheDocument();
    });
  });

  it('updates settings successfully', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    settingService.updateSettings.mockResolvedValue({ 
      success: true, 
      settings: { ...mockSettings, siteTitle: 'Updated Title' } 
    });
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/site title/i), { 
      target: { value: 'Updated Title' } 
    });
    fireEvent.change(screen.getByLabelText(/site description/i), { 
      target: { value: 'Updated description' } 
    });
    fireEvent.change(screen.getByLabelText(/active theme/i), { 
      target: { value: 'dark' } 
    });

    const submitButton = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(settingService.updateSettings).toHaveBeenCalledWith({
        siteTitle: 'Updated Title',
        siteDescription: 'Updated description',
        activeTheme: 'dark',
      });
      expect(screen.getByText(/settings updated successfully/i)).toBeInTheDocument();
    });
  });

  it('displays error message on update failure', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    settingService.updateSettings.mockRejectedValue({
      response: { data: { message: 'Failed to update settings' } },
    });
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
    });

    const submitButton = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/failed to update settings/i)).toBeInTheDocument();
    });
  });

  it('displays error message on fetch failure', async () => {
    settingService.getSettings.mockRejectedValue({
      response: { data: { message: 'Failed to fetch settings' } },
    });
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByText(/failed to fetch settings/i)).toBeInTheDocument();
    });
  });

  it('redirects non-admin users to dashboard', () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    
    renderWithAuth(<Settings />, { user: { id: 2, role: 'Editor' } });

    expect(mockNavigate).toHaveBeenCalledWith('/admin/dashboard');
  });

  it('shows loading button state while submitting', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    settingService.updateSettings.mockImplementation(() => new Promise(() => {}));
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
    });

    const submitButton = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/saving/i)).toBeInTheDocument();
    });
  });

  it('clears error when field is changed', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
    });

    // Clear the site title to trigger validation error
    const siteTitleInput = screen.getByLabelText(/site title/i);
    fireEvent.change(siteTitleInput, { target: { value: '' } });

    const submitButton = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/site title is required/i)).toBeInTheDocument();
    });

    // Type in the field again
    fireEvent.change(siteTitleInput, { target: { value: 'New Title' } });

    // Error should be cleared
    await waitFor(() => {
      expect(screen.queryByText(/site title is required/i)).not.toBeInTheDocument();
    });
  });

  it('trims whitespace from form fields', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    settingService.updateSettings.mockResolvedValue({ 
      success: true, 
      settings: mockSettings 
    });
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/site title/i), { 
      target: { value: '  Trimmed Title  ' } 
    });
    fireEvent.change(screen.getByLabelText(/site description/i), { 
      target: { value: '  Trimmed description  ' } 
    });

    const submitButton = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(settingService.updateSettings).toHaveBeenCalledWith({
        siteTitle: 'Trimmed Title',
        siteDescription: 'Trimmed description',
        activeTheme: 'default',
      });
    });
  });

  it('loads theme after updating settings', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    settingService.updateSettings.mockResolvedValue({ 
      success: true, 
      settings: { ...mockSettings, activeTheme: 'dark' } 
    });
    themeLoader.loadTheme.mockResolvedValue();
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
    });

    // Change theme to dark
    fireEvent.change(screen.getByLabelText(/active theme/i), { 
      target: { value: 'dark' } 
    });

    const submitButton = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(settingService.updateSettings).toHaveBeenCalledWith({
        siteTitle: 'Chooli Digital',
        siteDescription: 'A modern CMS built with React',
        activeTheme: 'dark',
      });
      expect(themeLoader.loadTheme).toHaveBeenCalledWith('dark');
      expect(screen.getByText(/settings updated successfully/i)).toBeInTheDocument();
    });
  });

  it('handles theme loading errors gracefully', async () => {
    settingService.getSettings.mockResolvedValue({ settings: mockSettings });
    settingService.updateSettings.mockResolvedValue({ 
      success: true, 
      settings: { ...mockSettings, activeTheme: 'dark' } 
    });
    themeLoader.loadTheme.mockRejectedValue(new Error('Theme not found'));
    
    renderWithAuth(<Settings />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Chooli Digital')).toBeInTheDocument();
    });

    // Change theme to dark
    fireEvent.change(screen.getByLabelText(/active theme/i), { 
      target: { value: 'dark' } 
    });

    const submitButton = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(settingService.updateSettings).toHaveBeenCalled();
      expect(themeLoader.loadTheme).toHaveBeenCalledWith('dark');
      // Settings should still show success even if theme loading fails
      expect(screen.getByText(/settings updated successfully/i)).toBeInTheDocument();
    });
  });
});
