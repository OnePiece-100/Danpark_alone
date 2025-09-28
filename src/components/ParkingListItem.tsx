import React from 'react';
import { ParkingLot } from '../App';

interface ParkingListItemProps {
  parkingLot: ParkingLot;
  onSelect: () => void;
  onToggleFavorite: () => void;
}

export const ParkingListItem: React.FC<ParkingListItemProps> = ({
  parkingLot,
  onSelect,
  onToggleFavorite
}) => {
  const getCongestionColor = (level: string) => {
    switch (level) {
      case '여유': return 'text-blue-600 bg-blue-50';
      case '보통': return 'text-green-600 bg-green-50';
      case '혼잡': return 'text-yellow-600 bg-yellow-50';
      case '만차': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getCongestionDotColor = (level: string) => {
    switch (level) {
      case '여유': return 'bg-blue-500';
      case '보통': return 'bg-green-500';
      case '혼잡': return 'bg-yellow-500';
      case '만차': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getUtilizationPercentage = () => {
    return Math.round((parkingLot.currentParked / parkingLot.totalSpaces) * 100);
  };

  const formatDistance = (distance: number) => {
    if (distance < 1000) {
      return `${distance}m`;
    } else {
      return `${(distance / 1000).toFixed(1)}km`;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 mb-3 overflow-hidden hover:shadow-md transition-shadow">
      <button onClick={onSelect} className="w-full p-4 text-left">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            {/* 주차장 이름 & 즐겨찾기 */}
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{parkingLot.name}</h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite();
                }}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <svg 
                  className={`w-5 h-5 ${parkingLot.isFavorite ? 'text-yellow-500 fill-current' : 'text-gray-400'}`}
                  viewBox="0 0 24 24"
                  fill={parkingLot.isFavorite ? 'currentColor' : 'none'}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </button>
            </div>

            {/* 주차 현황 */}
            <div className="flex items-center space-x-4 mb-2">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${getCongestionDotColor(parkingLot.congestionLevel)}`}></div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCongestionColor(parkingLot.congestionLevel)}`}>
                  {parkingLot.congestionLevel}
                </span>
              </div>
              
              <div className="text-sm text-gray-600">
                <span className="font-medium">{parkingLot.currentParked}/{parkingLot.totalSpaces}</span>
                <span className="ml-1">({getUtilizationPercentage()}%)</span>
              </div>
            </div>

            {/* 거리 정보 */}
            <div className="flex items-center text-sm text-gray-500">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {formatDistance(parkingLot.distance)}
            </div>
          </div>

          {/* 화살표 아이콘 */}

        </div>

        {/* 이용률 바 */}
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>이용률</span>
            <span>{getUtilizationPercentage()}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all ${
                getUtilizationPercentage() >= 90 ? 'bg-red-500' :
                getUtilizationPercentage() >= 70 ? 'bg-yellow-500' :
                getUtilizationPercentage() >= 40 ? 'bg-green-500' : 'bg-blue-500'
              }`}
              style={{ width: `${getUtilizationPercentage()}%` }}
            ></div>
          </div>
        </div>
      </button>
    </div>
  );
};