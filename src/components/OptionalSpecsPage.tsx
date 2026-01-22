import React from 'react';

export default function OptionalSpecsPage() {
  const optionalSpecs = [
    { category: '存储扩展', items: [
      '2TB SSD 存储升级'
    ]},
    { category: '网络模块', items: [
      '5G 网络模块扩展',
      // '卫星通信模块（可选）'
    ]},
    // { category: '电源系统', items: [
    //   '备用电池包',
    //   // '太阳能充电板（可选）'
    // ]},
    // { category: '显示选项', items: [
    //   '更高亮度显示屏（1500 nits）',
    //   '防眩光屏幕保护膜'
    // ]},
    { category: '音频系统', items: [
      '专业会议麦克风',
      '便携式扩音器'
    ]},
    { category: '定制服务', items: [
      '开机LOGO定制（支持格式：BMP/PNG；分辨率：1920×1080）',
      '机身LOGO定制（丝印/金属标贴）',
      '产品铭牌定制（材质：金属/PVC/亚克力）',
      '包装定制（定制说明书）',
      '定制附件包',
      '颜色定制'
    ]}
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-12 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl mb-2">选配项</h1>
            <p className="text-lg opacity-90">Optional Configurations</p>
          </div>
          <div className="text-6xl opacity-20">04</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-12 py-6 overflow-hidden">
        <div className="grid grid-cols-3 gap-6">
          {optionalSpecs.map((spec, index) => (
            <div key={index} className="bg-white rounded-lg p-5 shadow-md">
              <h3 className="text-lg mb-3 text-indigo-700">{spec.category}</h3>
              <ul className="space-y-2">
                {spec.items.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                    <span className="text-indigo-500 mt-1">•</span>
                    <span className="flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-6 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm mb-1">便携移动应急指挥箱</p>
            <p className="text-xs opacity-75">
              DP-1000V 选配项
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm">专业定制</p>
            <p className="text-xs opacity-75">第 4 页</p>
          </div>
        </div>
      </div>
    </div>
  );
}