import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import { Sparkles, Loader2, Calendar, Star } from 'lucide-react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const zodiacSigns = [
  { id: 'aries', name: '牡羊座', icon: '♈', date: '3/21 - 4/19', color: 'bg-red-100 text-red-800 border-red-200', active: 'ring-red-500' },
  { id: 'taurus', name: '金牛座', icon: '♉', date: '4/20 - 5/20', color: 'bg-green-100 text-green-800 border-green-200', active: 'ring-green-500' },
  { id: 'gemini', name: '雙子座', icon: '♊', date: '5/21 - 6/20', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', active: 'ring-yellow-500' },
  { id: 'cancer', name: '巨蟹座', icon: '♋', date: '6/21 - 7/22', color: 'bg-slate-100 text-slate-800 border-slate-200', active: 'ring-slate-500' },
  { id: 'leo', name: '獅子座', icon: '♌', date: '7/23 - 8/22', color: 'bg-orange-100 text-orange-800 border-orange-200', active: 'ring-orange-500' },
  { id: 'virgo', name: '處女座', icon: '♍', date: '8/23 - 9/22', color: 'bg-emerald-100 text-emerald-800 border-emerald-200', active: 'ring-emerald-500' },
  { id: 'libra', name: '天秤座', icon: '♎', date: '9/23 - 10/22', color: 'bg-pink-100 text-pink-800 border-pink-200', active: 'ring-pink-500' },
  { id: 'scorpio', name: '天蠍座', icon: '♏', date: '10/23 - 11/21', color: 'bg-purple-100 text-purple-800 border-purple-200', active: 'ring-purple-500' },
  { id: 'sagittarius', name: '射手座', icon: '♐', date: '11/22 - 12/21', color: 'bg-indigo-100 text-indigo-800 border-indigo-200', active: 'ring-indigo-500' },
  { id: 'capricorn', name: '魔羯座', icon: '♑', date: '12/22 - 1/19', color: 'bg-stone-200 text-stone-800 border-stone-300', active: 'ring-stone-500' },
  { id: 'aquarius', name: '水瓶座', icon: '♒', date: '1/20 - 2/18', color: 'bg-cyan-100 text-cyan-800 border-cyan-200', active: 'ring-cyan-500' },
  { id: 'pisces', name: '雙魚座', icon: '♓', date: '2/19 - 3/20', color: 'bg-blue-100 text-blue-800 border-blue-200', active: 'ring-blue-500' },
];

export default function App() {
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleQuery = async () => {
    if (!selectedSign) return;

    setLoading(true);
    setResult(null);
    setError(null);

    const sign = zodiacSigns.find((s) => s.id === selectedSign);

    try {
      const prompt = `你是一位專業的占星師。請以繁體中文為「${sign?.name}」提供一份詳細的今日運勢報告。
報告內容請包含以下部分，並使用 Markdown 格式排版：
1. **今日整體運勢** (簡短的一段話總結)
2. **各項運勢指數** (請給出 1 到 5 顆星，例如：愛情運：⭐⭐⭐⭐)
   - 愛情運
   - 事業運
   - 財運
3. **職場工作行動計畫建議** (提供 3 個具體且可執行的今日工作/職場行動建議)
4. **幸運指南**
   - 幸運色
   - 幸運數字
   - 幸運方位
5. **給${sign?.name}的今日建議** (一段溫暖且具體的建議)

請確保語氣專業、溫暖且充滿正能量。`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setResult(response.text || '無法取得運勢，請稍後再試。');
    } catch (err) {
      console.error(err);
      setError('發生錯誤，請檢查網路連線或稍後再試。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-200">
      <div className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 bg-indigo-100 text-indigo-600 rounded-full mb-4"
          >
            <Star className="w-8 h-8" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            星象占卜系統
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            選擇你的星座，讓 AI 占星師為你解讀今日的星象指引與幸運密碼。
          </motion.p>
        </div>

        {/* Zodiac Grid */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10"
        >
          {zodiacSigns.map((sign) => {
            const isSelected = selectedSign === sign.id;
            return (
              <button
                key={sign.id}
                onClick={() => setSelectedSign(sign.id)}
                className={`relative flex flex-col items-center p-4 rounded-2xl border-2 transition-all duration-200 ${
                  isSelected 
                    ? `border-transparent ring-2 ring-offset-2 ${sign.active} ${sign.color} shadow-md scale-105` 
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm hover:bg-slate-50'
                }`}
              >
                <span className="text-4xl mb-2" role="img" aria-label={sign.name}>
                  {sign.icon}
                </span>
                <span className="font-medium text-slate-800 mb-1">{sign.name}</span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {sign.date}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Action Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mb-12"
        >
          <button
            onClick={handleQuery}
            disabled={!selectedSign || loading}
            className={`flex items-center gap-2 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 ${
              !selectedSign
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : loading
                ? 'bg-indigo-400 text-white cursor-wait'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-1'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                正在解讀星象...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                查看今日運勢
              </>
            )}
          </button>
        </motion.div>

        {/* Results Area */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-center"
          >
            {error}
          </motion.div>
        )}

        {result && !loading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-6 text-white">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Star className="w-6 h-6 fill-current" />
                {zodiacSigns.find(s => s.id === selectedSign)?.name} 今日運勢報告
              </h2>
            </div>
            <div className="p-8 prose prose-slate prose-indigo max-w-none prose-headings:font-semibold prose-h3:text-indigo-600">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
