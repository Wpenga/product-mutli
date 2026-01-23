import React from "react";
import { 
  Usb, 
  Monitor, 
  Speaker, 
  Cable, 
  Wifi, 
  Smartphone, 
  Laptop, 
  Camera 
} from "lucide-react";
import cSideImage from '@/assets/side-c.png';

export default function InterfacePage() {
  const interfacePoints = [
    {
      title: "USB???",
      icon: Usb,
      color: "from-blue-500 to-blue-600",
      description: "1??USB 2.0",
    },
    {
      title: "??????",
      icon: Monitor,
      color: "from-indigo-500 to-indigo-600",
      description: "1??HDMI ????\n2??HDMI ???",
    },
    {
      title: "??????",
      icon: Speaker,
      color: "from-green-500 to-green-600",
      description: "1??3.5mm in\n1????????\n1??3.5mm out",
    },
    {
      title: "RS232????",
      icon: Cable,
      color: "from-emerald-500 to-emerald-600",
      description: "1??RS232??????",
    },
    {
      title: "??????",
      icon: Wifi,
      color: "from-orange-500 to-orange-600",
      description: "2??RJ45 LAN \n1??RJ45 WAN",
    },
    {
      title: "SIM????",
      icon: Smartphone,
      color: "from-cyan-500 to-cyan-600",
      description: "4??SIM??????2°§?????",
    },
    {
      title: "??????",
      icon: Laptop,
      color: "from-red-500 to-red-600",
      description: "1??DCIN",
    },
    {
      title: "?????",
      icon: Monitor,
      color: "from-violet-500 to-violet-600",
      description: "15.6???FHD (1920??1080)??\n1000 nits??????",
    },
    {
      title: "?????",
      icon: Camera,
      color: "from-amber-500 to-amber-600",
      description: "????1080P ?????",
    },
    {
      title: "???????",
      icon: Speaker,
      color: "from-purple-500 to-purple-600",
      description: "???????????4??4??",
    },
    {
      title: "???????",
      icon: Camera,
      color: "from-teal-500 to-teal-600",
      description: "???????????????????\n???SIP??H.323ßø??",
    },
    {
      title: "??????¶À",
      icon: Smartphone,
      color: "from-amber-500 to-amber-600",
      description: "????????¶À?????????",
    },
  ];

  const keyFeatures = [
    "IP67????????????????",
    "intel i7????????16G???",
    "??????????????????",
    "???????????4??4??",
    "????25000mAh??????????????7ß≥?",
    "5G???Ì‡???????AP????",
    "???????????????????"
  ];

  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white px-12 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">???????</h1>
            <p className="text-lg opacity-90">Interfaces & Functions</p>
          </div>
          <div className="text-5xl opacity-20 font-bold">04</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-12 py-6">
        <div className="grid grid-cols-2 gap-6">
          {/* Left Column - Product Image */}
          <div className="flex flex-col gap-4">
            <div className="bg-blue-50 rounded-xl shadow border border-blue-200 p-6 hidden">
              <h2 className="text-xl font-semibold mb-4 text-center">??????</h2>
              <div className="relative">
                <img
                  src={cSideImage}
                  alt="DP-1000V ??ß¡????????????????"
                  className="w-full h-64 object-contain"
                />
                {/* ???????? */}
                <div className="absolute inset-4 border-2 border-red-500 rounded-lg"></div>
                {/* ?????? */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-l-8 border-r-8 border-b-16 border-transparent border-b-red-500"></div>
              </div>
            </div>

            {/* ?????????????¶À */}
            <div className="grid grid-cols-2 gap-3">
              {/* ??????? */}
              <div className="bg-blue-50 rounded-lg shadow-sm border border-blue-200 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 text-white shrink-0">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold mb-1">???????</h3>
                    <p className="text-xs text-slate-600 leading-snug whitespace-pre-line">??????????????????????SIP??H.323ßø??</p>
                  </div>
                </div>
              </div>
              {/* ??????¶À */}
              <div className="bg-blue-50 rounded-lg shadow-sm border border-blue-200 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 text-white shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold mb-1">??????¶À</h3>
                    <p className="text-xs text-slate-600 leading-snug whitespace-pre-line">????????¶À?????????</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Highlights - Now with red arrow pointing to it */}
            <div className="relative bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl shadow-lg p-5">
              {/* Red arrow */}
              <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-16 border-transparent border-l-red-500"></div>
              
              <h3 className="text-xl font-bold mb-3">????????</h3>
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
            <h2 className="text-xl font-semibold mb-4">?????????</h2>
            <div className="grid grid-cols-2 gap-3 flex-1 content-start">
              {/* ???10????? */}
              {interfacePoints.slice(0, 10).map((item, index) => (
                <div
                  key={index}
                  className="bg-blue-50 rounded-lg shadow-sm border border-blue-200 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color} text-white shrink-0`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold mb-1">{item.title}</h3>
                      <p className="text-xs text-slate-600 leading-snug whitespace-pre-line">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm">??ß¡???????????</p>
            <p className="text-xs opacity-75">DP-1000V ???????</p>
          </div>
          <div className="text-right">
            <p className="text-sm">??ß›???</p>
            <p className="text-xs opacity-75">?? 4 ?</p>
          </div>
        </div>
      </div>
    </div>
  );
}
