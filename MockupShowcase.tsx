import { useState } from 'react';
import { motion } from 'framer-motion';
import { IPhone15Pro, IPhone14Pro, IPhone13, IPhoneSE, IPhone15ProLandscape } from './IPhoneMockups';
import { NeonLogo, HolographicLogo, ChromeLogo, AnimatedLogo } from './LogoDesigns';

interface MockupDemoProps {
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}

function MockupDemo({ title, description, children, className = "" }: MockupDemoProps) {
  return (
    <motion.div 
      className={`bg-gray-900 rounded-xl p-6 ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="mb-4">
        <h3 className="text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
      </div>
      <div className="flex justify-center">
        {children}
      </div>
    </motion.div>
  );
}

// Sample app content for the mockups
function SampleApp() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 flex flex-col">
      <div className="p-6 text-white">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="w-8 h-8 mr-2 bg-white rounded-lg p-1">
              <img 
                src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDE1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIwIEw2MCAyMCBRMTMwIDIwIDE2MCA1MCBRMTgwIDcwIDE4MCA4NSBRMTgwIDEwMCAxNjAgMTIwIFExMzAgMTUwIDYwIDE1MCBMMjAgMTUwIEwyMCAyMCBaIiBmaWxsPSIjRkZEOTNEIi8+CjxwYXRoIGQ9Ik04MCA2MCBMIDE0MCA4MCBRMTQ1IDg1IDE0MCA5MCBMMTA1IDEyNSBROTUgMTM1IDg1IDEyNSBMNzAgMTEwIFE2NSAxMDUgNzAgMTAwIEw5MCA4MCBRMTA1IDY1IDkwIDYwIEw4MCA2MFoiIGZpbGw9IiMzMzMzMzMiLz4KPC9zdmc+"
                alt="Dash"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-xl">Dash</h1>
          </div>
          <div className="w-8 h-8 bg-white/20 rounded-full"></div>
        </div>
        
        <div className="bg-white/10 rounded-2xl p-4 mb-6 backdrop-blur-sm">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full p-3">
              <img 
                src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDE1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIwIEw2MCAyMCBRMTMwIDIwIDE2MCA1MCBRMTgwIDcwIDE4MCA4NSBRMTgwIDEwMCAxNjAgMTIwIFExMzAgMTUwIDYwIDE1MCBMMjAgMTUwIEwyMCAyMFoiIGZpbGw9IiNGRkZGRkYiLz4KPHBhdGggZD0iTTgwIDYwIEwgMTQwIDgwIFExNDUgODUgMTQwIDkwIEwxMDUgMTI1IFE5NSAxMzUgODUgMTI1IEw3MCAxMTAgUTY1IDEwNSA3MCAxMDAgTDkwIDgwIFExMDUgNjUgOTAgNjAgTDgwIDYwWiIgZmlsbD0iIzMzMzMzMyIvPgo8L3N2Zz4K"
                alt="Dash"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">5.2K</div>
            <div className="text-sm opacity-80">Steps Today</div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="text-xl mb-1">2.1mi</div>
            <div className="text-xs opacity-80">Distance</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="text-xl mb-1">24min</div>
            <div className="text-xs opacity-80">Active</div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 bg-white/5 backdrop-blur-sm rounded-t-3xl mt-4 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white">Recent Runs</h2>
          <div className="text-blue-300 text-sm">View All</div>
        </div>
        
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/10 rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-400 rounded-full mr-3"></div>
                <div>
                  <div className="text-white text-sm">Morning Run</div>
                  <div className="text-gray-300 text-xs">3.2 miles • 28:43</div>
                </div>
              </div>
              <div className="text-green-400 text-sm">+12</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LogoApp() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-32 h-32 mx-auto mb-6 bg-yellow-400 rounded-3xl p-6 shadow-2xl">
          <img 
            src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDE1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIwIEw2MCAyMCBRMTMwIDIwIDE2MCA1MCBRMTgwIDcwIDE4MCA4NSBRMTgwIDEwMCAxNjAgMTIwIFExMzAgMTUwIDYwIDE1MCBMMjAgMTUwIEwyMCAyMFoiIGZpbGw9IiMzMzMzMzMiLz4KPHBhdGggZD0iTTgwIDYwIEwgMTQwIDgwIFExNDUgODUgMTQwIDkwIEwxMDUgMTI1IFE5NSAxMzUgODUgMTI1IEw3MCAxMTAgUTY1IDEwNSA3MCAxMDAgTDkwIDgwIFExMDUgNjUgOTAgNjAgTDgwIDYwWiIgZmlsbD0iIzMzMzMzMyIvPgo8L3N2Zz4K"
            alt="Dash"
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-2xl text-white mb-2">Dash</h1>
        <p className="text-yellow-400">Run Forward</p>
      </div>
    </div>
  );
}

function ProfileApp() {
  return (
    <div className="w-full h-full bg-white">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-8 h-8 mr-2 bg-yellow-400 rounded-lg p-1">
              <img 
                src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDE1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIwIEw2MCAyMCBRMTMwIDIwIDE2MCA1MCBRMTgwIDcwIDE4MCA4NSBRMTgwIDEwMCAxNjAgMTIwIFExMzAgMTUwIDYwIDE1MCBMMjAgMTUwIEwyMCAyMFoiIGZpbGw9IiMzMzMzMzMiLz4KPHBhdGggZD0iTTgwIDYwIEwgMTQwIDgwIFExNDUgODUgMTQwIDkwIEwxMDUgMTI1IFE5NSAxMzUgODUgMTI1IEw3MCAxMTAgUTY1IDEwNSA3MCAxMDAgTDkwIDgwIFExMDUgNjUgOTAgNjAgTDgwIDYwWiIgZmlsbD0iIzMzMzMzMyIvPgo8L3N2Zz4K"
                alt="Dash"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-xl text-gray-900">Profile</h1>
          </div>
          <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
        </div>
        
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center p-4">
            <img 
              src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDE1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIwIEw2MCAyMCBRMTMwIDIwIDE2MCA1MCBRMTgwIDcwIDE4MCA4NSBRMTgwIDEwMCAxNjAgMTIwIFExMzAgMTUwIDYwIDE1MCBMMjAgMTUwIEwyMCAyMFoiIGZpbGw9IiNGRkZGRkYiLz4KPHBhdGggZD0iTTgwIDYwIEwgMTQwIDgwIFExNDUgODUgMTQwIDkwIEwxMDUgMTI1IFE5NSAxMzUgODUgMTI1IEw3MCAxMTAgUTY1IDEwNSA3MCAxMDAgTDkwIDgwIFExMDUgNjUgOTAgNjAgTDgwIDYwWiIgZmlsbD0iIzMzMzMzMyIvPgo8L3N2Zz4K"
              alt="Dash"
              className="w-full h-full object-contain"
            />
          </div>
          <h2 className="text-xl text-gray-900 mb-1">Alex Runner</h2>
          <p className="text-gray-500">Dash Premium Member</p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Total Distance</span>
              <span className="text-gray-900">847.3 mi</span>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Best Pace</span>
              <span className="text-gray-900">6:42 /mi</span>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Longest Run</span>
              <span className="text-gray-900">13.1 mi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MockupShowcase() {
  const [selectedColor, setSelectedColor] = useState<'black' | 'silver' | 'gold' | 'blue' | 'purple'>('black');

  const colors = [
    { value: 'black' as const, label: 'Space Black', bg: 'bg-gray-900' },
    { value: 'silver' as const, label: 'Silver', bg: 'bg-gray-200' },
    { value: 'gold' as const, label: 'Gold', bg: 'bg-yellow-200' },
    { value: 'blue' as const, label: 'Blue', bg: 'bg-blue-500' },
    { value: 'purple' as const, label: 'Purple', bg: 'bg-purple-500' }
  ];

  return (
    <div className="space-y-8">
      {/* Color Selector */}
      <div className="bg-gray-900 rounded-xl p-6">
        <h3 className="text-white mb-4">Choose Device Color</h3>
        <div className="flex gap-3">
          {colors.map((color) => (
            <button
              key={color.value}
              onClick={() => setSelectedColor(color.value)}
              className={`w-12 h-12 rounded-full ${color.bg} border-2 transition-all ${
                selectedColor === color.value 
                  ? 'border-white scale-110' 
                  : 'border-gray-600 hover:border-gray-400'
              }`}
              title={color.label}
            />
          ))}
        </div>
      </div>

      {/* iPhone Mockups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <MockupDemo
          title="iPhone 15 Pro"
          description="Latest model with Dynamic Island and titanium design"
        >
          <IPhone15Pro color={selectedColor} className="w-48">
            <SampleApp />
          </IPhone15Pro>
        </MockupDemo>

        <MockupDemo
          title="iPhone 14 Pro"
          description="Dynamic Island with premium features"
        >
          <IPhone14Pro color={selectedColor} className="w-48">
            <ProfileApp />
          </IPhone14Pro>
        </MockupDemo>

        <MockupDemo
          title="iPhone 13"
          description="Classic notch design with modern features"
        >
          <IPhone13 color={selectedColor} className="w-48">
            <LogoApp />
          </IPhone13>
        </MockupDemo>

        <MockupDemo
          title="iPhone SE"
          description="Classic home button design"
        >
          <IPhoneSE color={selectedColor} className="w-44">
            <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-2xl p-3">
                  <img 
                    src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDE1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIwIEw2MCAyMCBRMTMwIDIwIDE2MCA1MCBRMTgwIDcwIDE4MCA4NSBRMTgwIDEwMCAxNjAgMTIwIFExMzAgMTUwIDYwIDE1MCBMMjAgMTUwIEwyMCAyMFoiIGZpbGw9IiMzMzMzMzMiLz4KPHBhdGggZD0iTTgwIDYwIEwgMTQwIDgwIFExNDUgODUgMTQwIDkwIEwxMDUgMTI1IFE5NSAxMzUgODUgMTI1IEw3MCAxMTAgUTY1IDEwNSA3MCAxMDAgTDkwIDgwIFExMDUgNjUgOTAgNjAgTDgwIDYwWiIgZmlsbD0iIzMzMzMzMyIvPgo8L3N2Zz4K"
                    alt="Dash"
                    className="w-full h-full object-contain"
                  />
                </div>
                <h2 className="text-white text-lg">Dash SE</h2>
              </div>
            </div>
          </IPhoneSE>
        </MockupDemo>

        <MockupDemo
          title="iPhone 15 Pro Landscape"
          description="Perfect for wide content and media"
          className="md:col-span-2"
        >
          <IPhone15ProLandscape color={selectedColor} className="w-96">
            <div className="w-full h-full bg-gradient-to-r from-gray-900 via-gray-800 to-black flex items-center justify-center p-8">
              <div className="w-full max-w-md">
                <div className="flex items-center justify-center mb-8">
                  <div className="w-12 h-12 mr-3 bg-yellow-400 rounded-lg p-2">
                    <img 
                      src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDE1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KUGF0aCBkPSJNMjAgMjAgTDYwIDIwIFExMzAgMjAgMTYwIDUwIFExODAgNzAgMTgwIDg1IFExODAgMTAwIDE2MCAxMjAgUTEzMCAxNTAgNjAgMTUwIEwyMCAxNTAgTDIwIDIwWiIgZmlsbD0iIzMzMzMzMyIvPgo8cGF0aCBkPSJNODAgNjAgTCAxNDAgODAgUTE0NSA4NSAxNDAgOTAgTDEwNSAxMjUgUTk1IDEzNSA4NSAxMjUgTDcwIDExMCBRNjUgMTA1IDcwIDEwMCBMOTAgODAgUTEwNSA2NSA5MCA2MCBMODAgNjBaIiBmaWxsPSIjMzMzMzMzIi8+Cjwvc3ZnPgo="
                      alt="Dash"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="text-white">
                    <h2 className="text-xl mb-1">Dash Analytics</h2>
                    <p className="text-yellow-400 text-sm">Performance Dashboard</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-700 rounded-lg p-3 text-center">
                    <div className="text-yellow-400 text-lg">8.2mi</div>
                    <div className="text-gray-300 text-xs">Distance</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3 text-center">
                    <div className="text-yellow-400 text-lg">6:45</div>
                    <div className="text-gray-300 text-xs">Pace</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3 text-center">
                    <div className="text-yellow-400 text-lg">165</div>
                    <div className="text-gray-300 text-xs">BPM</div>
                  </div>
                </div>
              </div>
            </div>
          </IPhone15ProLandscape>
        </MockupDemo>
      </div>

      {/* Usage Examples */}
      <div className="bg-gray-900 rounded-xl p-6">
        <h3 className="text-white mb-4">Usage Examples</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-gray-300 mb-2">Basic Usage</h4>
            <div className="bg-gray-800 rounded-lg p-4 text-sm text-gray-300 font-mono">
              {`<IPhone15Pro color="black" className="w-48">
  <YourAppContent />
</IPhone15Pro>`}
            </div>
          </div>
          <div>
            <h4 className="text-gray-300 mb-2">Available Colors</h4>
            <div className="text-gray-400 text-sm">
              <div>• black (Space Black)</div>
              <div>• silver (Silver)</div>
              <div>• gold (Gold)</div>
              <div>• blue (Blue)</div>
              <div>• purple (Purple)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}