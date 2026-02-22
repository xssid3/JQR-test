import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { QrCode, Download, Link2, Palette, MonitorSmartphone, Settings2 } from 'lucide-react';
import './App.css';

function App() {
  const [text, setText] = useState('https://junoaiqr.com');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(256);
  const qrRef = useRef(null);

  const handleDownload = () => {
    const canvas = qrRef.current.querySelector('canvas');
    if (canvas) {
      const pngUrl = canvas
        .toDataURL('image/png')
        .replace('image/png', 'image/octet-stream');
      let downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = 'JunoAIQR-code.png';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div className="app-container">
      {/* Background Elements */}
      <div className="bg-orb bg-orb-1"></div>
      <div className="bg-orb bg-orb-2"></div>

      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <div className="logo-icon">
            <QrCode />
          </div>
          <span className="logo-text">JunoAIQR</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="left-panel">
          <div className="headline">
            <h1>Create Stunning<br />QR Codes instantly.</h1>
            <p>Design, customize, and download high-quality QR codes for your brand. Perfect for links, contact info, and modern digital presence.</p>
          </div>

          <div className="glass-card">
            <div className="input-group">
              <label className="input-label">
                <Link2 size={18} />
                Content / URL
              </label>
              <input 
                type="text" 
                className="text-input" 
                placeholder="Enter URL or text..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            <div className="controls-grid">
              <div className="input-group">
                <label className="input-label">
                  <Palette size={18} />
                  Foreground Color
                </label>
                <div className="color-picker">
                  <input 
                    type="color" 
                    className="color-input" 
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                  />
                  <span>{fgColor}</span>
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">
                  <Palette size={18} />
                  Background Color
                </label>
                <div className="color-picker">
                  <input 
                    type="color" 
                    className="color-input" 
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                  />
                  <span>{bgColor}</span>
                </div>
              </div>
            </div>

            <div className="slider-container">
               <label className="input-label">
                  <Settings2 size={18} />
                  Size: {size}px
                </label>
                <input 
                  type="range" 
                  className="slider" 
                  min="128" 
                  max="512" 
                  step="8"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                />
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="qr-preview-card">
            <div className="qr-wrapper" ref={qrRef} style={{ background: bgColor }}>
              <QRCodeCanvas 
                value={text || "https://junoaiqr.com"} 
                size={size}
                fgColor={fgColor}
                bgColor={bgColor}
                level="H"
                includeMargin={false}
              />
            </div>
            
            <button className="btn-primary" onClick={handleDownload} aria-label="Download QR Code">
              <Download size={20} />
              Download High-Res
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
