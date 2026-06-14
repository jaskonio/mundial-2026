import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchMatches, fetchTodayMatches, fetchStandings } from './football-data';

describe('football-data service', () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        competition: { id: 1, name: 'FIFA World Cup', code: 'WC' },
        matches: [],
        resultSet: { count: 0, competitions: 'WC', first: '', last: '', played: 0 },
      }),
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetchMatches calls correct endpoint with filters', async () => {
    await fetchMatches({ stage: 'ROUND_OF_16' });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const url = fetchSpy.mock.calls[0]![0] as string;
    expect(url).toContain('/competitions/WC/matches');
    expect(url).toContain('stage=ROUND_OF_16');
  });

  it('fetchTodayMatches includes today date filter', async () => {
    await fetchTodayMatches();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const url = fetchSpy.mock.calls[0]![0] as string;
    expect(url).toContain('dateFrom=');
    expect(url).toContain('dateTo=');
  });

  it('fetchStandings calls correct endpoint', async () => {
    await fetchStandings();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const url = fetchSpy.mock.calls[0]![0] as string;
    expect(url).toContain('/competitions/WC/standings');
  });

  it('includes auth token in request headers', async () => {
    await fetchMatches();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const options = fetchSpy.mock.calls[0]![1] as RequestInit;
    expect(options.headers).toHaveProperty('X-Auth-Token');
  });

  it('throws descriptive error on API failure', async () => {
    fetchSpy.mockResolvedValueOnce({
      ok: false,
      status: 429,
      text: async () => 'Rate limit exceeded',
    } as Response);

    await expect(fetchMatches()).rejects.toThrow('Football Data API error (429): Rate limit exceeded');
  });
});
