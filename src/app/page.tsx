'use client';

import { useState } from 'react';
import { AddRunForm } from '@/components/AddRunForm';
import { SummaryStats } from '@/components/SummaryStats';
import { RunsList } from '@/components/RunsList';
import { useRunningLog } from '@/hooks/useRunningLog';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const { 
    summary, 
    loading, 
    error, 
    createRun, 
    deleteRun, 
    searchRuns, 
    sortRuns 
  } = useRunningLog();

  const filteredRuns = searchRuns(searchQuery);
  const sortedRuns = sortRuns(filteredRuns);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Running Log</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Add Run Form */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <AddRunForm onCreateRun={createRun} />
          </div>

          {/* Right Column - Summary and Runs List */}
          <div className="space-y-6">
            <SummaryStats summary={summary} />
            <RunsList 
              runs={sortedRuns}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onDeleteRun={deleteRun}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
