import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';

const goTo = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

afterEach(() => {
  window.location.hash = '';
  window.localStorage.clear();
  document.documentElement.lang = 'en';
});

describe('language switch', () => {
  it('opens in French and switches the whole site to English', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 2, name: 'Où je vais' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Expériences' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('fr');
    await userEvent.click(screen.getByRole('button', { name: 'Switch the site to English' }));
    expect(await screen.findByRole('heading', { level: 2, name: 'Where I’m heading' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('portfolio-lang')).toBe('en');
  });

  it('remembers a visitor who chose English', () => {
    window.localStorage.setItem('portfolio-lang', 'en');
    render(<App />);
    expect(screen.getByRole('heading', { level: 2, name: 'Where I’m heading' })).toBeInTheDocument();
  });

  it('links to the GitHub profile', () => {
    render(<App />);
    const links = document.querySelectorAll('a[href="https://github.com/RobinCanovas"]');
    expect(links.length).toBeGreaterThan(0);
    links.forEach((a) => expect(a).toHaveAttribute('rel', 'noopener noreferrer'));
  });
});

describe('<App />', () => {
  // These scenarios read the English labels.
  beforeEach(() => window.localStorage.setItem('portfolio-lang', 'en'));

  it('renders every home section', () => {
    render(<App />);
    for (const id of ['home', 'experience', 'projects', 'skills', 'education', 'goals', 'contact']) {
      expect(document.getElementById(id), id).not.toBeNull();
    }
  });

  it('opens a company page from the experience mega-menu', async () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    await userEvent.click(within(nav).getByRole('button', { name: /^Experience/ }));
    const panel = await screen.findByRole('region', { name: 'Experience menu' });
    await userEvent.click(within(panel).getByRole('button', { name: /Acelys Services Numériques/ }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Acelys Services Numériques' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Domofinance' })).toBeInTheDocument();
    expect(screen.getByText(/no code, screenshot or internal detail is published/)).toBeInTheDocument();
  });

  it('renders a project page with its build diagram', async () => {
    render(<App />);
    goTo('#/projects/edu-accommodation');
    expect(await screen.findByRole('heading', { level: 1, name: 'Student accommodation files app' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'How it’s built' })).toBeInTheDocument();
  });

  it('opens the education detail pages', async () => {
    render(<App />);
    goTo('#/education/iut');
    expect(await screen.findByRole('heading', { level: 1, name: 'IUT d’Orsay' })).toBeInTheDocument();
    expect(screen.getByText(/13th in the 2026 Shanghai ranking/)).toBeInTheDocument();
    // Campus photos credit their authors and licences.
    expect(screen.getByRole('link', { name: /Christophe Peus \/ Université Paris-Saclay, CC BY 4\.0/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'UPIUT, CC BY-SA 4.0' })).toBeInTheDocument();
    goTo('#/education/eedf');
    expect(await screen.findByRole('heading', { level: 1, name: 'Éclaireuses Éclaireurs de France' })).toBeInTheDocument();
    goTo('#/education/bac');
    expect(await screen.findByRole('heading', { level: 1, name: 'Lycée Françoise Combes' })).toBeInTheDocument();
  });

  it('shows the interactive demos inside their projects', async () => {
    render(<App />);
    goTo('#/projects/gradient-descent');
    expect(await screen.findByRole('heading', { name: 'Gradient descent on a linear regression' })).toBeInTheDocument();
    goTo('#/projects/acelys-deploy');
    expect(await screen.findByRole('heading', { name: 'Deployment pipeline' })).toBeInTheDocument();
    goTo('#/projects/neural-network');
    expect(await screen.findByRole('heading', { name: 'A neural network learning live' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'How it learns' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The course I followed' })).toBeInTheDocument();
    expect(screen.getByText('neural_network.py')).toBeInTheDocument();
    expect(document.getElementById('lab')).toBeNull();
  });

  it('goes back home from a detail page', async () => {
    render(<App />);
    goTo('#/experience/solstice');
    expect(await screen.findByRole('heading', { level: 1, name: 'Solutions Solstice' })).toBeInTheDocument();
    goTo('#projects');
    expect(document.getElementById('projects')).not.toBeNull();
  });

  it('opens the command palette with Ctrl+K', async () => {
    render(<App />);
    await userEvent.keyboard('{Control>}k{/Control}');
    expect(await screen.findByRole('dialog', { name: 'Command palette' })).toBeInTheDocument();
  });
});
