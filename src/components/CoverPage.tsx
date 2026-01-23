import React from 'react';
import coverImage from '@/assets/front-view.png';

export default function CoverPage() {
  const keyFeatures = [
    { icon: '🖥️', title: 'intel i7', subtitle: '高性能处理器' },
    { icon: '📺', title: '15.6英寸', subtitle: '1000 nits高亮屏' },
    { icon: '🎥', title: '中兴视频会议', subtitle: '支持SIP/H.323' },
    { icon: '🛡️', title: 'IP67', subtitle: '防护等级' },
    { icon: '🔋', title: '25000mAh电池', subtitle: '7小时续航' },
    { icon: '🔊', title: '音频矩阵', subtitle: '4进4出' },
    { icon: '📍', title: '北斗定位', subtitle: '精准导航' },
    { icon: '📶', title: '5G网络', subtitle: '无线AP功能' },
  ];

  return (
    <div className="h-full flex flex-col relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50">
      {/* 顶部标题区域 */}
      <div className="px-12 pt-10 pb-6">
        <div className="flex items-center justify-between">
          <div>
            {/* <h1 className="text-4xl font-bold text-blue-900 mb-2">便携移动应急指挥箱</h1> */}
            <div className="h-1 w-24 bg-blue-600"></div>
          </div>
          {/* <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-400"></div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-slate-400"></div>
            <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-indigo-400"></div>
          </div> */}
        </div>
      </div>

      {/* 中间内容区域 */}
      <div className="flex-1 flex flex-col px-12" style={{ margin: '50px 0' }}>
        {/* 产品图片 */}
        <div className="flex justify-center py-6">
          <div className="relative bg-white rounded-xl p-6 shadow-lg border border-slate-200">
            <img 
              src={coverImage} 
              alt="便携移动应急指挥箱 DP-1000V" 
              width="400" 
              height="300"
              className="object-contain"
            />
          </div>
        </div>

        {/* 产品标题 */}
        <div className="text-center mb-6">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-500 text-white px-10 py-4 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold">DP-1000V</h2>
            <p className="text-lg opacity-90">便携移动应急指挥箱</p>
          </div>
        </div>

        {/* 关键特性卡片 */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {keyFeatures.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg p-3 shadow text-center border border-slate-100"
            >
              <div className="text-2xl mb-1 flex justify-center items-center">
                {typeof feature.icon === 'function' ? (
                  <feature.icon className="w-6 h-6" />
                ) : (
                  feature.icon
                )}
              </div>
              <div className="font-semibold text-slate-800">{feature.title}</div>
              <div className="text-xs text-slate-500">{feature.subtitle}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部信息 */}
      <div className="px-12 py-4 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm">产品宣传手册</p>
            <p className="text-xs opacity-50">Professional Product Brochure</p>
          </div>
          <div className="text-right">
            <p className="text-sm">专业指挥箱</p>
            <p className="text-xs opacity-50">第 1 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}
