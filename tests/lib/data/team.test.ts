import { describe, expect, it } from 'vitest';
import {
  isVacancy,
  openVacancies,
  positionLabel,
  rosterVacanciesFirst,
  teamMembers,
} from '../../../lib/data/team';

describe('team roster', () => {
  it('has a unique id per member', () => {
    const ids = teamMembers.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every member enough quotes for the hover gag to rotate', () => {
    // One quote renders but never changes, which reads as a broken effect
    // rather than as a joke.
    for (const member of teamMembers) {
      expect(member.quotes.length, member.id).toBeGreaterThan(1);
      expect(member.skills.length, member.id).toBeGreaterThan(0);
      expect(member.avatar, member.id).toMatch(/^\/imgs\/gaming\/team\//);
    }
  });

  it('leads the roster with the open positions', () => {
    const roster = rosterVacanciesFirst();
    const lastVacancy = roster.findLastIndex(isVacancy);
    const firstFilled = roster.findIndex((m) => !isVacancy(m));
    if (lastVacancy >= 0 && firstFilled >= 0) {
      expect(lastVacancy).toBeLessThan(firstFilled);
    }
    // Sorting must not drop or duplicate anyone.
    expect(roster).toHaveLength(teamMembers.length);
    expect(new Set(roster.map((m) => m.id)).size).toBe(teamMembers.length);
  });

  it('gives every vacancy the detail the careers page renders', () => {
    for (const vacancy of openVacancies()) {
      expect(vacancy.vacancy.type, vacancy.id).toBeTruthy();
      expect(vacancy.vacancy.summary, vacancy.id).toBeTruthy();
      expect(vacancy.vacancy.requirements.length, vacancy.id).toBeGreaterThan(0);
      expect(vacancy.vacancy.niceToHave.length, vacancy.id).toBeGreaterThan(0);
      // The apply route looks the vacancy up by this id, so it has to round-trip.
      expect(positionLabel(vacancy)).toContain(vacancy.role);
    }
  });

  it('treats a filled seat as not applicable', () => {
    const lead = teamMembers.find((m) => m.id === 'lead-developer');
    if (!lead) throw new Error('lead-developer missing from the roster');
    expect(isVacancy(lead)).toBe(false);
    expect(openVacancies().map((v) => v.id)).not.toContain('lead-developer');
  });
});
