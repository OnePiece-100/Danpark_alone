import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const [notifications, setNotifications] = useState(true);
  const [locationPermission, setLocationPermission] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [vibration, setVibration] = useState(false);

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
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">설정</h2>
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* 앱 설정 */}
          <div className="mb-6">
            <h3 className="text-base font-medium text-gray-900 mb-4">앱 설정</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <h4 className="font-medium text-gray-900">알림 허용</h4>
                  <p className="text-sm text-gray-500">주차장 정보 업데이트 알림</p>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <h4 className="font-medium text-gray-900">위치 서비스</h4>
                  <p className="text-sm text-gray-500">내 위치 기반 주차장 정보</p>
                </div>
                <button
                  onClick={() => setLocationPermission(!locationPermission)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    locationPermission ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      locationPermission ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <h4 className="font-medium text-gray-900">자동 새로고침</h4>
                  <p className="text-sm text-gray-500">주차장 현황 자동 업데이트</p>
                </div>
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    autoRefresh ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      autoRefresh ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <h4 className="font-medium text-gray-900">진동 피드백</h4>
                  <p className="text-sm text-gray-500">버튼 터치 시 진동</p>
                </div>
                <button
                  onClick={() => setVibration(!vibration)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    vibration ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      vibration ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* 계정 설정 */}
          <div className="mb-6">
            <h3 className="text-base font-medium text-gray-900 mb-4">계정 설정</h3>
            
            <div className="space-y-2">
              <button className="w-full p-3 text-left hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">개인정보 수정</span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>

              <button className="w-full p-3 text-left hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">비밀번호 변경</span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            </div>
          </div>

          {/* 정보 */}
          <div className="mb-6">
            <h3 className="text-base font-medium text-gray-900 mb-4">정보</h3>
            
            <div className="space-y-2">
              <button className="w-full p-3 text-left hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">이용약관</span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>

              <button className="w-full p-3 text-left hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">개인정보처리방침</span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>

              <div className="p-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">앱 버전</span>
                  <span className="text-gray-500">1.0.0</span>
                </div>
              </div>
            </div>
          </div>

          {/* 위험 영역 */}
          <div className="mb-6">
            <h3 className="text-base font-medium text-red-600 mb-4">위험 영역</h3>
            
            <div className="space-y-2">
              <button className="w-full p-3 text-left hover:bg-red-50 rounded-xl transition-colors">
                <span className="font-medium text-red-600">계정 삭제</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};