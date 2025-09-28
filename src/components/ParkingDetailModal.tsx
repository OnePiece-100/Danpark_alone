import React from 'react';
import { motion } from 'motion/react';
import { ParkingLot } from '../App';

interface ParkingDetailModalProps {
  parkingLot: ParkingLot;
  onClose: () => void;
  onShowDiagram: () => void;
  onToggleFavorite: (id: string) => void;
}

export const ParkingDetailModal: React.FC<ParkingDetailModalProps> = ({
  parkingLot,
  onClose,
  onShowDiagram,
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

  // 목업 추가 정보
  const additionalInfo = {
    operatingHours: '24시간 운영',
    parkingFee: '무료 (재학생)',
    facilities: ['CCTV', '야간조명', '장애인 주차구역'],
    restrictions: '학생증 필수',
    lastUpdated: '1분 전'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="bg-white rounded-t-3xl w-full max-w-md h-3/4 flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">{parkingLot.name}</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onToggleFavorite(parkingLot.id)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg 
                  className={`w-5 h-5 ${parkingLot.isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                  viewBox="0 0 24 24"
                  fill={parkingLot.isFavorite ? 'currentColor' : 'none'}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </button>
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

          {/* Current Status */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${getCongestionDotColor(parkingLot.congestionLevel)}`}></div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCongestionColor(parkingLot.congestionLevel)}`}>
                  {parkingLot.congestionLevel}
                </span>
              </div>
              <span className="text-sm text-gray-500">최근 업데이트: {additionalInfo.lastUpdated}</span>
            </div>
            
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold text-gray-900">
                {parkingLot.currentParked}/{parkingLot.totalSpaces}
              </span>
              <span className="text-lg font-medium text-gray-600">
                {getUtilizationPercentage()}% 이용중
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div 
                className={`h-3 rounded-full transition-all ${
                  getUtilizationPercentage() >= 90 ? 'bg-red-500' :
                  getUtilizationPercentage() >= 70 ? 'bg-yellow-500' :
                  getUtilizationPercentage() >= 40 ? 'bg-green-500' : 'bg-blue-500'
                }`}
                style={{ width: `${getUtilizationPercentage()}%` }}
              ></div>
            </div>

            <div className="text-sm text-gray-600">
              <span className="font-medium">{parkingLot.totalSpaces - parkingLot.currentParked}자리</span> 이용 가능
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Distance */}
          <div className="mb-6">
            <div className="flex items-center text-gray-600 mb-2">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>현재 위치에서 {formatDistance(parkingLot.distance)}</span>
            </div>
          </div>

          {/* Additional Info */}
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">운영 시간</h3>
              <p className="text-gray-600">{additionalInfo.operatingHours}</p>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">주차 요금</h3>
              <p className="text-gray-600">{additionalInfo.parkingFee}</p>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">이용 조건</h3>
              <p className="text-gray-600">{additionalInfo.restrictions}</p>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">편의시설</h3>
              <div className="flex flex-wrap gap-2">
                {additionalInfo.facilities.map((facility, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                  >
                    {facility}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-gray-100 space-y-3 flex-shrink-0">
          <button
            onClick={() => {
              onShowDiagram();
              onClose();
            }}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            주차장 도식도 보기
          </button>
          
          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">
              길찾기
            </button>
            <button className="py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">
              전화하기
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};