import React from 'react';
import productImage from 'figma:asset/正面1.jpg';
import { Cpu, Shield, Wifi, Battery, Camera, Zap } from 'lucide-react';

export default function ProductOverview() {
  const features = [
    {
      icon: Cpu,
      title: '强劲处理性能',
      subtitle: '高效运算',
      color: 'from-blue-500 to-blue-600',
      items: [
        'Intel Core i7-8700T 处理器，6核12线程',
        '基频2.40GHz，睿频最高4.00GHz',
        '32GB内存 + 1TB SSD存储，性能强劲'
      ]
    },
    {
      icon: Shield,
      title: '三屏高清显示',
      subtitle: '专业视觉',
      color: 'from-orange-500 to-orange-600',
      items: [
        '3×15.6" FHD高亮屏，1920×1080分辨率',
        '1000 nits亮度，阳光下可视',
        '中间屏带多点电容触控，操作便捷'
      ]
    },
    {
      icon: Wifi,
      title: '丰富接口配置',
      subtitle: '全面扩展',
      color: 'from-green-500 to-green-600',
      items: [
        '3路HDMI输入，5路HDMI输出',
        '4×RJ45路由器接口 + 1×PC网口 + 1×卫星接入',
        'USB 3.0、音频接口、卡侬接口等一应俱全'
      ]
    },
    {
      icon: Battery,
      title: '持久续航能力',
      subtitle: '长时待机',
      color: 'from-purple-500 to-purple-600',
      items: [
        '锂离子14.8V/25000mAh大容量电池',
        '典型续航时间4小时',
        '支持移动办公，无惧断电'
      ]
    },
    {
      icon: Camera,
      title: '音视频系统',
      subtitle: '会议通讯',
      color: 'from-red-500 to-red-600',
      items: [
        '内置500万像素USB摄像头',
        '支持200万像素会议摄像头接入',
        '内置双扬声器，独立音量控制'
      ]
    },
    {
      icon: Zap,
      title: '无线通信',
      subtitle: '灵活连接',
      color: 'from-indigo-500 to-indigo-600',
      items: [
        '5G路由器，支持无线AP',
        'Wi-Fi & 蓝牙无线连接',
        '1×SIM卡槽，LAN 10/100/1000M有线网络'
      ]
    }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-12 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl mb-2">DP-9000-2U 便携式移动指挥箱</h1>
            <p className="text-lg opacity-90">产品特性概览</p>
          </div>
          <div className="text-6xl opacity-20">02</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-12 py-8">
        <div className="grid grid-cols-2 gap-8">
          {/* Left Column - Product Image */}
          <div className="flex flex-col">
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 flex items-center justify-center h-full">
              <img 
                src={productImage} 
                alt="DP-9000-2U" 
                className="w-full drop-shadow-2xl"
              />
            </div>
            <div className="mt-4 p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl">
              <h3 className="text-xl mb-2">专业移动指挥系统</h3>
              <p className="text-sm opacity-90">三屏联动，音视频矩阵，满足各种应急指挥需求</p>
            </div>
          </div>

          {/* Right Column - Features Grid */}
          <div className="grid grid-cols-1 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md border border-slate-100 p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${feature.color} text-white shrink-0`}>
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <h3 className="text-lg">{feature.title}</h3>
                      <span className="text-xs text-slate-500">{feature.subtitle}</span>
                    </div>
                    <ul className="space-y-1">
                      {feature.items.map((item, idx) => (
                        <li key={idx} className="text-xs text-slate-600 leading-relaxed flex items-start gap-1">
                          <span className="text-orange-500 mt-0.5">•</span>
                          <span className="flex-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-slate-50 border-t border-slate-200">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <div>蓝炬科技 | 加固便携式工控机解决方案提供商</div>
          <div>第 2 页</div>
        </div>
      </div>
    </div>
  );
}