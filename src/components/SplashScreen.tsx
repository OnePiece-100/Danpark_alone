import React from 'react';
import danparkLogo from 'figma:asset/eedc213631dafd0e48fae0f869996b5b2cb0f07a.png';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  React.useEffect(() => {
    // 2.5초 후 스플래시 화면 종료
    const timer = setTimeout(() => {
      onFinish();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="h-screen w-full bg-blue-900 flex items-center justify-center">
      {/* 메인 로고 */}
      <div className="text-center">
        {/* DanPark 로고 이미지 */}
        <div>
          <img 
            src={danparkLogo} 
            alt="DanPark Logo" 
            className="w-64 h-auto mx-auto"
          />
        </div>
      </div>
    </div>
  );
};