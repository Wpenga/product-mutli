import React from 'react';
import { Cpu, Shield, Wifi, Battery, MapPin, Video, Mic, Monitor } from 'lucide-react';
import bSideImage from '@/assets/side-b.png';

export default function ProductOverview() {
  const features = [
    {
      icon: Cpu,
      title: '高性能处理器',
      // subtitle: '强劲计算',
      color: 'from-blue-500 to-blue-600',
      items: [
        'intel i7处理器，性能强劲',
        '16G内存，多任务处理流畅',
        '1TB SSD高速存储'
      ]
    },
    {
      icon: Monitor,
      title: '高清高亮显示',
      // subtitle: '清晰可视',
      color: 'from-orange-500 to-orange-600',
      items: [
        '15.6英寸FHD (1920×1080)',
        '1000 nits高亮度，阳光下可视',
        // '集成显卡'
      ]
    },
    {
      icon: Video,
      title: '中兴视频会议',
      // subtitle: '远程协作',
      color: 'from-green-500 to-green-600',
      items: [
        '内置中兴视频会议终端',
        '支持SIP和H.323协议',
        // '可接入华为、中兴等品牌MCU'
      ]
    },
    {
      icon: Mic,
      title: '音频矩阵系统',
      // subtitle: '专业音质',
      color: 'from-purple-500 to-purple-600',
      items: [
        '内置音频矩阵',
        // // '支持会议模式、PC模式切换',
        '1×3.5mm输入、卡农口'
      ]
    },
    {
      icon: MapPin,
      title: '北斗定位系统',
      // subtitle: '精准导航',
      color: 'from-red-500 to-red-600',
      items: [
        '单北斗定位，精准导航',
        '内置1080P摄像头',
        // '适用于户外应急指挥场景'
      ]
    },
    {
      icon: Wifi,
      title: '多网络连接',
      // subtitle: '全面覆盖',
      color: 'from-indigo-500 to-indigo-600',
      items: [
        '2×RJ45 LAN + 1×RJ45 WAN',
        'WIFI无线连接',
        '5G网络，具备无线AP功能'
      ]
    },
    {
      icon: Shield,
      title: '加固防护设计',
      // subtitle: '耐用可靠',
      color: 'from-teal-500 to-teal-600',
      items: [
        'IP67防护等级，防尘防水',
        // '工作温度：-10℃ ~ +50℃',
        // '尺寸：466.9×371.4×174.9mm'
      ]
    },
    {
      icon: Battery,
      title: '持久续航能力',
      // subtitle: '长时工作',
      color: 'from-amber-500 to-amber-600',
      items: [
        'AC 220V/DC 12V',
        '内置25000mAh电池，续航7小时',
        '满足应急需求'
      ]
    }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-12 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">DP-1000V 便携移动应急指挥箱</h1>
            <p className="text-lg opacity-90">产品特性概览</p>
          </div>
          <div className="text-5xl opacity-20 font-bold">02</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-12 py-6 overflow-auto">
        <div className="grid grid-cols-12 gap-4">
          {/* Left Column - Product Image */}
          <div className="col-span-4">
            <div className="bg-white rounded-xl py-1 px-6 shadow border border-slate-150 mb-4 h-full">
              <img 
                src={bSideImage} 
                alt="便携移动应急指挥箱" 
                className="mx-auto object-contain"
                width="300" 
                height="350"
              />
            </div>
          </div>

          {/* Middle Column - Description */}
          <div className="col-span-4">
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-5 rounded-xl shadow h-full flex flex-col justify-center">
              <h3 className="text-xl font-bold mb-2">专业应急指挥平台</h3>
              <p className="text-sm opacity-90">集成视频会议、音频矩阵、多网络连接，为应急指挥提供全方位解决方案</p>
            </div>
          </div>

          {/* Right Column - First Feature Card */}
          <div className="col-span-4">
            <div className="bg-white rounded-lg shadow border border-slate-100 p-4 h-full">
              <div className="flex items-start gap-3">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${features[0].color} text-white shrink-0`}>
                  {(() => {
                    const IconComponent = features[0].icon;
                    return <IconComponent className="w-6 h-6" />;
                  })()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-1 mb-1.5">
                    <h3 className="text-sm font-semibold">{features[0].title}</h3>
                    {features[0].subtitle && <span className="text-xs text-slate-500">{features[0].subtitle}</span>}
                  </div>
                  <ul className="space-y-0.5">
                    {features[0].items.map((item, idx) => (
                      <li key={idx} className="text-xs text-slate-600 leading-snug flex items-start gap-1">
                        <span className="text-orange-500 mt-0.5">·</span>
                        <span className="flex-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid - Full Width */}
        <div className="grid grid-cols-3 gap-3 mt-3">
          {features.slice(1).map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow border border-slate-100 p-3">
                <div className="flex items-start gap-3">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.color} text-white shrink-0`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-1 mb-1.5">
                      <h3 className="text-sm font-semibold">{feature.title}</h3>
                      {feature.subtitle && <span className="text-xs text-slate-500">{feature.subtitle}</span>}
                    </div>
                    <ul className="space-y-0.5">
                      {feature.items.map((item, idx) => (
                        <li key={idx} className="text-xs text-slate-600 leading-snug flex items-start gap-1">
                          <span className="text-orange-500 mt-0.5">·</span>
                          <span className="flex-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm">便携移动应急指挥箱</p>
            <p className="text-xs opacity-75">DP-1000V 产品特性</p>
          </div>
          <div className="text-right">
            <p className="text-sm">专业应急指挥</p>
            <p className="text-xs opacity-75">第 2 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}