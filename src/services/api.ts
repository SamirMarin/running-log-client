import { Run, CreateRunRequest, UpdateRunRequest, SummaryStats } from '@/types/running';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

class RunningLogAPI {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    // Check if response has content (DELETE operations often return 204 No Content)
    const contentType = response.headers.get('content-type');
    if (response.status === 204 || !contentType || !contentType.includes('application/json')) {
      return {} as T; // Return empty object for responses without content
    }

    return response.json();
  }

  // Get all runs
  async getRuns(): Promise<Run[]> {
    return this.request<Run[]>('/runs');
  }

  // Get a specific run by ID
  async getRun(id: string): Promise<Run> {
    return this.request<Run>(`/runs/${id}`);
  }

  // Create a new run
  async createRun(run: CreateRunRequest): Promise<Run> {
    return this.request<Run>('/runs', {
      method: 'POST',
      body: JSON.stringify(run),
    });
  }

  // Update an existing run
  async updateRun(id: string, run: UpdateRunRequest): Promise<Run> {
    return this.request<Run>(`/runs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(run),
    });
  }

  // Delete a run
  async deleteRun(id: string): Promise<void> {
    return this.request<void>(`/runs/${id}`, {
      method: 'DELETE',
    });
  }

  // Get summary statistics
  async getSummary(): Promise<SummaryStats> {
    return this.request<SummaryStats>('/runs/summary');
  }
}

export const runningLogAPI = new RunningLogAPI();

