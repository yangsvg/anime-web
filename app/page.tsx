'use client';

import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, Image as ImageIcon, Loader2 } from 'lucide-react';
import Image from 'next/image';
import ComparisonSlider from '@/components/ComparisonSlider';

interface GenerateResult {
  originalUrl: string;
  resultUrl: string;
}

// 风格选项
const STYLE_OPTIONS = [
  { value: 0, label: '复古漫画', icon: '🎨' },
  { value: 1, label: '3D童话', icon: '🧸' },
  { value: 2, label: '二次元', icon: '✨' },
  { value: 3, label: '小清新', icon: '🌸' },
  { value: 4, label: '未来科技', icon: '🤖' },
  { value: 5, label: '国画古风', icon: '🏮' },
  { value: 6, label: '将军百战', icon: '⚔️' },
  { value: 7, label: '炫彩卡通', icon: '🎪' },
  { value: 8, label: '清雅国风', icon: '🎋' },
  { value: 9, label: '喜迎新年', icon: '🧧' },
];

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [error, setError] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState(2); // 默认二次元

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError('');
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp'],
    },
    maxFiles: 1,
    multiple: false,
  });

  const handleGenerate = async () => {
    if (!selectedFile) return;

    setIsGenerating(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('styleIndex', selectedStyle.toString());

      const response = await fetch('/api/generate', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '生成失败');
      }

      setResult({
        originalUrl: data.originalUrl,
        resultUrl: data.resultUrl,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : '发生未知错误');
      console.error('生成错误:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 text-white">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* 标题区域 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-3 md:mb-4">
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-purple-400" />
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              照片漫画化
            </h1>
          </div>
          <p className="text-zinc-400 text-base md:text-lg px-4">
            使用 AI 将你的照片转换为精美的二次元漫画风格
          </p>
        </motion.div>

        {/* 主内容区域 */}
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              {/* 上传区域 */}
              <div
                {...getRootProps()}
                className={`
                  relative overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer
                  ${isDragActive 
                    ? 'border-purple-400 bg-purple-500/10 scale-105' 
                    : 'border-zinc-700 bg-zinc-800/50 backdrop-blur-xl hover:border-purple-500/50'
                  }
                `}
              >
                <input {...getInputProps()} />
                
                {/* 背景动画 */}
                {!previewUrl && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                )}

                <div className="relative p-8 md:p-16">
                  {!previewUrl ? (
                    <div className="text-center">
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <Upload className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 text-purple-400" />
                      </motion.div>
                      <h3 className="text-lg md:text-2xl font-semibold mb-2 px-4">
                        {isDragActive ? '释放以上传' : '点击上传照片'}
                      </h3>
                      <p className="text-sm md:text-base text-zinc-400">
                        支持 PNG、JPG、WEBP 格式
                      </p>
                    </div>
                  ) : (
                    <div className="relative flex justify-center">
                      {/* 预览图片 */}
                      <div className="relative max-h-96 max-w-full">
                        <Image
                          src={previewUrl}
                          alt="预览"
                          width={800}
                          height={600}
                          className="max-h-96 w-auto rounded-xl shadow-2xl"
                          unoptimized
                        />
                      </div>

                      {/* 加载状态 - 扫描线动画 */}
                      {isGenerating && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <div className="text-center">
                            {/* 扫描线动画 */}
                            <div className="relative w-64 h-64 mx-auto mb-6">
                              <div className="absolute inset-0 border-2 border-purple-500 rounded-xl" />
                              <motion.div
                                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent"
                                animate={{
                                  top: ['0%', '100%'],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                              />
                              <motion.div
                                className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-pink-400 to-transparent"
                                animate={{
                                  left: ['0%', '100%'],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                              />
                            </div>
                            
                            <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-purple-400" />
                            <p className="text-xl font-semibold text-purple-300">
                              AI 正在重绘...
                            </p>
                            <p className="text-sm text-zinc-400 mt-2">
                              这可能需要 30-60 秒
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* 风格选择器 */}
              {previewUrl && !isGenerating && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <h3 className="text-center text-sm md:text-base font-medium text-zinc-300">
                    选择转换风格
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-3 px-4">
                    {STYLE_OPTIONS.map((style) => (
                      <button
                        key={style.value}
                        onClick={() => setSelectedStyle(style.value)}
                        className={`
                          px-3 py-2.5 rounded-lg font-medium text-xs md:text-sm transition-all
                          flex flex-col items-center gap-1
                          ${selectedStyle === style.value
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 scale-105'
                            : 'bg-zinc-800/50 text-zinc-400 hover:bg-zinc-700/50 hover:text-white'
                          }
                        `}
                      >
                        <span className="text-lg md:text-xl">{style.icon}</span>
                        <span>{style.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* 错误提示 */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-300 text-center"
                >
                  {error}
                </motion.div>
              )}

              {/* 操作按钮 */}
              {previewUrl && !isGenerating && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
                >
                  <button
                    onClick={handleReset}
                    className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors font-medium text-sm sm:text-base"
                  >
                    重新选择
                  </button>
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all font-medium shadow-lg shadow-purple-500/50 flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <Sparkles className="w-5 h-5" />
                    开始生成
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              {/* 对比滑块 */}
              <div className="bg-zinc-800/50 backdrop-blur-xl rounded-3xl p-8 border border-zinc-700">
                <ComparisonSlider
                  beforeImage={result.originalUrl}
                  afterImage={result.resultUrl}
                  beforeLabel="原图"
                  afterLabel="漫画风格"
                />
              </div>

              {/* 成功提示 */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-green-500/10 border border-green-500/50 text-green-300 text-center"
              >
                <ImageIcon className="w-6 h-6 inline-block mr-2" />
                生成成功！拖动中间的滑块对比效果
              </motion.div>

              {/* 操作按钮 */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors font-medium text-sm sm:text-base"
                >
                  生成新图片
                </button>
                <a
                  href={result.resultUrl}
                  download="anime-style.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all font-medium shadow-lg shadow-purple-500/50 text-center text-sm sm:text-base"
                >
                  下载图片
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 页脚 */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center text-zinc-500 text-sm"
        >
          <p>使用阿里云通义万相 AI 技术驱动</p>
        </motion.footer>
      </div>
    </div>
  );
}
