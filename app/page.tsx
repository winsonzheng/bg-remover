'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [creditsUsed, setCreditsUsed] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 检查文件大小（限制 10MB）
      if (file.size > 10 * 1024 * 1024) {
        setError('图片大小不能超过 10MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setProcessedImage(null);
        setError(null);
        setCreditsUsed(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeBackground = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);
    
    try {
      // 将 base64 转换为 Blob
      const base64Response = await fetch(selectedImage);
      const blob = await base64Response.blob();

      const formData = new FormData();
      formData.append('image', blob);

      const response = await fetch('/api/remove-bg', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '处理失败');
      }

      // 获取消耗的积分
      const credits = response.headers.get('X-Credits-Charged');
      if (credits) {
        setCreditsUsed(credits);
      }

      const resultBlob = await response.blob();
      const resultUrl = URL.createObjectURL(resultBlob);
      setProcessedImage(resultUrl);
    } catch (error) {
      console.error('Error:', error);
      setError(error instanceof Error ? error.message : '处理失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!processedImage) return;
    const a = document.createElement('a');
    a.href = processedImage;
    a.download = 'removed-bg.png';
    a.click();
  };

  const resetAll = () => {
    setSelectedImage(null);
    setProcessedImage(null);
    setError(null);
    setCreditsUsed(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            AI 背景移除工具
          </h1>
          <p className="text-gray-600 text-lg">
            上传图片，一键去除背景 ✨
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          {/* 上传区域 */}
          {!selectedImage && (
            <div className="mb-6">
              <label className="flex flex-col items-center justify-center w-full h-72 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all duration-300">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg className="w-16 h-16 mb-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="mb-2 text-lg font-semibold text-gray-700">
                    点击上传或拖拽图片
                  </p>
                  <p className="text-sm text-gray-500">
                    支持 PNG, JPG, WebP（最大 10MB）
                  </p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </label>
            </div>
          )}

          {/* 错误提示 */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">❌ {error}</p>
            </div>
          )}

          {/* 图片预览和处理 */}
          {selectedImage && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* 原图 */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-700">原图</h3>
                    <button
                      onClick={resetAll}
                      className="text-sm text-gray-500 hover:text-gray-700"
                    >
                      重新上传
                    </button>
                  </div>
                  <div className="relative w-full h-80 bg-gray-100 rounded-lg overflow-hidden shadow-md">
                    <Image
                      src={selectedImage}
                      alt="Original"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* 处理后 */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-700">
                    处理后
                    {creditsUsed && (
                      <span className="ml-2 text-xs text-purple-600 font-normal">
                        (消耗 {creditsUsed} 积分)
                      </span>
                    )}
                  </h3>
                  <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-md bg-[linear-gradient(45deg,#f0f0f0_25%,transparent_25%,transparent_75%,#f0f0f0_75%,#f0f0f0),linear-gradient(45deg,#f0f0f0_25%,transparent_25%,transparent_75%,#f0f0f0_75%,#f0f0f0)] bg-[length:20px_20px] bg-[position:0_0,10px_10px]">
                    {processedImage ? (
                      <Image
                        src={processedImage}
                        alt="Processed"
                        fill
                        className="object-contain"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        {loading ? (
                          <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-3"></div>
                            <p className="text-gray-500">AI 处理中...</p>
                          </div>
                        ) : (
                          <p className="text-gray-400">等待处理</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-4">
                <button
                  onClick={removeBackground}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  {loading ? '处理中...' : '🪄 移除背景'}
                </button>
                
                {processedImage && (
                  <button
                    onClick={downloadImage}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    📥 下载图片
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 说明 */}
        <div className="mt-8 text-center space-y-2">
          <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎯</span>
              <span>高精度 AI 识别</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">⚡</span>
              <span>秒级处理</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🔒</span>
              <span>安全可靠</span>
            </div>
          </div>
          <p className="text-xs text-gray-500">
            由 Remove.bg API 提供技术支持
          </p>
        </div>
      </div>
    </main>
  );
}
