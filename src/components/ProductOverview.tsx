import React from 'react';
import { Cpu, Shield, Wifi, Battery, MapPin, Laptop } from 'lucide-react';

export default function ProductOverview() {
  const features = [
    {
      icon: Cpu,
      title: '国产飞腾处理器',
      subtitle: '高性能计算',
      color: 'from-blue-500 to-blue-600',
      items: [
        '飞腾D3000M/8核处理器，主频2.3GHz',
        '板贴DDR5内存8GB（兼容16GB可选配）',
        '1TB SSD高速存储，满足数据处理需求'
      ]
    },
    {
      icon: Shield,
      title: '加固防护设计',
      subtitle: '耐用可靠',
      color: 'from-orange-500 to-orange-600',
      items: [
        'IP65防护等级，防尘防水',
        '工业级设计，适应恶劣环境',
        '工作温度：-20℃ ~ +45℃'
      ]
    },
    {
      icon: Laptop,
      title: '高清显示系统',
      subtitle: '清晰可视',
      color: 'from-green-500 to-green-600',
      items: [
        '15.6英寸FHD (1920×1080)显示屏',
        '300 nits亮度（兼容高亮屏）',
        '可选配多点触控屏幕'
      ]
    },
    {
      icon: Battery,
      title: '持久续航能力',
      subtitle: '长时工作',
      color: 'from-purple-500 to-purple-600',
      items: [
        '14.8V/10400mAh大容量锂电池',
        '典型续航时间6小时',
        '120W适配器，AC输入100-240V'
      ]
    },
    {
      icon: MapPin,
      title: '卫星定位系统',
      subtitle: '精准导航',
      color: 'from-red-500 to-red-600',
      items: [
        '板载GPS/北斗/GLONASS模块',
        '预留天线位置，信号稳定',
        '适用于户外作业场景'
      ]
    },
    {
      icon: Wifi,
      title: '丰富接口配置',
      subtitle: '全面扩展',
      color: 'from-indigo-500 to-indigo-600',
      items: [
        '2×USB 3.0 + 2×USB 2.0 Type-A接口',
        '1×HDMI输出接口',
        '1×RS232串口，2×RJ45以太网口'
      ]
    }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-12 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl mb-2">EPG-3000M 国产飞腾半加固笔记本</h1>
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
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-4 flex items-center justify-center h-64">
              <img 
                src="../../docs/正视图.jpg" 
                alt="国产飞腾半加固笔记本" 
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </div>
            <div className="mt-4 p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl">
              <h3 className="text-xl mb-2">国产安全加固计算平台</h3>
              <p className="text-sm opacity-90">飞腾处理器+国产系统，为工业环境及户外作业提供可靠计算支持</p>
            </div>
          </div>

          {/* Right Column - Features Grid */}
          <div className="grid grid-cols-1 gap-2">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md border border-slate-100 p-3 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${feature.color} text-white shrink-0`}>
                    <feature.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <h3 className="text-base">{feature.title}</h3>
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
      <div className="px-12 py-6 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm mb-1">国产飞腾半加固笔记本</p>
            <p className="text-xs opacity-75">EPG-3000M 产品特性</p>
          </div>
          <div className="text-right">
            <p className="text-sm">专业加固计算</p>
            <p className="text-xs opacity-75">第 2 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}