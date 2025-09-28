import React, { useState, useRef, useEffect } from 'react';
import { motion, PanInfo } from 'motion/react';
import { ParkingLot, SortOption } from '../App';
import { SearchBar } from './SearchBar';
import { ParkingListItem } from './ParkingListItem';
import { MapView } from './MapView';
import { ScrollArea } from './ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ParkingDetailContentProps {
  parkingLot: ParkingLot;
  onToggleFavorite: (id: string) => void;
}

const ParkingDetailContent: React.FC<ParkingDetailContentProps> = ({
  parkingLot,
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
    <div className="p-4">
      {/* Current Status */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6">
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
      <div className="space-y-4 mb-6">
        <div>
          <h3 className="font-medium text-gray-900 mb-2">운영 시간</h3>
          <p className="text-gray-600">{additionalInfo.operatingHours}</p>
        </div>

        <div>
          <h3 className="font-medium text-gray-900 mb-2">주차 요금</h3>
          <p className="text-gray-600">{additionalInfo.parkingFee}</p>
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

      {/* Actions */}
      <div className="space-y-3">

        
        <div className="grid grid-cols-2 gap-3">
          <button className="py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">
            길찾기
          </button>
          <button className="py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">
            전화하기
          </button>
        </div>
      </div>
    </div>
  );
};

interface MainScreenProps {
  parkingLots: ParkingLot[];
  onParkingLotSelect: (parkingLot: ParkingLot) => void;
  onToggleFavorite: (id: string) => void;
  shouldShowPanel?: boolean;
  onShowDiagram?: () => void;
  selectedParkingLotIndex: number;
  onSelectedParkingLotIndexChange: (index: number) => void;
}

export const MainScreen: React.FC<MainScreenProps> = ({
  parkingLots,
  onParkingLotSelect,
  onToggleFavorite,
  shouldShowPanel = false,
  onShowDiagram,
  selectedParkingLotIndex,
  onSelectedParkingLotIndexChange
}) => {
  const [panelHeight, setPanelHeight] = useState(0); // 0 = hidden, 0.5 = middle, 0.9 = full
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('거리순');
  const [selectedParkingLot, setSelectedParkingLot] = useState<ParkingLot | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldShowPanel) {
      // 패널이 숨겨져 있을 때만 중간 높이로 설정
      if (panelHeight === 0) {
        setPanelHeight(0.5);
      }
      setSelectedParkingLot(null); // 목록 화면으로 설정
    }
  }, [shouldShowPanel, panelHeight]);

  // selectedParkingLot을 최신 parkingLots 데이터와 동기화
  useEffect(() => {
    if (selectedParkingLot) {
      const updatedParkingLot = parkingLots.find(lot => lot.id === selectedParkingLot.id);
      if (updatedParkingLot) {
        setSelectedParkingLot(updatedParkingLot);
      }
    }
  }, [parkingLots, selectedParkingLot?.id]);

  const screenHeight = window.innerHeight;
  const bottomNavHeight = 80;
  const searchBarHeight = 80; // 검색창 높이 (p-4 + 검색바 높이)
  const panelHeaderHeight = 80; // 패널 헤더 높이
  const availableHeight = screenHeight - bottomNavHeight;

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

  const handleParkingLotClick = (parkingLot: ParkingLot) => {
    setSelectedParkingLot(parkingLot);
    setPanelHeight(0.5); // 상세정보를 보여주기 위해 패널을 중간 크기로 설정
    onParkingLotSelect(parkingLot);
  };

  const handlePreviousParkingLot = () => {
    const newIndex = selectedParkingLotIndex > 0 ? selectedParkingLotIndex - 1 : sortedParkingLots.length - 1;
    onSelectedParkingLotIndexChange(newIndex);
    setSelectedParkingLot(sortedParkingLots[newIndex]);
  };

  const handleNextParkingLot = () => {
    const newIndex = selectedParkingLotIndex < sortedParkingLots.length - 1 ? selectedParkingLotIndex + 1 : 0;
    onSelectedParkingLotIndexChange(newIndex);
    setSelectedParkingLot(sortedParkingLots[newIndex]);
  };

  const handlePanelHeaderClick = () => {
    if (panelHeight === 0) {
      setPanelHeight(0.5); // 숨김 → 중간
    } else if (panelHeight === 0.5) {
      setPanelHeight(0.9); // 중간 → 전체
    } else {
      setPanelHeight(0.5); // 전체 → 중간
    }
  };

  const handleBackToList = () => {
    setSelectedParkingLot(null);
  };

  const handlePanEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const velocity = info.velocity.y;
    const dragDistance = info.offset.y;
    
    // 현재 패널 위치에서 드래그 방향과 거리를 고려
    if (Math.abs(velocity) > 400) {
      // 빠른 제스처 - velocity 기준으로 결정
      if (velocity > 0) {
        // 아래로 빠르게 드래그
        if (panelHeight === 0.9) {
          setPanelHeight(0.5); // 전체 → 중간
        } else if (panelHeight === 0.5) {
          setPanelHeight(0); // 중간 → 숨김
        }
      } else {
        // 위로 빠르게 드래그  
        if (panelHeight === 0) {
          setPanelHeight(0.5); // 숨김 → 중간
        } else if (panelHeight === 0.5) {
          setPanelHeight(0.9); // 중간 → 전체
        }
      }
    } else {
      // 느린 드래그 - 드래그 거리 기준으로 결정
      const threshold = availableHeight * 0.15; // 15% 이상 드래그해야 상태 변경
      
      if (Math.abs(dragDistance) > threshold) {
        if (dragDistance > 0) {
          // 아래로 드래그
          if (panelHeight === 0.9) {
            setPanelHeight(0.5);
          } else if (panelHeight === 0.5) {
            setPanelHeight(0);
          }
        } else {
          // 위로 드래그
          if (panelHeight === 0) {
            setPanelHeight(0.5);
          } else if (panelHeight === 0.5) {
            setPanelHeight(0.9);
          }
        }
      }
      // threshold 미만이면 원래 위치로 복귀 (현재 panelHeight 유지)
    }
  };

  // 패널 위치 계산 - 전체 확장 시 검색창 아래까지만
  const maxPanelHeight = availableHeight - searchBarHeight; // 하단 탭을 고려한 최대 높이
  const panelY = panelHeight === 0.9 
    ? searchBarHeight // 검색창 바로 아래
    : availableHeight * (1 - panelHeight);

  return (
    <div className="h-full relative">
      {/* Map Area */}
      <div className="absolute inset-0" style={{ paddingBottom: bottomNavHeight }}>
        <MapView 
          parkingLots={sortedParkingLots}
          onParkingLotSelect={handleParkingLotClick}
          showLocationButton={panelHeight < 0.8}
        />
      </div>

      {/* Search Bar - Fixed at top */}
      <div className="absolute top-0 left-0 right-0 z-40 p-4">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortOption={sortOption}
          onSortPress={() => {}}
        />
      </div>

      {/* Panel Preview Tab when closed */}
      {panelHeight === 0 && (
        <div className="absolute bottom-20 left-4 right-4 z-40">
          <div 
            className="bg-white rounded-t-2xl shadow-lg p-2 cursor-pointer"
            onClick={() => setPanelHeight(0.5)}
          >
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto" />
          </div>
        </div>
      )}

      {/* Sliding Panel */}
      <motion.div
        ref={panelRef}
        className="absolute left-0 right-0 bg-white rounded-t-3xl shadow-lg z-30"
        style={{
          height: panelHeight === 0.9 
            ? maxPanelHeight // 전체 확장 시 하단 탭 고려
            : availableHeight,
          y: panelY,
        }}
        animate={{ y: panelY }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        drag="y"
        dragConstraints={{ 
          top: searchBarHeight - 20, // 검색창 아래까지만 올라갈 수 있도록
          bottom: availableHeight * 1.05 
        }}
        dragElastic={0.05}
        onDragEnd={handlePanEnd}
      >
        {/* Panel Header */}
        <div className="p-4 border-b border-gray-100">
          <div 
            className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4 cursor-pointer"
            onClick={handlePanelHeaderClick}
          />
          <div className="flex items-center justify-between px-1">
            {selectedParkingLot ? (
              <>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleBackToList}
                    className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <h2 className="text-lg font-semibold">{selectedParkingLot.name}</h2>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => onToggleFavorite(selectedParkingLot.id)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <svg 
                      className={`w-5 h-5 ${selectedParkingLot.isFavorite ? 'text-yellow-500 fill-current' : 'text-gray-400'}`}
                      viewBox="0 0 24 24"
                      fill={selectedParkingLot.isFavorite ? 'currentColor' : 'none'}
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </button>
                  {onShowDiagram && (
                    <button
                      onClick={onShowDiagram}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                      title="주차장 도식도 보기"
                    >
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold">
                  주차장 목록 ({sortedParkingLots.length})
                </h2>
                <Select value={sortOption} onValueChange={(value: SortOption) => setSortOption(value)}>
                  <SelectTrigger className="w-auto h-auto text-blue-600 text-sm border-0 bg-transparent px-2 py-1 focus:ring-0 [&>svg]:hidden">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="거리순">거리순</SelectItem>
                    <SelectItem value="혼잡도순">혼잡도순</SelectItem>
                    <SelectItem value="빈자리순">빈자리순</SelectItem>
                    <SelectItem value="이름순">이름순</SelectItem>
                  </SelectContent>
                </Select>
              </>
            )}
          </div>
        </div>

        {/* Panel Content */}
        <div className="flex-1 min-h-0">
          {selectedParkingLot ? (
            <ScrollArea 
              className="h-full"
              style={{ 
                height: panelHeight === 0.9 
                  ? `${maxPanelHeight - panelHeaderHeight}px` 
                  : `${availableHeight * panelHeight - panelHeaderHeight}px` 
              }}
            >
              <motion.div 
                className="pb-6"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(event, info) => {
                  const swipeThreshold = 100;
                  if (info.offset.x > swipeThreshold) {
                    // 오른쪽으로 스와이프 - 이전 주차장
                    handlePreviousParkingLot();
                  } else if (info.offset.x < -swipeThreshold) {
                    // 왼쪽으로 스와이프 - 다음 주차장  
                    handleNextParkingLot();
                  }
                }}
              >
                <ParkingDetailContent 
                  parkingLot={selectedParkingLot}
                  onToggleFavorite={onToggleFavorite}
                />
              </motion.div>
            </ScrollArea>
          ) : (
            <ScrollArea 
              className="h-full"
              style={{ 
                height: panelHeight === 0.9 
                  ? `${maxPanelHeight - panelHeaderHeight}px` 
                  : `${availableHeight * panelHeight - panelHeaderHeight}px` 
              }}
            >
              {sortedParkingLots.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <p>검색 결과가 없습니다.</p>
                </div>
              ) : (
                <div className="px-4 py-2 pb-20 space-y-2">
                  {sortedParkingLots.map((parkingLot) => (
                    <ParkingListItem
                      key={parkingLot.id}
                      parkingLot={parkingLot}
                      onSelect={() => handleParkingLotClick(parkingLot)}
                      onToggleFavorite={() => onToggleFavorite(parkingLot.id)}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          )}
        </div>
      </motion.div>


    </div>
  );
};