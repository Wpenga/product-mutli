import React from 'react';

export default function OptionalSpecsPage() {
  const optionalSpecs = [
    { category: '系统升级', items: [
      '正版 银河麒麟桌面版V10'
    ]},
    { category: '摄像头', items: [
      '200W像素摄像头'
    ]},
    { category: '存储扩展', items: [
      '2T 2.5寸固态硬盘（支持7mm厚度硬盘）'
    ]},
    { category: '显示选项', items: [
      '高亮显示',
      '触控屏幕'
    ]},
    { category: '网络', items: [
      'WIFI&蓝牙'
    ]},
    { category: '定制服务', items: [
      '开机LOGO定制（支持格式：BMP/PNG；分辨率：1920×1080）',
      '机身LOGO定制（丝印/金属标贴，尺寸：30×10mm标准）',
      '产品铭牌定制（材质：金属/PVC/亚克力，尺寸：50×30mm）',
      '包装定制（定制说明书，MOQ：10pcs）',
      '定制附件包',
      '颜色定制（黑色/银色）'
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
            <p className="text-sm mb-1">国产飞腾半加固笔记本</p>
            <p className="text-xs opacity-75">
              EPG-3000M 选配项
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