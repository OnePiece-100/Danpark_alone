import React from 'react';
import { motion } from 'motion/react';
import { SortOption } from '../App';

interface SortFilterModalProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
  onClose: () => void;
}

export const SortFilterModal: React.FC<SortFilterModalProps> = ({
  currentSort,
  onSortChange,
  onClose
}) => {
  const sortOptions: { value: SortOption; label: string; description: string }[] = [
    { value: '거리순', label: '거리순', description: '가까운 주차장부터' },
    { value: '혼잡도순', label: '혼잡도순', description: '여유로운 주차장부터' },
    { value: '빈자리순', label: '빈자리순', description: '빈자리가 많은 순' },
    { value: '이름순', label: '이름순', description: '가나다 순' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="bg-white rounded-t-3xl w-full max-w-md"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">정렬 방식</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Sort Options */}
        <div className="p-4">
          {sortOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => onSortChange(option.value)}
              className={`w-full p-4 rounded-xl mb-2 text-left transition-colors ${
                currentSort === option.value
                  ? 'bg-blue-50 border-2 border-blue-500'
                  : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`font-medium ${
                    currentSort === option.value ? 'text-blue-700' : 'text-gray-900'
                  }`}>
                    {option.label}
                  </h3>
                  <p className={`text-sm ${
                    currentSort === option.value ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {option.description}
                  </p>
                </div>
                
                {currentSort === option.value && (
                  <div className="text-blue-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Bottom padding for safe area */}
        <div className="h-6"></div>
      </motion.div>
    </div>
  );
};