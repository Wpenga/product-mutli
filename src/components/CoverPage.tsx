import React from 'react';

export default function CoverPage() {
  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-50"></div>
      
      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header */}
        <div className="pt-16 px-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl mb-2" style={{ color: '#1E40AF' }}>国产飞腾半加固笔记本</h1>
              <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-blue-400"></div>
            </div>
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 border-2 border-blue-500"></div>
              <div className="w-12 h-12 rounded-full bg-slate-100 border-2 border-slate-400"></div>
              <div className="w-12 h-12 rounded-full bg-indigo-100 border-2 border-indigo-400"></div>
            </div>
          </div>
        </div>

        {/* Main Product Image */}
        <div className="flex-1 flex items-center justify-center px-16">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 blur-3xl"></div>
            <img 
              src="../../docs/正视图.jpg" 
              alt="国产飞腾半加固笔记本 EPG-3000M" 
              className="relative z-10 w-full max-w-2xl drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Product Title */}
        <div className="px-16 pb-16">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-6 rounded-2xl shadow-xl">
            <h2 className="text-4xl mb-2">EPG-3000M 国产飞腾半加固笔记本</h2>
            <p className="text-xl opacity-90">Domestic FT Semi-ruggedized Laptop</p>
          </div>
          
          {/* Key Features */}
          <div className="grid grid-cols-5 gap-4 mt-8">
            <div className="text-center p-4 bg-white rounded-xl shadow-md border-2 border-blue-100">
              <div className="text-2xl mb-1">飞腾D3000M</div>
              <div className="text-sm text-slate-600">8核处理器</div>
            </div>
            <div className="text-center p-4 bg-white rounded-xl shadow-md border-2 border-indigo-100">
              <div className="text-2xl mb-1">国产系统</div>
              <div className="text-sm text-slate-600">银河麒麟、UOS</div>
            </div>
            <div className="text-center p-4 bg-white rounded-xl shadow-md border-2 border-slate-100">
              <div className="text-2xl mb-1">GPS/北斗</div>
              <div className="text-sm text-slate-600">GLONASS</div>
            </div>
            <div className="text-center p-4 bg-white rounded-xl shadow-md border-2 border-purple-100">
              <div className="text-2xl mb-1">IP65</div>
              <div className="text-sm text-slate-600">防护等级</div>
            </div>
            <div className="text-center p-4 bg-white rounded-xl shadow-md border-2 border-green-100">
              <div className="text-2xl mb-1">6小时</div>
              <div className="text-sm text-slate-600">续航时间</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 px-16 py-6 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-75">产品宣传手册</p>
            <p className="text-xs opacity-50">Professional Product Brochure</p>
          </div>
          <div className="text-right">
            <p className="text-sm">2026版</p>
            <p className="text-xs opacity-50">第 1 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}