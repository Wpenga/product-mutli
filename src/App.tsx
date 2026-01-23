import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import html2canvas from 'html2canvas';
import CoverPage from './components/CoverPage';
import ProductOverview from './components/ProductOverview';
import SpecsPage from './components/SpecsPage';
import OptionalSpecsPage from './components/OptionalSpecsPage';
import InterfacePage from './components/InterfacePage';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const printRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  const pages = [
    { component: CoverPage, title: '封面' },
    { component: ProductOverview, title: '产品特性' },
    { component: SpecsPage, title: '规格参数' },
    // { component: OptionalSpecsPage, title: '选配项' },
    { component: InterfacePage, title: '接口说明' }
  ];

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const CurrentPageComponent = pages[currentPage].component;

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: '产品宣传手册',
    onAfterPrint: () => console.log('Print completed!'),
  });

  const saveAsImage = async () => {
    if (pageRef.current) {
      try {
        // 创建一个临时的高分辨率画布
        const canvas = await html2canvas(pageRef.current, {
          scale: 2, // 提高分辨率
          useCORS: true, // 允许跨域图片
          backgroundColor: '#ffffff', // 设置白色背景
        });
        
        // 将画布转换为图片URL
        const imageUrl = canvas.toDataURL('image/png');
        
        // 创建下载链接
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `页面${currentPage + 1}_${pages[currentPage].title}.png`;
        
        // 模拟点击下载
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        console.log('图片保存成功');
      } catch (error) {
        console.error('保存图片失败:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            上一页
          </button>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">
              页码: {currentPage + 1} / {pages.length}
            </span>
            <div className="flex gap-2">
              {pages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentPage ? 'bg-orange-500' : 'bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={nextPage}
            disabled={currentPage === pages.length - 1}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            下一页
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* A4 Page Container */}
        <div ref={pageRef} className="bg-white shadow-2xl mx-auto" style={{ width: '794px', height: '1123px' }}>
          <CurrentPageComponent />
        </div>

        {/* Action Buttons */}
        {/* <div className="hidden mt-6 flex justify-center gap-4">
          <button
            onClick={handlePrint}
            className="px-6 py-3 bg-orange-500 text-white rounded-lg shadow-lg hover:bg-orange-600 transition-colors flex items-center gap-2"
          >
            打印手册
          </button>
          <button
            onClick={saveAsImage}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            另存为图片
          </button>
        </div> */}
      </div>

      {/* Print Version - All Pages */}
      <div ref={printRef} className="hidden">
        {pages.map((page, index) => {
          const PageComponent = page.component;
          return (
            <div key={index} className="bg-white mx-auto mb-4" style={{ width: '794px', height: '1123px', pageBreakAfter: 'always' }}>
              <PageComponent />
            </div>
          );
        })}
      </div>

      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
            background-color: white;
          }
          .hidden {
            display: block !important;
          }
          .min-h-screen {
            display: none;
          }
          .bg-white {
            box-shadow: none !important;
          }
          /* 确保A4尺寸正确 */
          .bg-white.mx-auto {
            width: 794px !important;
            height: 1123px !important;
          }
          /* 确保所有内容都可见 */
          * {
            visibility: visible !important;
          }
          /* 移除不必要的边距和填充 */
          div {
            page-break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}
