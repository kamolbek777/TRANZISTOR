import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer } from 'recharts';

export default function FrequencyResponseNPN() {
  const generateData = () => {
    const data = [];
    const KUmax = 18;
    const fp = 200;
    const fy = 556000; // 556 kHz for NPN with hFE=237
    
    // Low frequency range (10Hz - 1kHz)
    for (let f = 10; f <= 100; f += 10) {
      const lowFilter = f / Math.sqrt(f * f + fp * fp);
      const KU = KUmax * lowFilter;
      data.push({ freq: f, KU: parseFloat(KU.toFixed(2)), label: `${f}Hz` });
    }
    
    for (let f = 200; f <= 1000; f += 100) {
      const lowFilter = f / Math.sqrt(f * f + fp * fp);
      const KU = KUmax * lowFilter;
      data.push({ freq: f, KU: parseFloat(KU.toFixed(2)), label: `${f}Hz` });
    }
    
    // Mid frequency range (2kHz - 500kHz) - flat response
    for (let f = 2000; f <= 100000; f += 10000) {
      data.push({ freq: f, KU: KUmax, label: `${f/1000}kHz` });
    }
    
    for (let f = 200000; f <= 500000; f += 50000) {
      data.push({ freq: f, KU: KUmax, label: `${f/1000}kHz` });
    }
    
    // High frequency range (556kHz - 10MHz)
    for (let f = 556000; f <= 1000000; f += 100000) {
      const lowFilter = f / Math.sqrt(f * f + fp * fp);
      const highFilter = fy / Math.sqrt(f * f + fy * fy);
      const KU = KUmax * lowFilter * highFilter;
      data.push({ freq: f, KU: parseFloat(KU.toFixed(2)), label: `${f/1000}kHz` });
    }
    
    for (let f = 2000000; f <= 10000000; f += 1000000) {
      const lowFilter = f / Math.sqrt(f * f + fp * fp);
      const highFilter = fy / Math.sqrt(f * f + fy * fy);
      const KU = KUmax * lowFilter * highFilter;
      data.push({ freq: f, KU: parseFloat(KU.toFixed(2)), label: `${f/1000000}MHz` });
    }
    
    return data;
  };

  const data = generateData();

  return (
    <div className="w-full h-full bg-white p-6">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-900">
        АМПЛИТУДА-ЧАСТОТА ТАВСИФИ (АЧТ)
      </h2>
      <h3 className="text-lg text-center mb-2 text-gray-700">
        2N2925 транзистори учун УЭ каскади (NPN)
      </h3>
      <p className="text-center mb-6 text-sm text-gray-600">
        Low Noise - Паст шовқинли транзистор
      </p>
      
      <div className="mb-6">
        <ResponsiveContainer width="100%" height={420}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="freq" 
              scale="log"
              domain={[10, 10000000]}
              tickFormatter={(value) => {
                if (value < 1000) return `${value}`;
                if (value < 1000000) return `${value/1000}к`;
                return `${value/1000000}М`;
              }}
              label={{ value: 'Частота (Гц, кГц, МГц)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              domain={[0, 20]}
              label={{ value: 'KU (марта)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              formatter={(value) => [`${value} марта`, 'KU']}
              labelFormatter={(label) => {
                if (label < 1000) return `${label} Гц`;
                if (label < 1000000) return `${(label/1000).toFixed(1)} кГц`;
                return `${(label/1000000).toFixed(1)} МГц`;
              }}
            />
            <Legend />
            
            <ReferenceLine x={200} stroke="red" strokeDasharray="5 5" label={{ value: 'fп=200Гц', position: 'top', fill: 'red' }} />
            <ReferenceLine x={556000} stroke="green" strokeDasharray="5 5" label={{ value: 'fю=556кГц', position: 'top', fill: 'green' }} />
            <ReferenceLine y={18} stroke="blue" strokeDasharray="3 3" label={{ value: 'KUmax=18', position: 'right', fill: 'blue' }} />
            <ReferenceLine y={12.73} stroke="orange" strokeDasharray="3 3" label={{ value: '-3дБ (12.7)', position: 'right', fill: 'orange' }} />
            
            <Line type="monotone" dataKey="KU" stroke="#2563eb" strokeWidth={3} dot={false} name="Кучайтириш KU (NPN)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-300">
          <h4 className="font-bold text-blue-900 mb-2">Максимал кучайтириш</h4>
          <p className="text-3xl font-bold text-blue-700">KUmax = 18</p>
          <p className="text-sm text-gray-600 mt-1">25 дБ</p>
          <p className="text-xs text-gray-500 mt-2">NPN: h₂₁э = 237</p>
        </div>
        
        <div className="bg-red-50 p-4 rounded-lg border-2 border-red-300">
          <h4 className="font-bold text-red-900 mb-2">Паст чегара</h4>
          <p className="text-3xl font-bold text-red-700">fп = 200 Гц</p>
          <p className="text-sm text-gray-600 mt-1">-3 дБ нуқтаси</p>
          <p className="text-xs text-gray-500 mt-2">Cкир, Cчиқ чегараси</p>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg border-2 border-green-300">
          <h4 className="font-bold text-green-900 mb-2">Юқори чегара</h4>
          <p className="text-3xl font-bold text-green-700">fю = 556 кГц</p>
          <p className="text-sm text-gray-600 mt-1">-3 дБ нуқтаси</p>
          <p className="text-xs text-gray-500 mt-2">fТ/KU = 10МГц/18</p>
        </div>
      </div>

      <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-300 mb-6">
        <h4 className="font-bold text-purple-900 mb-2 text-center text-lg">Ўтказиш оралиғи</h4>
        <p className="text-4xl font-bold text-purple-700 text-center">Δf = 556 кГц</p>
        <p className="text-center text-gray-600 mt-2">Δf = fю - fп = 556 кГц - 0.2 кГц ≈ 556 кГц</p>
        <p className="text-center text-sm text-green-700 font-semibold mt-3">✓ Юқори ўтказиш оралиғи (NPN LOW NOISE)</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-300">
          <h4 className="font-bold text-yellow-900 mb-3">АЧТ соҳалари:</h4>
          <ul className="space-y-2 text-sm">
            <li><strong>• f &lt; 200 Гц:</strong> Боғловчи конденсаторлар реактив қаршилиги ошади</li>
            <li><strong>• 200 Гц - 556 кГц:</strong> Текис кучайтириш KU = 18 марта</li>
            <li><strong>• f &gt; 556 кГц:</strong> Паразит сиғимлар чегараси</li>
          </ul>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border border-green-300">
          <h4 className="font-bold text-green-900 mb-3">NPN афзалликлари:</h4>
          <ul className="space-y-2 text-sm">
            <li><strong>• Юқори h₂₁э:</strong> 237 (PNP: 118)</li>
            <li><strong>• Юқори KU:</strong> 18 (PNP: 12)</li>
            <li><strong>• Low Noise:</strong> Паст шовқин</li>
            <li><strong>• Юқори частота:</strong> fТ = 10 МГц</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
        <h4 className="font-bold text-gray-900 mb-2">✅ Тузатилган формула:</h4>
        <p className="text-sm font-mono bg-white p-2 rounded border">
          KU(f) = KUmax × [f/√(f²+fp²)] × [fy/√(f²+fy²)]
        </p>
        <p className="text-xs text-gray-600 mt-2">Иккала фильтр (паст ва юқори) биргаликда ишлайди!</p>
      </div>
    </div>
  );
}