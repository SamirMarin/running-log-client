import { useState, useEffect, useCallback } from 'react';
import { Run, CreateRunRequest, UpdateRunRequest, SummaryStats } from '@/types/running';
import { runningLogAPI } from '@/services/api';

export function useRunningLog() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [summary, setSummary] = useState<SummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all runs
  const fetchRuns = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await runningLogAPI.getRuns();
      setRuns(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch runs');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch summary statistics
  const fetchSummary = useCallback(async () => {
    try {
      setError(null);
      const data = await runningLogAPI.getSummary();
      setSummary(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch summary');
    }
  }, []);

  // Create a new run
  const createRun = useCallback(async (run: CreateRunRequest) => {
    try {
      setError(null);
      const newRun = await runningLogAPI.createRun(run);
      setRuns(prev => [newRun, ...prev]);
      await fetchSummary(); // Refresh summary after creating
      return newRun;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create run');
      throw err;
    }
  }, [fetchSummary]);

  // Update an existing run
  const updateRun = useCallback(async (id: string, updates: UpdateRunRequest) => {
    try {
      setError(null);
      const updatedRun = await runningLogAPI.updateRun(id, updates);
      setRuns(prev => prev.map(run => run.id === id ? updatedRun : run));
      await fetchSummary(); // Refresh summary after updating
      return updatedRun;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update run');
      throw err;
    }
  }, [fetchSummary]);

  // Delete a run
  const deleteRun = useCallback(async (id: string) => {
    try {
      setError(null);
      await runningLogAPI.deleteRun(id);
      setRuns(prev => prev.filter(run => run.id !== id));
      await fetchSummary(); // Refresh summary after deleting
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete run');
      throw err;
    }
  }, [fetchSummary]);

  // Search runs by title or description
  const searchRuns = useCallback((query: string) => {
    if (!query.trim()) return runs;
    
    const lowercaseQuery = query.toLowerCase();
    return runs.filter(run => 
      run.title.toLowerCase().includes(lowercaseQuery) ||
      run.description.toLowerCase().includes(lowercaseQuery)
    );
  }, [runs]);

  // Sort runs by date (newest first)
  const sortRuns = useCallback((runsToSort: Run[]) => {
    return [...runsToSort].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, []);

  // Initialize data on mount
  useEffect(() => {
    fetchRuns();
    fetchSummary();
  }, [fetchRuns, fetchSummary]);

  return {
    runs,
    summary,
    loading,
    error,
    createRun,
    updateRun,
    deleteRun,
    searchRuns,
    sortRuns,
    refreshData: () => {
      fetchRuns();
      fetchSummary();
    },
  };
}

