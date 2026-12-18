import { describe, expect, it } from 'vitest';
import { company, faq, navItems, projects, services, steps } from './content';

describe('contenu du site', () => {
  it('présente les quatre expertises avec des identifiants uniques', () => {
    expect(services).toHaveLength(4);
    expect(new Set(services.map((service) => service.id)).size).toBe(services.length);
    services.forEach((service) => expect(service.deliverables.length).toBeGreaterThan(0));
  });

  it('présente des projets identifiés et des liens valides lorsqu’ils existent', () => {
    projects.forEach((project) => {
      expect(project.name.length).toBeGreaterThan(0);
      if (project.url) expect(() => new URL(project.url as string)).not.toThrow();
    });
  });

  it('pointe la navigation vers les pages publiques', () => {
    const paths = ['/services', '/realisations', '/produits', '/a-propos'];
    navItems.forEach((item) => expect(paths).toContain(item.href));
  });

  it('a une méthode, une FAQ et une adresse e-mail valides', () => {
    expect(steps.length).toBeGreaterThan(0);
    expect(faq.length).toBeGreaterThan(0);
    expect(company.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});
