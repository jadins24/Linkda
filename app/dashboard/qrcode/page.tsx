'use client';

import { useStore } from '@/lib/store';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Copy, Check, Share2, QrCode } from 'lucide-react';
import { useState, useRef } from 'react';
import { motion } from 'motion/react';

export default function QRCodePage() {
  const { profile } = useStore();
  const [copied, setCopied] = useState(false);
  const [fgColor, setFgColor] = useState('#000000');
  const qrRef = useRef<HTMLDivElement>(null);

  const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/${profile?.username || 'creator'}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadQRCode = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      // Create a high resolution canvas
      const scale = 4;
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      if (ctx) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
      
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `linkda-qr-${profile?.username || 'creator'}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="space-y-10 animate-fade-in">
      <header>
        <p className="text-gray-500 text-sm font-medium">Get more views with a custom QR code for your profile.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-[2.5rem] border border-gray-200 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 font-mono">Customization</h3>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-gray-700">QR Code Color</label>
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-tighter">{fgColor}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {['#000000', '#2563eb', '#7c3aed', '#db2777', '#059669', '#ea580c'].map((color) => (
                    <button
                      key={color}
                      onClick={() => setFgColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${fgColor === color ? 'border-black scale-110 shadow-md' : 'border-transparent hover:scale-105'}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                  <div className="relative w-10 h-10">
                    <input 
                      type="color" 
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    <div 
                      className="w-10 h-10 rounded-full border-2 border-gray-100 flex items-center justify-center text-gray-400 text-xs font-bold"
                      style={{ backgroundColor: fgColor.length === 7 ? 'transparent' : fgColor }}
                    >
                      +
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-50 space-y-4">
                <label className="text-sm font-bold text-gray-700">Profile URL</label>
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="text-xs font-medium text-gray-500 truncate flex-1">{url}</span>
                  <button 
                    onClick={copyToClipboard}
                    className="p-2 hover:bg-gray-200 rounded-xl transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-gray-400" />}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={downloadQRCode}
              className="flex items-center justify-center gap-2 p-4 bg-black text-white rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl hover:translate-y-[-2px] active:scale-95 transition-all"
            >
              <Download className="w-5 h-5" />
              Download PNG
            </button>
            <button 
              onClick={copyToClipboard}
              className="flex items-center justify-center gap-2 p-4 bg-white border border-gray-200 rounded-2xl font-bold text-sm hover:border-black active:scale-95 transition-all"
            >
              <Share2 className="w-5 h-5" />
              Share Link
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-2xl shadow-gray-200 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
            
            <div ref={qrRef} className="p-4 bg-white rounded-3xl transition-transform duration-500 group-hover:scale-105">
              <QRCodeSVG 
                value={url} 
                size={220}
                fgColor={fgColor}
                level="H"
                includeMargin={false}
              />
            </div>

            <div className="mt-8 flex flex-col items-center">
              <div className="p-2 bg-black text-white rounded-lg mb-3">
                <QrCode className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">LinkDa</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">@{profile?.username || 'creator'}</span>
            </div>
          </motion.div>
          
          <p className="mt-8 text-xs text-gray-400 font-medium max-w-[240px] text-center leading-relaxed font-mono uppercase tracking-tight">
            Scan to visit profile • High resolution download available
          </p>
        </div>
      </div>
    </div>
  );
}
