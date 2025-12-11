import React from "react";
import productImage from "figma:asset/正面1.jpg";
import {
  Smartphone,
  Usb,
  Wifi,
  Speaker,
  Camera,
  Info,
  Monitor,
  Cable,
} from "lucide-react";

export default function InterfacePage() {
  const interfacePoints = [
    {
      title: "三屏显示",
      icon: Monitor,
      color: "from-blue-500 to-blue-600",
      description: '3×15.6" FHD高亮屏，1000 nits亮度',
    },
    {
      title: "触控副屏",
      icon: Smartphone,
      color: "from-indigo-500 to-indigo-600",
      description: '8.8"串口屏，触摸控制音视频矩阵',
    },
    {
      title: "HDMI输入",
      icon: Cable,
      color: "from-green-500 to-green-600",
      description: "3路HDMI输入，来自视频矩阵",
    },
    {
      title: "HDMI输出",
      icon: Cable,
      color: "from-emerald-500 to-emerald-600",
      description: "5路HDMI输出，支持多设备连接",
    },
    {
      title: "USB接口",
      icon: Usb,
      color: "from-orange-500 to-orange-600",
      description: "2×USB 3.0 Type-A高速接口",
    },
    {
      title: "网络接口",
      icon: Wifi,
      color: "from-cyan-500 to-cyan-600",
      description: "5×RJ45 LAN + 1×WAN卫星接口",
    },
    {
      title: "卡侬接口",
      icon: Speaker,
      color: "from-red-500 to-red-600",
      description: "2×卡侬接口，配鹅颈麦克风",
    },
    {
      title: "音频接口",
      icon: Speaker,
      color: "from-pink-500 to-pink-600",
      description: "2×3.5mm输入 + 1×3.5mm输出",
    },
    {
      title: "USB摄像头",
      icon: Camera,
      color: "from-purple-500 to-purple-600",
      description: "内置500万像素高清摄像头",
    },
    {
      title: "会议摄像",
      icon: Camera,
      color: "from-violet-500 to-violet-600",
      description: "支持200万像素会议摄像头接入",
    },
    {
      title: "5G路由",
      icon: Wifi,
      color: "from-teal-500 to-teal-600",
      description: "5G路由器，支持无线AP和SIM卡",
    },
    {
      title: "工业键盘",
      icon: Smartphone,
      color: "from-amber-500 to-amber-600",
      description: "工业级键盘+多点触控板",
    },
  ];

  const buttonFunctions = [
    {
      title: "自定义按键",
      count: "2个",
      description: "可编程功能按键",
    },
    {
      title: "音频切换",
      count: "2个",
      description: "快速切换音频通道",
    },
    {
      title: "视频切换",
      count: "2个",
      description: "快速切换视频源",
    },
    {
      title: "PTT按键",
      count: "1个",
      description: "一键对讲功能",
    },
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
          <div className="text-6xl opacity-20">04</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-12 py-8">
        <div className="grid grid-cols-2 gap-8 h-full">
          {/* Left Column - Product Image & Buttons */}
          <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 flex-1 flex flex-col">
              <h2 className="text-2xl mb-4 text-center">
                系统外观
              </h2>
              <div className="flex-1 flex items-center justify-center">
                <img
                  src={productImage}
                  alt="DP-9000-2U 接口说明"
                  className="w-full max-w-lg drop-shadow-xl"
                />
              </div>
            </div>

            {/* Function Buttons */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-5 shadow-md">
              <h2 className="text-xl mb-3 pb-2 border-b-2 border-orange-400">
                功能按键
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {buttonFunctions.map((btn, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-3 shadow-sm border border-orange-200"
                  >
                    <div className="flex items-baseline gap-2 mb-1">
                      <h3 className="text-sm">{btn.title}</h3>
                      <span className="text-xs text-orange-600">
                        {btn.count}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {btn.description}
                    </p>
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

            {/* Key Highlights */}
            <div className="mt-6 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl mb-3">核心亮点</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>三屏联动显示</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>音视频矩阵</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>5G无线通信</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>大容量电池</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>丰富扩展接口</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>专业会议系统</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer with Contact */}
      <div className="px-12 py-6 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm mb-1">蓝炬科技 | 加固便携式工控机解决方案提供商</p>
            <p className="text-xs opacity-75">
              DP-9000-2U 便携式移动指挥箱
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm">感谢阅读</p>
            <p className="text-xs opacity-75">第 4 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}