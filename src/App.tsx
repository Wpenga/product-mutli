import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CoverPage from './components/CoverPage';
import ProductOverview from './components/ProductOverview';
import SpecsPage from './components/SpecsPage';
import OptionalSpecsPage from './components/OptionalSpecsPage';
import InterfacePage from './components/InterfacePage';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  
  const pages = [
    { component: CoverPage, title: '封面' },
    { component: ProductOverview, title: '产品特性' },
    { component: SpecsPage, title: '规格参数' },
    { component: OptionalSpecsPage, title: '选配项' },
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
        <div className="bg-white shadow-2xl mx-auto" style={{ width: '794px', minHeight: '1123px' }}>
          <CurrentPageComponent />
        </div>

        {/* Print Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => window.print()}
            className="px-6 py-3 bg-orange-500 text-white rounded-lg shadow-lg hover:bg-orange-600 transition-colors"
          >
            打印手册
          </button>
        </div>
      </div>

      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
          .max-w-5xl > div:first-child,
          .max-w-5xl > div:last-child {
            display: none;
          }
          .bg-white {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}
