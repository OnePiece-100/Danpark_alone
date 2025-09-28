import React, { useState } from 'react';
import { ParkingLot, SortOption } from '../App';
import { SearchBar } from './SearchBar';
import { ParkingListItem } from './ParkingListItem';
import { SortFilterModal } from './SortFilterModal';

interface FavoritesScreenProps {
  parkingLots: ParkingLot[];
  onParkingLotSelect: (parkingLot: ParkingLot) => void;
  onToggleFavorite: (id: string) => void;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  parkingLots,
  onParkingLotSelect,
  onToggleFavorite
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('거리순');
  const [showSortModal, setShowSortModal] = useState(false);

  const filteredParkingLots = parkingLots.filter(lot =>
    lot.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedParkingLots = [...filteredParkingLots].sort((a, b) => {
    switch (sortOption) {
      case '거리순':
        return a.distance - b.distance;
      case '혼잡도순':
        const congestionOrder = { '여유': 0, '보통': 1, '혼잡': 2, '만차': 3 };
        return congestionOrder[a.congestionLevel] - congestionOrder[b.congestionLevel];
      case '빈자리순':
        const aEmpty = a.totalSpaces - a.currentParked;
        const bEmpty = b.totalSpaces - b.currentParked;
        return bEmpty - aEmpty;
      case '이름순':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className="h-screen bg-gray-50 overflow-y-auto pb-24">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="p-4 border-b border-gray-100">
          <h1 className="text-xl font-semibold text-gray-900 text-center">즐겨찾기</h1>
        </div>
        
        {/* Search Bar */}
        <div className="p-4">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortOption={sortOption}
            onSortPress={() => setShowSortModal(true)}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        {sortedParkingLots.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 px-4">
            {parkingLots.length === 0 ? (
              // No favorites at all
              <>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">즐겨찾기가 없습니다</h3>
                <p className="text-gray-500 text-center">
                  자주 이용하는 주차장을 즐겨찾기에 추가해보세요.
                </p>
              </>
            ) : (
              // No search results
              <>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">검색 결과가 없습니다</h3>
                <p className="text-gray-500 text-center">
                  다른 검색어로 시도해보세요.
                </p>
              </>
            )}
          </div>
        ) : (
          <>
            {/* Results Header */}
            <div className="p-4 bg-white border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="font-medium text-gray-900">
                  즐겨찾기 목록 ({sortedParkingLots.length})
                </h2>
                <button
                  onClick={() => setShowSortModal(true)}
                  className="text-blue-600 text-sm font-medium"
                >
                  {sortOption}
                </button>
              </div>
            </div>

            {/* Parking Lots List */}
            <div className="px-4 py-2">
              {sortedParkingLots.map((parkingLot) => (
                <ParkingListItem
                  key={parkingLot.id}
                  parkingLot={parkingLot}
                  onSelect={() => onParkingLotSelect(parkingLot)}
                  onToggleFavorite={() => onToggleFavorite(parkingLot.id)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Sort Filter Modal */}
      {showSortModal && (
        <SortFilterModal
          currentSort={sortOption}
          onSortChange={(sort) => {
            setSortOption(sort);
            setShowSortModal(false);
          }}
          onClose={() => setShowSortModal(false)}
        />
      )}
    </div>
  );
};