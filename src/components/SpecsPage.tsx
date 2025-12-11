import React from 'react';

export default function SpecsPage() {
  const basicSpecs = [
    { label: '型号', value: 'DP-9000-2U' },
    { label: '产品名称', value: '便携式移动指挥箱' },
    { label: 'CPU', value: 'Intel Core i7-8700T / 6核12线程\n基频2.40GHz，睿频4.00GHz' },
    { label: '内存', value: '32 GB' },
    { label: '存储', value: '1 TB SSD' },
    { label: '操作系统', value: 'Windows 10、Windows 11' },
    { label: '显卡', value: 'Intel® UHD Graphics 630 集成显卡' },
    { label: '尺寸', value: '550 × 350 × 230 mm (W × D × H, 含包角)' },
    { label: '重量', value: '≈ 17 kg (DP-9000-2U-01配置)' },
    { label: '颜色', value: '黑色' },
    { label: '包装', value: '双层纸箱 + 防震内衬' }
  ];

  const displaySpecs = [
    { label: '主屏幕', value: '3 × 15.6" FHD (1920 × 1080)' },
    { label: '屏幕亮度', value: '1000 nits，阳光下可视' },
    { label: '触摸屏', value: '中间屏幕带多点电容触控' },
    { label: '副屏', value: '8.8" 串口屏，带触摸提示音\n配合上位机软件设置视频/音频矩阵' }
  ];

  const ioSpecs = [
    { category: 'USB', value: '2 × USB 3.0 Type-A' },
    { category: '显示输入', value: '3 × HDMI 输入 (最大1920×1080, 来自视频矩阵)' },
    { category: '显示输出', value: '5 × HDMI 输出 (最大1920×1080)\n1路服务器，1路视频会议，3路视频矩阵' },
    { category: '音频接口', value: '2 × 卡侬接口 (配鹅颈麦，每路旋钮独立音量)\n2 × 3.5mm 线性输入\n1 × 3.5mm 线性输出' },
    { category: '网络接口', value: '4 × RJ45 LAN 10/100/1000M (路由器)\n1 × RJ45 LAN 10/100/1000M (PC)\n1 × RJ45 WAN (卫星接入口)' },
    { category: '其他', value: '1 × AC IN 电源接口' }
  ];

  const functionalSpecs = [
    { label: '功能按键', value: '2 × 自定义按键\n2 × 音频切换按键\n2 × 视频切换按键\nPTT按键' },
    { label: '摄像头', value: '内置500万像素USB摄像头\n200万像素会议摄像头接口' },
    { label: '音频输出', value: '内置2 × 扬声器 (每路旋钮独立音量)' },
    { label: '音频矩阵', value: '支持会议模式/PC模式快速切换 (在副屏操作)' },
    { label: '输入设备', value: '工业级键盘\n多点触控板' }
  ];

  const communicationSpecs = [
    { label: '有线网络', value: 'LAN 10/100/1000M' },
    { label: '无线网络', value: '5G路由器，支持无线AP\n1 × SIM卡槽\nWi-Fi & 蓝牙' }
  ];

  const powerEnvSpecs = [
    { label: '电池', value: '锂离子 14.8V / 25000mAh' },
    { label: '续航时间', value: '典型续航 4小时' },
    { label: '工作温度', value: '-10°C ~ +50°C' },
    { label: '存储温度', value: '-20°C ~ +65°C' },
    { label: '工作湿度', value: '5% – 90%, 无凝露' },
    { label: '存储湿度', value: '5% – 95%, 无凝露' }
  ];



  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-12 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl mb-2">规格参数</h1>
            <p className="text-lg opacity-90">Technical Specifications</p>
          </div>
          <div className="text-6xl opacity-20">03</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-12 py-6 overflow-auto">
        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            {/* Basic Specs */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-5 shadow-md">
              <h2 className="text-xl mb-3 pb-2 border-b-2 border-blue-400">基本信息</h2>
              <div className="space-y-1.5">
                {basicSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-slate-200 py-1.5">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Display Specs */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 shadow-md">
              <h2 className="text-xl mb-3 pb-2 border-b-2 border-blue-400">屏幕显示</h2>
              <div className="space-y-1.5">
                {displaySpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-blue-200 py-1.5">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Functional Specs */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 shadow-md">
              <h2 className="text-xl mb-3 pb-2 border-b-2 border-green-400">功能配置</h2>
              <div className="space-y-1.5">
                {functionalSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-green-200 py-1.5">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* I/O Specs */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-5 shadow-md">
              <h2 className="text-xl mb-3 pb-2 border-b-2 border-orange-400">I/O 接口</h2>
              <div className="space-y-1.5">
                {ioSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-orange-200 py-1.5">
                    <div className="w-20 shrink-0 text-slate-700 text-sm">{spec.category}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Communication Specs */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 shadow-md">
              <h2 className="text-xl mb-3 pb-2 border-b-2 border-purple-400">通讯功能</h2>
              <div className="space-y-1.5">
                {communicationSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-purple-200 py-1.5">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Power & Environment */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-5 shadow-md">
              <h2 className="text-xl mb-3 pb-2 border-b-2 border-red-400">电源与环境</h2>
              <div className="space-y-1.5">
                {powerEnvSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-red-200 py-1.5">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>


      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-slate-50 border-t border-slate-200">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <div>蓝炬科技 | 加固便携式工控机解决方案提供商</div>
          <div>第 3 页</div>
        </div>
      </div>
    </div>
  );
}
