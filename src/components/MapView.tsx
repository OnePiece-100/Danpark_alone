import React from 'react';
import { ParkingLot } from '../App';

interface MapViewProps {
  parkingLots: ParkingLot[];
  onParkingLotSelect: (parkingLot: ParkingLot) => void;
  showLocationButton: boolean;
}

export const MapView: React.FC<MapViewProps> = ({
  parkingLots,
  onParkingLotSelect,
  showLocationButton
}) => {
  const getCongestionColor = (level: string) => {
    switch (level) {
      case '여유': return 'bg-blue-500';
      case '보통': return 'bg-green-500';
      case '혼잡': return 'bg-yellow-500';
      case '만차': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // 목업 지도 배경과 주차장 위치들을 시뮬레이션
  const mockMapPositions = [
    { id: '1', top: '20%', left: '30%' },  // 야외주차장
    { id: '2', top: '35%', left: '45%' },  // 소프트웨어ICT
    { id: '3', top: '25%', left: '60%' },  // 글로컬
    { id: '4', top: '40%', left: '25%' },  // 주차빌딩
    { id: '5', top: '55%', left: '40%' },  // 실험동
    { id: '6', top: '65%', left: '55%' },  // 박물관
    { id: '7', top: '75%', left: '70%' },  // 기숙사
    { id: '8', top: '50%', left: '75%' },  // 체육관
    { id: '9', top: '30%', left: '15%' },  // 법학관
    { id: '10', top: '80%', left: '30%' }, // 인상사
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 relative overflow-hidden">
      {/* Mock Map Background */}
      <div className="absolute inset-0 opacity-20">
        {/* 도로 라인들 */}
        <div className="absolute top-0 left-1/2 w-1 h-full bg-gray-400 transform -translate-x-1/2"></div>
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-400 transform -translate-y-1/2"></div>
        <div className="absolute top-1/4 left-0 w-full h-0.5 bg-gray-300"></div>
        <div className="absolute top-3/4 left-0 w-full h-0.5 bg-gray-300"></div>
        
        {/* 건물들 */}
        <div className="absolute top-1/4 left-1/4 w-16 h-12 bg-gray-600 rounded"></div>
        <div className="absolute top-1/3 left-1/2 w-20 h-16 bg-gray-600 rounded"></div>
        <div className="absolute top-1/2 left-1/3 w-14 h-10 bg-gray-600 rounded"></div>
        <div className="absolute top-2/3 left-3/5 w-18 h-14 bg-gray-600 rounded"></div>
      </div>

      {/* 단국대학교 로고/이름 */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-md z-10">
        <h1 className="text-blue-600 font-bold">단국대학교</h1>
      </div>

      {/* 주차장 마커들 */}
      {parkingLots.map((lot) => {
        const position = mockMapPositions.find(pos => pos.id === lot.id);
        if (!position) return null;

        return (
          <button
            key={lot.id}
            onClick={() => onParkingLotSelect(lot)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110 z-20"
            style={{ top: position.top, left: position.left }}
          >
            {/* 주차장 아이콘 */}
            <div className={`w-8 h-8 rounded-full ${getCongestionColor(lot.congestionLevel)} flex items-center justify-center shadow-lg border-2 border-white`}>
              <span className="text-white text-xs font-bold">P</span>
            </div>
            
            {/* 주차 정보 툴팁 */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-white px-2 py-1 rounded shadow-md text-xs whitespace-nowrap">
              <div className="font-medium">{lot.name}</div>
              <div className="text-gray-600">{lot.currentParked}/{lot.totalSpaces}</div>
            </div>
          </button>
        );
      })}

      {/* 사용자 위치 표시 (중앙) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-blue-600 opacity-20 rounded-full animate-ping"></div>
      </div>

      {/* 내 위치 버튼 */}
      {showLocationButton && (
        <button className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-30">
          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0013 3.06V1h-2v2.06A8.994 8.994 0 003.06 11H1v2h2.06A8.994 8.994 0 0011 20.94V23h2v-2.06A8.994 8.994 0 0020.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/>
          </svg>
        </button>
      )}

      {/* 줌 컨트롤 */}
      <div className="absolute top-20 right-4 bg-white rounded-lg shadow-lg overflow-hidden z-30">
        <button className="block w-10 h-10 flex items-center justify-center hover:bg-gray-50 border-b">
          <span className="text-lg font-bold text-gray-600">+</span>
        </button>
        <button className="block w-10 h-10 flex items-center justify-center hover:bg-gray-50">
          <span className="text-lg font-bold text-gray-600">-</span>
        </button>
      </div>

      {/* 범례 */}
      <div className="absolute bottom-20 left-4 bg-white rounded-lg shadow-lg p-3 z-30">
        <h3 className="text-xs font-semibold mb-2">혼잡도</h3>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-xs">여유</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-xs">보통</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-xs">혼잡</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-xs">만차</span>
          </div>
        </div>
      </div>
    </div>
  );
};