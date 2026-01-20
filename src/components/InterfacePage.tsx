import React from "react";
import {
  Usb,
  Wifi,
  Speaker,
  Camera,
  Monitor,
  Cable,
  Laptop,
  Smartphone
} from "lucide-react";

export default function InterfacePage() {
  const interfacePoints = [
    {
      title: "USB接口",
      icon: Usb,
      color: "from-blue-500 to-blue-600",
      description: "2×USB 3.0 Type-A，2×USB 2.0 Type A",
    },
    {
      title: "HDMI接口",
      icon: Cable,
      color: "from-indigo-500 to-indigo-600",
      description: "1×HDMI 输出接口，支持外接显示器",
    },
    {
      title: "音频接口",
      icon: Speaker,
      color: "from-green-500 to-green-600",
      description: "1×Mic&Line-out（3.5mm二合一接口）",
    },
    {
      title: "串口",
      icon: Cable,
      color: "from-emerald-500 to-emerald-600",
      description: "1×RS232串口，支持串口设备连接",
    },
    {
      title: "网络接口",
      icon: Wifi,
      color: "from-orange-500 to-orange-600",
      description: "2×RJ45 LAN 10M/100M/1000M 自适应以太网口",
    },
    {
      title: "SIM卡槽",
      icon: Smartphone,
      color: "from-cyan-500 to-cyan-600",
      description: "支持4G/5G模块扩展",
    },
    {
      title: "M.2插槽",
      icon: Laptop,
      color: "from-red-500 to-red-600",
      description: "用于扩展存储或功能模块",
    },
    {
      title: "内部RS232",
      icon: Cable,
      color: "from-pink-500 to-pink-600",
      description: "3×RS232接口，用于内部连接",
    },
    {
      title: "GPS天线接口",
      icon: Smartphone,
      color: "from-purple-500 to-purple-600",
      description: "预留GPS/北斗/GLONASS天线位置",
    },
    {
      title: "显示屏",
      icon: Monitor,
      color: "from-violet-500 to-violet-600",
      description: "15.6英寸FHD (1920×1080)，300 nits",
    },
    {
      title: "工业键盘",
      icon: Laptop,
      color: "from-teal-500 to-teal-600",
      description: "工业级键盘，多点触控/防水设计触控板",
    },
    {
      title: "摄像头",
      icon: Camera,
      color: "from-amber-500 to-amber-600",
      description: "可选200W像素摄像头",
    },
  ];

  const keyFeatures = [
    "IP65防护等级，防尘防水",
    "飞腾D3000M/8核处理器",
    "支持国产银河麒麟、UOS系统",
    "板载GPS/北斗/GLONASS模块",
    "14.8V/10400mAh大容量电池",
    "工业级设计，适应恶劣环境"
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-600 text-white px-12 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl mb-2">接口与功能</h1>
            <p className="text-lg opacity-90">
              Interfaces & Functions
            </p>
          </div>
          <div className="text-6xl opacity-20">05</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-12 py-6">
        <div className="grid grid-cols-2 gap-6 h-full">
          {/* Left Column - Product Image & Key Highlights */}
          <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 flex-1 flex flex-col">
              <h2 className="text-2xl mb-4 text-center">
                产品外观
              </h2>
              <div className="flex-1 flex items-center justify-center">
                <img
                  src="../../docs/正视图.jpg"
                  alt="EPG-3000M 接口说明"
                  className="w-full max-w-lg drop-shadow-xl"
                />
              </div>
            </div>

            {/* Key Highlights */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl mb-3">核心亮点</h3>
              <div className="grid grid-cols-1 gap-2 text-sm">
                {keyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Interface Details */}
          <div className="flex flex-col">
            <h2 className="text-2xl mb-4">接口功能详解</h2>
            <div className="grid grid-cols-2 gap-3 flex-1 content-start">
              {interfacePoints.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md border border-slate-100 p-4 hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-lg bg-gradient-to-br ${item.color} text-white shrink-0`}
                    >
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-6 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm mb-1">国产飞腾半加固笔记本</p>
            <p className="text-xs opacity-75">
              EPG-3000M 接口与功能
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm">感谢阅读</p>
            <p className="text-xs opacity-75">第 5 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}