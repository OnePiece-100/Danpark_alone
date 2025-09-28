import React from 'react';

interface MyPageScreenProps {
  onNavigateToSettings: () => void;
}

export const MyPageScreen: React.FC<MyPageScreenProps> = ({ onNavigateToSettings }) => {

  // 목업 사용자 정보
  const userInfo = {
    name: '김단국',
    email: 'student@dankook.ac.kr',
    studentId: '32200000',
    department: '소프트웨어학과'
  };

  // 목업 주차 기록
  const parkingHistory = [
    {
      id: '1',
      parkingLot: '소프트웨어ICT 주차장',
      date: '2024-01-15',
      time: '09:30 - 16:20',
      duration: '6시간 50분'
    },
    {
      id: '2',
      parkingLot: '글로컬 주차장',
      date: '2024-01-14',
      time: '10:15 - 14:30',
      duration: '4시간 15분'
    },
    {
      id: '3',
      parkingLot: '주차빌딩',
      date: '2024-01-13',
      time: '08:45 - 18:00',
      duration: '9시간 15분'
    }
  ];

  return (
    <div className="h-screen bg-gray-50 overflow-y-auto pb-24">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="p-4 border-b border-gray-100">
          <h1 className="text-xl font-semibold text-gray-900 text-center">마이페이지</h1>
        </div>
      </div>

      <div className="flex-1">
        {/* User Profile Section */}
        <div className="bg-white mx-4 mt-4 rounded-xl p-6 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">
                {userInfo.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900">{userInfo.name}</h2>
              <p className="text-sm text-gray-600">{userInfo.department}</p>
              <p className="text-sm text-gray-500">{userInfo.studentId}</p>
            </div>
            <button
              onClick={onNavigateToSettings}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mx-4 mt-4">
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-900">주차 기록</span>
              </div>
            </button>

            <button className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-900">이용 통계</span>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Parking History */}
        <div className="mx-4 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">최근 주차 기록</h3>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {parkingHistory.map((record, index) => (
              <div key={record.id} className={`p-4 ${index !== parkingHistory.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{record.parkingLot}</h4>
                    <p className="text-sm text-gray-600">{record.date}</p>
                    <p className="text-sm text-gray-500">{record.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-600">{record.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="mx-4 mt-6">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <button className="w-full p-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-900">고객센터</span>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>

            <button className="w-full p-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-900">공지사항</span>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>

            <button 
              onClick={onNavigateToSettings}
              className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-900">설정</span>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <div className="mx-4 mt-6 mb-6">
          <button className="w-full p-4 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors">
            <span className="font-medium">로그아웃</span>
          </button>
        </div>
      </div>
    </div>
  );
};