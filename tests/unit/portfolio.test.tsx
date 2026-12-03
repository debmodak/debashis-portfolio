import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import App from '../../src/App';
import { projectsData } from '../../src/data/projects';

function renderApp(initialEntries: string[] = ['/']) {
  return render(
    <MotionConfig reducedMotion="always">
      <MemoryRouter initialEntries={initialEntries}>
        <App />
      </MemoryRouter>
    </MotionConfig>,
  );
}

describe('Debashis Modak Portfolio — Unit & Integration Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.restoreAllMocks();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({
          login: 'debmodak',
          name: 'Debashis Modak',
          bio: 'Software Engineer',
          public_repos: 18,
          followers: 5,
          following: 5,
          html_url: 'https://github.com/debmodak',
          avatar_url: '',
        }),
      }),
    );
  });

  it('renders hero, profile photograph, current role, and experience progression', () => {
    renderApp(['/']);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Debashis/i);
    expect(screen.getAllByAltText(/Portrait of Debashis Modak/i).length).toBe(2);
    expect(screen.getAllByText(/Dev5 – Quality Engineering & Cybersecurity/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/366Pi Technologies/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Nash Industries Pvt Ltd/i)).toBeInTheDocument();
    expect(screen.getByText(/WBCHSE/i)).toBeInTheDocument();
    expect(screen.getByText(/81\.6%/i)).toBeInTheDocument();
    expect(screen.getByText(/WBBSE/i)).toBeInTheDocument();
    expect(screen.getByText(/68\.7%/i)).toBeInTheDocument();
    const resumeLink = screen.getByRole('link', { name: /Resume \(PDF\)/i });
    expect(resumeLink).toHaveAttribute('href', '/documents/Debashis_Modak_Resume_2027.pdf');
    expect(screen.getAllByRole('link', { name: /View Details/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Quick Spec/i }).length).toBeGreaterThan(0);
  });

  it('uses current debmodak GitHub URLs and never outdated 2662Debashis008 URLs', () => {
    for (const project of projectsData) {
      expect(project.githubUrl).toContain('github.com/debmodak/');
      expect(project.githubUrl).not.toContain('2662Debashis008');
    }
  });

  it('filters technical skills by category', async () => {
    const user = userEvent.setup();
    renderApp(['/']);
    const skillsSection = document.getElementById('skills')!;
    const aiButton = within(skillsSection).getByRole('button', { name: 'AI & LLM' });
    await user.click(aiButton);
    expect(aiButton).toHaveAttribute('aria-pressed', 'true');
    expect(within(skillsSection).getByText('MedGemma')).toBeInTheDocument();
    expect(within(skillsSection).queryByRole('heading', { name: 'Java' })).not.toBeInTheDocument();
  });

  it('filters projects by category', async () => {
    const user = userEvent.setup();
    renderApp(['/']);
    const javaBtn = screen.getByRole('button', { name: 'Java' });
    await user.click(javaBtn);
    expect(screen.getByText('Airline Management System')).toBeInTheDocument();
    expect(screen.queryByText('MedAI Vision Assistant (MedGemma)')).not.toBeInTheDocument();
  });

  it('switches theme and persists selection to localStorage', async () => {
    const user = userEvent.setup();
    renderApp(['/']);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    const themeBtn = screen.getByRole('button', { name: /Switch theme/i });
    await user.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem('debashis-portfolio-theme')).toBe('light');
  });

  it('validates contact form fields and shows accessible errors', async () => {
    const user = userEvent.setup();
    renderApp(['/']);
    await user.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(await screen.findByText(/Please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
  });

  it('handles GitHub API failure gracefully', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 403,
        json: async () => ({}),
      }),
    );
    renderApp(['/']);
    await waitFor(() => {
      expect(screen.getByText(/GitHub API rate limit reached/i)).toBeInTheDocument();
    });
  });

  it('renders dedicated project case study route', async () => {
    renderApp(['/projects/medai-vision-assistant']);
    expect(
      await screen.findByRole('heading', { name: /MedAI Vision Assistant/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Architecture & Processing Workflow/i)).toBeInTheDocument();
  });
});
