import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ParkingLot } from '../App';

interface ParkingLotDiagramModalProps {
  parkingLot: ParkingLot;
  onClose: () => void;
}

export const ParkingLotDiagramModal: React.FC<ParkingLotDiagramModalProps> = ({
  parkingLot,
  onClose
}) => {
  const [selectedSpot, setSelectedSpot] = useState<string | null>(null);
  const [showParkingComplete, setShowParkingComplete] = useState(false);

  // 목업 주차 공간 데이터 (팀원2가 실제 도식도로 대체할 예정)
  const mockParkingSpots = Array.from({ length: parkingLot.totalSpaces }, (_, i) => ({
    id: `spot-${i + 1}`,
    number: i + 1,
    isOccupied: i < parkingLot.currentParked,
    isReserved: false,
    isDisabled: i % 20 === 0, // 매 20번째 자리는 장애인 주차구역
  }));

  const handleSpotSelect = (spotId: string) => {
    const spot = mockParkingSpots.find(s => s.id === spotId);
    if (spot && !spot.isOccupied && !spot.isReserved) {
      setSelectedSpot(spotId);
    }
  };

  const handleParkingComplete = () => {
    if (selectedSpot) {
      setShowParkingComplete(true);
    }
  };

  const ParkingCompleteView = () => (
    <div className="text-center p-8">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">주차 완료!</h3>
      <p className="text-gray-600 mb-6">
        {parkingLot.name} {selectedSpot?.replace('spot-', '')}번 자리에 주차되었습니다.
      </p>
      
      <div className="bg-gray-50 rounded-xl p-4 mb-6">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">주차 시작 시간:</span>
            <span className="font-medium">{new Date().toLocaleTimeString('ko-KR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">주차 위치:</span>
            <span className="font-medium">{parkingLot.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">주차 번호:</span>
            <span className="font-medium">{selectedSpot?.replace('spot-', '')}번</span>
          </div>
        </div>
      </div>

      <button
        onClick={onClose}
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium"
      >
        확인
      </button>
    </div>
  );

  if (showParkingComplete) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl w-full max-w-sm"
        >
          <ParkingCompleteView />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] m-4 flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">{parkingLot.name} 도식도</h2>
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

        {/* Diagram Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="text-center mb-6">
            <p className="text-gray-600 mb-4">
              실제 도식도는 팀원2가 개발 중입니다. 
              <br />
              현재는 목업 화면입니다.
            </p>
            
            {/* Legend */}
            <div className="flex justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>이용 가능</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span>이용 중</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>선택됨</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-purple-500 rounded"></div>
                <span>장애인 전용</span>
              </div>
            </div>
          </div>

          {/* Mock Parking Grid */}
          <div className="grid grid-cols-10 gap-2 max-w-2xl mx-auto">
            {mockParkingSpots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => handleSpotSelect(spot.id)}
                disabled={spot.isOccupied || spot.isReserved}
                className={`
                  aspect-square rounded-lg border-2 flex items-center justify-center text-xs font-medium
                  transition-all hover:scale-105 disabled:cursor-not-allowed
                  ${spot.isOccupied 
                    ? 'bg-red-500 border-red-600 text-white' 
                    : spot.isDisabled
                    ? 'bg-purple-500 border-purple-600 text-white hover:bg-purple-600'
                    : selectedSpot === spot.id
                    ? 'bg-blue-500 border-blue-600 text-white'
                    : 'bg-green-500 border-green-600 text-white hover:bg-green-600'
                  }
                `}
              >
                {spot.number}
              </button>
            ))}
          </div>

          {selectedSpot && (
            <div className="mt-6 text-center">
              <p className="text-gray-600 mb-2">
                <span className="font-medium">{selectedSpot.replace('spot-', '')}번</span> 자리를 선택했습니다.
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={handleParkingComplete}
            disabled={!selectedSpot}
            className={`w-full py-3 rounded-xl font-medium text-center transition-colors ${
              selectedSpot
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            주차 완료
          </button>
        </div>
      </motion.div>
    </div>
  );
};