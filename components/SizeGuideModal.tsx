'use client';

import React from 'react';
import { X, Ruler } from 'lucide-react';
import { useLanguageStore } from '../store/useLanguageStore';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const { language } = useLanguageStore();

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#0a0a0a] border border-neutral-800 rounded-2xl max-w-lg w-full p-6 text-white shadow-2xl z-10 animate-fadeIn">
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Ruler size={18} className="text-white" />
            <h3 className="text-base font-bold">
              {language === 'ar' ? 'جدول المقاسات (Oversized Fit)' : 'Size Guide (Oversized Fit)'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="py-4 space-y-4">
          <p className="text-xs text-neutral-300 leading-relaxed bg-[#121212] p-3 rounded-lg border border-neutral-800 font-sans">
            💡 منتجات فاصل تتميز بقَصّة <strong>أوفرسايز واسعة (Oversized Streetwear)</strong>. إذا كنت تفضل مظهراً مظبوطاً تماماً، اختر مقاساً أصغر بمقدار مقاس واحد.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-center border-collapse">
              <thead>
                <tr className="bg-[#121212] text-white font-mono border-b border-neutral-800">
                  <th className="py-2.5 px-3 text-start">المقاس (Size)</th>
                  <th className="py-2.5 px-3">عرض الصدر (cm)</th>
                  <th className="py-2.5 px-3">الطول (cm)</th>
                  <th className="py-2.5 px-3">طول الكم (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60 font-mono text-neutral-300">
                <tr>
                  <td className="py-2.5 px-3 font-bold text-white text-start">S</td>
                  <td className="py-2.5 px-3">58 cm</td>
                  <td className="py-2.5 px-3">72 cm</td>
                  <td className="py-2.5 px-3">60 cm</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-white text-start">M</td>
                  <td className="py-2.5 px-3">61 cm</td>
                  <td className="py-2.5 px-3">74 cm</td>
                  <td className="py-2.5 px-3">62 cm</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-white text-start">L</td>
                  <td className="py-2.5 px-3">64 cm</td>
                  <td className="py-2.5 px-3">76 cm</td>
                  <td className="py-2.5 px-3">64 cm</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-white text-start">XL</td>
                  <td className="py-2.5 px-3">67 cm</td>
                  <td className="py-2.5 px-3">78 cm</td>
                  <td className="py-2.5 px-3">66 cm</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-white text-start">XXL</td>
                  <td className="py-2.5 px-3">70 cm</td>
                  <td className="py-2.5 px-3">80 cm</td>
                  <td className="py-2.5 px-3">68 cm</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-black font-bold text-xs rounded-lg hover:bg-neutral-200 transition-colors"
          >
            فهمت، حسناً
          </button>
        </div>
      </div>
    </div>
  );
}
