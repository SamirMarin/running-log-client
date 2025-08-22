'use client';

import { useState } from 'react';
import { Run } from '@/types/running';
import { Search, Trash2, Calendar, MapPin } from 'lucide-react';
import { format } from 'date-fns';

interface RunsListProps {
  runs: Run[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onDeleteRun: (id: string) => Promise<void>;
}

export function RunsList({ runs, searchQuery, onSearchChange, onDeleteRun }: RunsListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this run?')) {
      setDeletingId(id);
      try {
        await onDeleteRun(id);
      } finally {
        setDeletingId(null);
      }
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMMM d, yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Search and Sort Controls */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors">
          Sort
        </button>
      </div>

      {/* Runs List */}
      <div className="space-y-4">
        {runs.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            {searchQuery ? 'No runs found matching your search.' : 'No runs yet. Add your first run!'}
          </div>
        ) : (
          runs.map((run) => (
            <div
              key={run.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-500">
                      {formatDate(run.date)}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {run.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-3">
                    {run.description}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-700">
                      {run.distance} {run.unit}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleDelete(run.id)}
                  disabled={deletingId === run.id}
                  className="ml-4 p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Delete run"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
