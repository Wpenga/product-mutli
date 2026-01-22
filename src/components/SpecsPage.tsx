import React from 'react';

export default function SpecsPage() {
  const basicSpecs = [
    { label: '型号', value: 'DP-1000V' },
    { label: '产品名称', value: '便携移动应急指挥箱' },
    { label: 'CPU', value: 'intel i7处理器' },
    { label: '内存 (RAM)', value: '16G' },
    { label: '存储', value: '1TB SSD' },
    { label: '操作系统', value: 'Windows 10 测试版（64位）' },
    { label: '显卡', value: '集成显卡' },
    { label: '机械规格', value: '尺寸：466.9×371.4×174.9mm(W×D×H)\n重量：≤15kg' },
    { label: '防护等级', value: 'IP67' },
    { label: '配件', value: '外置多功能蓝牙键盘' }
  ];

  const displaySpecs = [
    { label: '显示屏', value: '15.6英寸 FHD (1920×1080)，1000 nits高亮屏' },
    { label: '输入设备', value: '外置多功能蓝牙键盘' }
  ];

  const ioSpecs = [
    { category: 'USB接口', value: '1×USB 2.0 Type-A' },
    { category: '显示接口', value: '1×HDMI 输入\n2×HDMI 输出' },
    { category: '音频接口', value: '1×3.5mm 输入、1×卡农复合接口（配鹅颈麦）\n1×3.5mm 输出' },
    { category: '串口', value: '1×RS232控制接口' },
    { category: '网络接口', value: '2×RJ45 LAN 10M/100M/1000M 自适应以太网口\n1×RJ45 WAN' },
    { category: '其他接口', value: '1×DCIN\n4×SIM卡座（2路可用，2路预留加电子开关）' }
  ];

  const functionalSpecs = [
    { label: '视频会议', value: '内置中兴视频会议终端，支持SIP和H.323协议\n支持接入指挥大厅现有华为、中兴等品牌的MCU' },
    { label: '音频矩阵', value: '内置音频矩阵，4进4出\n支持会议模式、PC模式快速切换' },
    { label: '定位系统', value: '单北斗定位' },
    { label: '摄像头', value: '内置1080P 摄像头' },
    { label: '音频输出', value: '内置扬声器' },
    { label: '网络功能', value: 'LAN:10/100/1000M\nWIFI\n5G网络，具备无线AP功能' }
  ];

  const powerEnvSpecs = [
    { label: '供电/电池', value: 'AC 220V/DC 12V\n内置电池42AH，续航7小时' },
    { label: '工作环境', value: '工作温度：-10℃ ～ +50℃\n存储温度：-10℃ ～ +70℃\n工作相对湿度：10% - 90%' }
  ];

  const expansionSpecs = [
    { label: '定位系统', value: '板载GPS/北斗/GLONASS模块（预留天线位置）' },
    { label: '无线功能', value: 'WIFI&蓝牙' },
    { label: '网络扩展', value: '支持4G/5G模块扩展' }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-12 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">规格参数</h1>
            <p className="text-lg opacity-90">Technical Specifications</p>
          </div>
          <div className="text-5xl opacity-20 font-bold">03</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-12 py-6 overflow-auto">
        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-6">
          {/* Left Column - Including Expansion Features */}
          <div className="space-y-4">
            {/* Basic Specs */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl shadow-sm border border-slate-200 p-4">
              <h2 className="text-lg font-semibold mb-2 pb-1 border-b-2 border-blue-400">基本信息</h2>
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
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-sm border border-blue-200 p-4">
              <h2 className="text-lg font-semibold mb-2 pb-1 border-b-2 border-blue-400">屏幕与输入</h2>
              <div className="space-y-1">
                {displaySpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-slate-200 py-1">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Power & Environment */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl shadow-sm border border-red-200 p-4">
              <h2 className="text-lg font-semibold mb-2 pb-1 border-b-2 border-red-400">电源与环境</h2>
              <div className="space-y-1">
                {powerEnvSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-slate-200 py-1">
                    <div className="w-24 shrink-0 text-slate-700 text-sm">{spec.label}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expansion Features - Now on Left Side */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-sm border border-purple-200 p-4">
              <h2 className="text-lg font-semibold mb-2 pb-1 border-b-2 border-purple-400">扩展功能</h2>
              <div className="space-y-1">
                {expansionSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-slate-200 py-1">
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
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-sm border border-orange-200 p-4">
              <h2 className="text-lg font-semibold mb-2 pb-1 border-b-2 border-orange-400">I/O 接口</h2>
              <div className="space-y-1">
                {ioSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-slate-200 py-1">
                    <div className="w-20 shrink-0 text-slate-700 text-sm">{spec.category}</div>
                    <div className="flex-1 text-slate-900 text-xs leading-relaxed whitespace-pre-line">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Functional Specs */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-sm border border-green-200 p-4">
              <h2 className="text-lg font-semibold mb-2 pb-1 border-b-2 border-green-400">功能配置</h2>
              <div className="space-y-1">
                {functionalSpecs.map((spec, index) => (
                  <div key={index} className="flex border-b border-slate-200 py-1">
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
      <div className="px-12 py-4 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm">便携移动应急指挥箱</p>
            <p className="text-xs opacity-75">DP-1000V 规格参数</p>
          </div>
          <div className="text-right">
            <p className="text-sm">专业应急指挥</p>
            <p className="text-xs opacity-75">第 3 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}
