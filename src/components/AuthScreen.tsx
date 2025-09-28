import React, { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import dkuLogo from 'figma:asset/772caa56fff0ebd350410d7fdd35c9e6add7a8e8.png';

interface AuthScreenProps {
  onLogin: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  if (isLogin) {
    return (
      <div className="h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex flex-col justify-center items-center px-6">
        {/* Logo */}
        <div className="text-center mb-12">
          <h1 className="text-white text-5xl font-bold mb-4">DanPark</h1>
          <p className="text-blue-200 text-lg">편안한 단국대 주차, 단주차</p>
        </div>

        {/* Login Form */}
        <div className="w-full max-w-sm space-y-4">
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-800 bg-white rounded px-2 py-1 text-sm font-medium">
              ID
            </div>
            <Input
              type="text"
              placeholder="아이디를 입력해주세요"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full h-14 pl-16 pr-4 bg-white rounded-xl border-0 text-gray-700 placeholder-gray-400"
            />
          </div>

          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-800 bg-white rounded px-2 py-1 text-sm font-medium">
              PW
            </div>
            <Input
              type="password"
              placeholder="비밀번호를 입력해주세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 pl-16 pr-4 bg-white rounded-xl border-0 text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Login Button */}
        <Button 
          onClick={handleSubmit}
          className="w-full max-w-sm bg-white text-blue-900 hover:bg-blue-50 py-4 mt-8 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-[0.98] text-lg font-medium"
        >
          로그인
        </Button>

        {/* Sign Up Link */}
        <div className="mt-6">
          <button 
            onClick={() => setIsLogin(false)}
            className="text-white underline hover:text-blue-200 transition-colors"
          >
            회원가입
          </button>
        </div>

        {/* Portal Login */}
        <div className="mt-8 w-full max-w-sm">
          <button className="w-full flex items-center justify-center px-4 py-4 bg-blue-700 hover:bg-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[0.98]">
            <img 
              src={dkuLogo} 
              alt="DKU Logo" 
              className="w-6 h-6 mr-3 filter brightness-0 invert"
            />
            단국대 포털로 로그인
          </button>
        </div>
      </div>
    );
  }

  // Sign Up Screen
  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-6 py-8 border-b border-gray-200">
        <div className="flex items-center">
          <button 
            onClick={() => setIsLogin(true)}
            className="mr-4 p-2"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-medium text-gray-900">회원가입</h1>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-gray-900 mb-4">1. 이름을 입력해주세요</label>
            <Input
              type="text"
              placeholder="ex. 김단국"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-14 border-0 border-b-2 border-gray-200 focus:border-blue-500 rounded-none bg-transparent text-gray-900 placeholder-gray-400"
            />
          </div>

          <div>
            <label className="block text-gray-900 mb-4">3. 아이디를 입력해주세요</label>
            <Input
              type="text"
              placeholder="ex. dankook"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full h-14 border-0 border-b-2 border-gray-200 focus:border-blue-500 rounded-none bg-transparent text-gray-900 placeholder-gray-400"
            />
          </div>

          <div>
            <label className="block text-gray-900 mb-4">4. 비밀번호를 입력해주세요</label>
            <Input
              type="password"
              placeholder=""
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 border-0 border-b-2 border-gray-200 focus:border-blue-500 rounded-none bg-transparent text-gray-900"
            />
          </div>
        </form>
      </div>

      {/* Sign Up Button */}
      <div className="px-6 pb-8">
        <Button 
          onClick={handleSubmit}
          className="w-full bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-xl text-lg font-medium"
        >
          회원가입
        </Button>
      </div>
    </div>
  );
};