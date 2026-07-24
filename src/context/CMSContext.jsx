import React, { createContext, useState, useContext, useEffect } from 'react';

const CMSContext = createContext();

// Default ASUS content based on the PDF reference
const defaultContent = {
  products: [
    {
      id: 'cx3401',
      name: 'ASUS Chromebook Vibe CX34',
      tagline: 'Engineered for the Cloud. Built for the Bold.',
      description: 'Experience the ultimate cloud gaming and productivity powerhouse. Featuring a 144Hz display, immersive Harman Kardon audio, and military-grade durability.',
      specs: {
        processor: 'Intel® Core™ i7-12700H',
        graphics: 'Intel® Iris Xe Graphics',
        memory: '16GB LPDDR5 on board',
        storage: '512GB M.2 NVMe™ PCIe® 4.0 SSD',
        display: '14.0-inch, WUXGA (1920 x 1200) 16:10, 144Hz',
        battery: '63WHrs, 3S1P, 3-cell Li-ion',
        weight: '1.40 kg'
      },
      ksp: [
        {
          title: 'AI Productivity',
          subtitle: 'Efficiency',
          description: 'Smarter workflows with built-in AI acceleration for real-time task management.'
        },
        {
          title: 'Military Grade Durability',
          subtitle: 'Endurance',
          description: 'Tested to the MIL-STD-810H standard to ensure your device survives life\'s toughest environments and everyday drops.'
        },
        {
          title: 'Fast Charging',
          subtitle: 'Rapid Power',
          description: 'Power up to 50% in just 30 minutes, keeping you mobile without the wait.'
        }
      ],
      media: [
        { type: 'video', title: 'The Future of Cloud Gaming', duration: '02:45', url: 'mock-vid-1.mp4', poster: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200' },
        { type: 'video', title: 'Design Excellence', duration: '01:20', url: 'mock-vid-2.mp4', poster: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800' },
        { type: 'video', title: 'Immersive Audio', duration: '00:45', url: 'mock-vid-3.mp4', poster: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800' }
      ]
    }
  ],
  campaigns: [],
  activeDeviceId: 'cx3401' // Default detected device
};

export const CMSProvider = ({ children }) => {
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem('asus_cms_data');
    return saved ? JSON.parse(saved) : defaultContent;
  });

  useEffect(() => {
    localStorage.setItem('asus_cms_data', JSON.stringify(content));
  }, [content]);

  const updateProduct = (productId, newData) => {
    setContent(prev => ({
      ...prev,
      products: prev.products.map(p => p.id === productId ? { ...p, ...newData } : p)
    }));
  };

  const addMedia = (productId, mediaItem) => {
    setContent(prev => ({
      ...prev,
      products: prev.products.map(p => {
        if (p.id === productId) {
          return { ...p, media: [...p.media, mediaItem] };
        }
        return p;
      })
    }));
  };

  const addCampaign = (campaign) => {
    setContent(prev => ({
      ...prev,
      campaigns: [...prev.campaigns, campaign]
    }));
  }

  const setActiveDevice = (deviceId) => {
    setContent(prev => ({ ...prev, activeDeviceId: deviceId }));
  };

  return (
    <CMSContext.Provider value={{ content, updateProduct, addMedia, addCampaign, setActiveDevice }}>
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => useContext(CMSContext);
