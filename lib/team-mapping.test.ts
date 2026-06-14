import { describe, it, expect } from 'vitest';
import { getFlagUrl, teamToCountryCode } from './team-mapping';

describe('getFlagUrl', () => {
  it('returns correct flag URL for known teams', () => {
    expect(getFlagUrl('Argentina')).toBe('https://flagcdn.com/w80/ar.png');
    expect(getFlagUrl('Brazil')).toBe('https://flagcdn.com/w80/br.png');
    expect(getFlagUrl('France')).toBe('https://flagcdn.com/w80/fr.png');
    expect(getFlagUrl('Germany')).toBe('https://flagcdn.com/w80/de.png');
  });

  it('returns fallback URL for unknown team names', () => {
    expect(getFlagUrl('Mars FC')).toBe('https://flagcdn.com/w80/ma.png');
    expect(getFlagUrl('Unknown Team')).toBe('https://flagcdn.com/w80/un.png');
  });

  it('returns generic flag for null or undefined', () => {
    expect(getFlagUrl(null)).toBe('https://flagcdn.com/w80/xx.png');
    expect(getFlagUrl(undefined)).toBe('https://flagcdn.com/w80/xx.png');
    expect(getFlagUrl('')).toBe('https://flagcdn.com/w80/xx.png');
  });

  it('handles aliases correctly', () => {
    expect(getFlagUrl('South Korea')).toBe('https://flagcdn.com/w80/kr.png');
    expect(getFlagUrl('Korea Republic')).toBe('https://flagcdn.com/w80/kr.png');
    expect(getFlagUrl('Ivory Coast')).toBe('https://flagcdn.com/w80/ci.png');
    expect(getFlagUrl('Côte d\'Ivoire')).toBe('https://flagcdn.com/w80/ci.png');
  });
});

describe('teamToCountryCode', () => {
  it('covers all confederations', () => {
    expect(teamToCountryCode['Argentina']).toBe('ar');
    expect(teamToCountryCode['Japan']).toBe('jp');
    expect(teamToCountryCode['Nigeria']).toBe('ng');
    expect(teamToCountryCode['Mexico']).toBe('mx');
    expect(teamToCountryCode['France']).toBe('fr');
    expect(teamToCountryCode['New Zealand']).toBe('nz');
  });
});
