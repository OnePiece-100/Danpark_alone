import React, { useState } from 'react';
import { MainScreen } from './components/MainScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { MyPageScreen } from './components/MyPageScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { ParkingLotDiagramModal } from './components/ParkingLotDiagramModal';
import { SplashScreen } from './components/SplashScreen';
import { AuthScreen } from './components/AuthScreen';

export type CongestionLevel = '여유' | '보통' | '혼잡' | '만차';
export type SortOption = '거리순' | '혼잡도순' | '빈자리순' | '이름순';

export interface ParkingLot {
  id: string;
  name: string;
  currentParked: number;
  totalSpaces: number;
  congestionLevel: CongestionLevel;
  distance: number; // in meters
  isFavorite: boolean;
  location: {
    lat: number;
    lng: number;
  };
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentTab, setCurrentTab] = useState<'explore' | 'favorites' | 'my' | 'settings'>('explore');
  const [showExplorePanel, setShowExplorePanel] = useState(false);
  const [selectedParkingLotIndex, setSelectedParkingLotIndex] = useState(0);

  const [showDiagram, setShowDiagram] = useState(false);
  const [parkingLots, setParkingLots] = useState<ParkingLot[]>([
    {
      id: '1',
      name: '야외주차장',
      currentParked: 85,
      totalSpaces: 100,
      congestionLevel: '혼잡',
      distance: 120,
      isFavorite: false,
      location: { lat: 36.8195, lng: 127.1485 }
    },
    {
      id: '2',
      name: '소프트웨어ICT 주차장',
      currentParked: 45,
      totalSpaces: 80,
      congestionLevel: '보통',
      distance: 200,
      isFavorite: true,
      location: { lat: 36.8190, lng: 127.1490 }
    },
    {
      id: '3',
      name: '글로컬 주차장',
      currentParked: 20,
      totalSpaces: 60,
      congestionLevel: '여유',
      distance: 350,
      isFavorite: false,
      location: { lat: 36.8185, lng: 127.1495 }
    },
    {
      id: '4',
      name: '주차빌딩',
      currentParked: 150,
      totalSpaces: 150,
      congestionLevel: '만차',
      distance: 180,
      isFavorite: true,
      location: { lat: 36.8200, lng: 127.1480 }
    },
    {
      id: '5',
      name: '실험동 주차장',
      currentParked: 35,
      totalSpaces: 70,
      congestionLevel: '보통',
      distance: 280,
      isFavorite: false,
      location: { lat: 36.8175, lng: 127.1500 }
    },
    {
      id: '6',
      name: '박물관 주차장',
      currentParked: 15,
      totalSpaces: 40,
      congestionLevel: '여유',
      distance: 450,
      isFavorite: false,
      location: { lat: 36.8180, lng: 127.1505 }
    },
    {
      id: '7',
      name: '기숙사 주차장',
      currentParked: 90,
      totalSpaces: 120,
      congestionLevel: '혼잡',
      distance: 600,
      isFavorite: true,
      location: { lat: 36.8170, lng: 127.1510 }
    },
    {
      id: '8',
      name: '체육관 주차장',
      currentParked: 25,
      totalSpaces: 50,
      congestionLevel: '보통',
      distance: 380,
      isFavorite: false,
      location: { lat: 36.8165, lng: 127.1515 }
    },
    {
      id: '9',
      name: '법학관 주차장',
      currentParked: 40,
      totalSpaces: 40,
      congestionLevel: '만차',
      distance: 320,
      isFavorite: false,
      location: { lat: 36.8205, lng: 127.1475 }
    },
    {
      id: '10',
      name: '인상사 주차장',
      currentParked: 10,
      totalSpaces: 30,
      congestionLevel: '여유',
      distance: 750,
      isFavorite: false,
      location: { lat: 36.8160, lng: 127.1520 }
    }
  ]);

  const toggleFavorite = (id: string) => {
    setParkingLots(prev => 
      prev.map(lot => 
        lot.id === id ? { ...lot, isFavorite: !lot.isFavorite } : lot
      )
    );
  };

  const handleParkingLotSelect = (parkingLot: ParkingLot) => {
    const index = parkingLots.findIndex(lot => lot.id === parkingLot.id);
    if (index !== -1) {
      setSelectedParkingLotIndex(index);
    }
  };

  const handleShowDiagram = () => {
    setShowDiagram(true);
  };

  const renderCurrentScreen = () => {
    switch (currentTab) {
      case 'explore':
        return (
          <MainScreen 
            parkingLots={parkingLots}
            onParkingLotSelect={handleParkingLotSelect}
            onToggleFavorite={toggleFavorite}
            shouldShowPanel={showExplorePanel}
            onShowDiagram={handleShowDiagram}
            selectedParkingLotIndex={selectedParkingLotIndex}
            onSelectedParkingLotIndexChange={setSelectedParkingLotIndex}
          />
        );
      case 'favorites':
        return (
          <FavoritesScreen 
            parkingLots={parkingLots.filter(lot => lot.isFavorite)}
            onParkingLotSelect={handleParkingLotSelect}
            onToggleFavorite={toggleFavorite}
          />
        );
      case 'my':
        return <MyPageScreen onNavigateToSettings={() => setCurrentTab('settings')} />;
      case 'settings':
        return <SettingsScreen onBack={() => setCurrentTab('my')} />;
      default:
        return null;
    }
  };

  // 스플래시 화면 표시
  if (isLoading) {
    return <SplashScreen onFinish={() => setIsLoading(false)} />;
  }

  // 로그인/회원가입 화면 표시
  if (!isAuthenticated) {
    return <AuthScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="h-screen bg-gray-50 relative overflow-hidden">
      {renderCurrentScreen()}
      
      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
        <div className="flex justify-around">
          <button
            onClick={() => {
              setCurrentTab('explore');
              setShowExplorePanel(true);
              // 패널이 올라간 후 flag 리셋
              setTimeout(() => setShowExplorePanel(false), 100);
            }}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
              currentTab === 'explore' ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
            }`}
          >
            <div className="w-6 h-6 mb-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            탐색
          </button>
          
          <button
            onClick={() => setCurrentTab('favorites')}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
              currentTab === 'favorites' ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
            }`}
          >
            <div className="w-6 h-6 mb-1">
              <svg viewBox="0 0 24 24" fill={currentTab === 'favorites' ? 'currentColor' : 'none'} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            즐겨찾기
          </button>
          
          <button
            onClick={() => setCurrentTab('my')}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
              currentTab === 'my' ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
            }`}
          >
            <div className="w-6 h-6 mb-1">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
            마이
          </button>
        </div>
      </nav>

      {/* Diagram Modal */}
      {showDiagram && (
        <ParkingLotDiagramModal
          parkingLot={parkingLots[selectedParkingLotIndex]}
          onClose={() => setShowDiagram(false)}
        />
      )}
    </div>
  );
}