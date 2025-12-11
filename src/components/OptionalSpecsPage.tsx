import React from 'react';

export default function OptionalSpecsPage() {
  const optionalSpecs = [
    { category: '系统升级', items: [
      'i5-8265U + 32GB + 512GB SSD + Linux',
      '至强 E-2176M + 32GB + 1TB SSD',
      '正版Windows 10/11'
    ]},
    { category: '拓展模块', items: [
      '视频会议终端 (华为/中兴，H.323 & SIP协议)',
      '对讲融合模块 (模拟/PDT/DMR)',
      '视频编码器 (H.264双码流)'
    ]},
    { category: '存储扩展', items: ['2TB / 4TB SSD固态硬盘'] },
    { category: '网络升级', items: ['多卡聚合路由器 (SIM×3: 4G×2 + 5G×1)'] },
    { category: '定制服务', items: [
      '开机LOGO (BMP/PNG, 1920×1080)',
      '机身LOGO (丝印/金属标贴)',
      '产品铭牌 (金属/PVC/亚克力)',
      '包装定制 (说明书、附件包)',
      '颜色选择 (黑色/银色)'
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
      <div className="flex-1 px-12 py-6 overflow-auto">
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
      <div className="px-12 py-4 bg-slate-50 border-t border-slate-200">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <div>蓝炬科技 | 加固便携式工控机解决方案提供商</div>
          <div>第 4 页</div>
        </div>
      </div>
    </div>
  );
}