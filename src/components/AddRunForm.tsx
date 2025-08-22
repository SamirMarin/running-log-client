'use client';

import { useState } from 'react';
import { CreateRunRequest, DistanceUnit, Run } from '@/types/running';
import { format } from 'date-fns';

interface AddRunFormProps {
  onCreateRun: (run: CreateRunRequest) => Promise<Run>;
}

export function AddRunForm({ onCreateRun }: AddRunFormProps) {
  const [formData, setFormData] = useState<CreateRunRequest>({
    date: format(new Date(), 'yyyy-MM-dd'),
    title: 'Morning Run',
    distance: 0,
    unit: 'km',
    description: 'Easy run around the neighborhood',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.distance <= 0) {
      alert('Please enter a valid distance');
      return;
    }

    setIsSubmitting(true);
    try {
      await onCreateRun(formData);
      // Reset form to default values
      setFormData({
        date: format(new Date(), 'yyyy-MM-dd'),
        title: 'Morning Run',
        distance: 0,
        unit: 'km',
        description: 'Easy run around the neighborhood',
      });
    } catch (error) {
      console.error('Failed to create run:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    field: keyof CreateRunRequest,
    value: string | number
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleUnitToggle = (unit: DistanceUnit) => {
    setFormData(prev => ({ ...prev, unit }));
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Add Run</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date Field */}
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        {/* Title Field */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter run title"
            required
          />
        </div>

        {/* Distance Field with Unit Toggle */}
        <div>
          <label htmlFor="distance" className="block text-sm font-medium text-gray-700 mb-2">
            Distance
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              id="distance"
              value={formData.distance || ''}
              onChange={(e) => handleInputChange('distance', parseFloat(e.target.value) || 0)}
              step="0.1"
              min="0"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.0"
              required
            />
            
            {/* Unit Toggle Buttons */}
            <div className="flex border border-gray-300 rounded-md overflow-hidden">
              <button
                type="button"
                onClick={() => handleUnitToggle('km')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  formData.unit === 'km'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                km
              </button>
              <button
                type="button"
                onClick={() => handleUnitToggle('mi')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  formData.unit === 'mi'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                mi
              </button>
            </div>
          </div>
        </div>

        {/* Description Field */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe your run"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gray-900 text-white py-3 px-4 rounded-md font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  );
}
