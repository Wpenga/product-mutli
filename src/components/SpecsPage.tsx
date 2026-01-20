import React from 'react';

export default function SpecsPage() {
  const basicSpecs = [
    { label: '型号', value: 'EPG-3000M' },
    { label: '产品名称', value: '国产飞腾半加固笔记本' },
    { label: 'CPU', value: '飞腾D3000M/8核 主频2.3 GHz' },
    { label: '内存 (RAM)', value: 'DDR5 默认板贴内存颗粒8GB（兼容16GB，可选配）' },
    { label: '存储', value: '1TB SSD' },
    { label: '操作系统', value: '支持国产银河麒麟、UOS系统' },
    { label: '显卡', value: '集显' },
    { label: '机械规格', value: '尺寸：375×287×37 mm (W×D×H)（不含包角）\n颜色：黑色（可选银色）\n重量：5.5kg' },
    { label: '防护等级', value: 'IP65（争取设计到IP67）' },
    { label: '配件', value: '双层纸箱+防震内衬' }
  ];

  const displaySpecs = [
    { label: '显示屏', value: '1×15.6英寸 FHD (1920×1080)，300 nits（兼容高亮屏）' },
    { label: '触摸屏', value: '可选' },
    { label: '输入设备', value: '工业级键盘，多点触控/防水设计触控板' }
  ];

  const ioSpecs = [
    { category: 'USB接口', value: '2×USB 3.0 Type-A，2×USB 2.0 Type A' },
    { category: '显示接口', value: '1×HDMI 输出' },
    { category: '音频接口', value: '1×Mic&Line-out（3.5mm二合一接口）' },
    { category: '串口', value: '1×RS232' },
    { category: '网络接口', value: '2×RJ45 LAN 10M/100M/1000M 自适应以太网口' },
    { category: '内部接口', value: '1×SIM卡槽/1×4G 5G模块插槽/1×M.2插槽/3×RS232接口/1×GPS天线接口' }
  ];

  const functionalSpecs = [
    { label: '摄像头', value: '可选200W像素摄像头' },
    { label: '音频输出', value: '内置2×扬声器' },
    { label: '功能模块', value: '板载GPS/北斗/GLONASS模块（预留天线位置）\nWIFI&蓝牙' }
  ];

  const powerEnvSpecs = [
    { label: '供电/电池', value: '120W适配器：AC输入100-240V，DC输出19V\n锂离子电池，14.8V/10400mAh，典型续航时间6小时' },
    { label: '工作环境', value: '工作温度：-20℃ ~ +45℃\n存储温度：-40℃ ~ +70℃\n工作湿度：5% - 90%，无凝露\n存储湿度：5% - 95%，无凝露' }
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
      <div className="flex-1 px-12 py-6 overflow-hidden">
        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            {/* Basic Specs */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 shadow-md">
              <h2 className="text-xl mb-2 pb-1 border-b-2 border-blue-400">基本信息</h2>
              <div className="space-y-1">
                {basicSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-slate-200 py-1">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Display Specs */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 shadow-md">
              <h2 className="text-xl mb-2 pb-1 border-b-2 border-blue-400">屏幕与输入</h2>
              <div className="space-y-1">
                {displaySpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-blue-200 py-1">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Power & Environment */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 shadow-md">
              <h2 className="text-xl mb-2 pb-1 border-b-2 border-red-400">电源与环境</h2>
              <div className="space-y-1">
                {powerEnvSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-red-200 py-1">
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
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 shadow-md">
              <h2 className="text-xl mb-2 pb-1 border-b-2 border-orange-400">I/O 接口</h2>
              <div className="space-y-1">
                {ioSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-orange-200 py-1">
                    <div className="w-20 shrink-0 text-slate-700 text-sm">{spec.category}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Functional Specs */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 shadow-md">
              <h2 className="text-xl mb-2 pb-1 border-b-2 border-green-400">功能配置</h2>
              <div className="space-y-1">
                {functionalSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-green-200 py-1">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 shadow-md">
              <h2 className="text-xl mb-2 pb-1 border-b-2 border-purple-400">扩展功能</h2>
              <div className="space-y-1">
                <div className="flex border-b border-purple-200 py-1">
                  <div className="w-24 shrink-0 text-slate-700 text-sm">定位系统</div>
                  <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">板载GPS/北斗/GLONASS模块（预留天线位置）</div>
                </div>
                <div className="flex border-b border-purple-200 py-1">
                  <div className="w-24 shrink-0 text-slate-700 text-sm">无线功能</div>
                  <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">WIFI&蓝牙</div>
                </div>
                <div className="flex border-b border-purple-200 py-1">
                  <div className="w-24 shrink-0 text-slate-700 text-sm">网络扩展</div>
                  <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">支持4G/5G模块扩展</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-6 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm mb-1">国产飞腾半加固笔记本</p>
            <p className="text-xs opacity-75">EPG-3000M 规格参数</p>
          </div>
          <div className="text-right">
            <p className="text-sm">专业加固计算</p>
            <p className="text-xs opacity-75">第 3 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}
