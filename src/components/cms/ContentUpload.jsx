import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { motion } from 'framer-motion';
import { UploadCloud, File, CheckCircle } from 'lucide-react';

const ContentUpload = () => {
  const { content, addMedia } = useCMS();
  const [dragActive, setDragActive] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(content.products[0].id);
  const [uploadStatus, setUploadStatus] = useState(null); // 'uploading', 'success'

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    // Mock upload process
    setUploadStatus('uploading');
    
    setTimeout(() => {
      // Mock adding media to the state
      const mockMedia = {
        type: 'video',
        title: `Uploaded_${files[0].name.split('.')[0]}`,
        duration: '01:00',
        url: 'mock-url'
      };
      
      addMedia(selectedProduct, mockMedia);
      setUploadStatus('success');
      
      setTimeout(() => setUploadStatus(null), 3000);
    }, 1500);
  };

  return (
    <div className="cms-page">
      <header className="page-header">
        <h1>Content Upload</h1>
        <p>Distribute new media assets to retail devices.</p>
      </header>

      <div className="upload-container panel">
        <div className="target-selection">
          <label>Select Target Device SKU</label>
          <select 
            value={selectedProduct} 
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="sku-select"
          >
            {content.products.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.id.toUpperCase()})</option>
            ))}
          </select>
        </div>

        <div 
          className={`drop-zone ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input 
            type="file" 
            id="file-upload" 
            multiple 
            accept="video/*, image/*" 
            onChange={handleChange}
          />
          <label htmlFor="file-upload" className="drop-content">
            <UploadCloud size={48} className="upload-icon" />
            <h3>Drag & Drop media here</h3>
            <p>or click to browse files (MP4, JPG, PNG)</p>
          </label>
        </div>

        {uploadStatus === 'uploading' && (
          <motion.div className="upload-progress" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <File size={20} />
            <div className="progress-bar-bg">
              <motion.div 
                className="progress-fill"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5 }}
              />
            </div>
            <span>Uploading...</span>
          </motion.div>
        )}

        {uploadStatus === 'success' && (
          <motion.div className="upload-success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <CheckCircle size={20} />
            <span>Successfully uploaded and attached to {selectedProduct.toUpperCase()}</span>
          </motion.div>
        )}
      </div>

      <style>{`
        .cms-page { padding: 32px; }
        .page-header { margin-bottom: 32px; }
        .page-header h1 { font-size: 2rem; margin-bottom: 4px; }
        .page-header p { color: #666; }

        .panel {
          background: white;
          border-radius: 12px;
          padding: 32px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
          max-width: 800px;
        }

        .target-selection {
          margin-bottom: 24px;
        }

        .target-selection label {
          display: block;
          font-weight: 500;
          margin-bottom: 8px;
          color: #444;
        }

        .sku-select {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          outline: none;
        }

        .drop-zone {
          border: 2px dashed #ccc;
          border-radius: 12px;
          position: relative;
          transition: all 0.2s ease;
          background: #fafafa;
        }

        .drop-zone.active {
          border-color: var(--asus-blue);
          background: rgba(0, 83, 155, 0.05);
        }

        .drop-zone input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }

        .drop-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          pointer-events: none;
        }

        .upload-icon {
          color: var(--asus-blue);
          margin-bottom: 16px;
        }

        .drop-content h3 {
          font-size: 1.2rem;
          margin-bottom: 8px;
        }

        .drop-content p {
          color: #666;
          font-size: 0.9rem;
        }

        .upload-progress {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 24px;
          padding: 16px;
          background: #f8f9fa;
          border-radius: 8px;
        }

        .progress-bar-bg {
          flex: 1;
          height: 8px;
          background: #e9ecef;
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: var(--asus-blue);
        }

        .upload-success {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 24px;
          padding: 16px;
          background: #d4edda;
          color: #155724;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default ContentUpload;
