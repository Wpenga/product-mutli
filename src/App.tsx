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
    <div style={{ margin: 0, padding: 0, backgroundColor: 'white' }}>
      {/* 所有页面竖直排列 */}
      {pages.map((page, index) => {
        const PageComponent = page.component;
        return (
          <div key={index} className="mx-auto" style={{ width: '794px', height: '1123px', margin: '0 auto' }}>
            <PageComponent />
          </div>
        );
      })}

      <style>{`
        body {
          margin: 0;
          padding: 0;
          backgroundColor: white;
          overflow-x: hidden;
        }
        .mx-auto {
          box-shadow: none !important;
        }
      `}</style>
    </div>
  );
}
