import React from 'react';

export default function AmplifierCircuitNPN() {
  return (
    <div className="w-full h-full bg-white p-8 overflow-auto">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-900">
          УМУМИЙ ЭМИТТЕР СХЕМАСИ БЎЙИЧА КУЧАЙТИРГИЧ КАСКАДИ
        </h2>
        
        <div className="mb-8 text-center">
          <h3 className="text-xl font-semibold text-blue-700 mb-2">
            Транзистор: 2N2925 (NPN - LOW NOISE)
          </h3>
          <p className="text-gray-700">Манба кучланиши: Eм = +8 В</p>
        </div>

        <svg viewBox="0 0 800 600" className="w-full border-2 border-gray-300 rounded-lg bg-gray-50">
          {/* Power supply line - TOP for NPN */}
          <line x1="100" y1="50" x2="600" y2="50" stroke="#e74c3c" strokeWidth="3"/>
          <text x="340" y="40" fill="#e74c3c" fontSize="16" fontWeight="bold">+Eм (+8В)</text>
          
          {/* Ground line - BOTTOM */}
          <line x1="100" y1="550" x2="600" y2="550" stroke="#2c3e50" strokeWidth="3"/>
          <line x1="320" y1="550" x2="320" y2="560" stroke="#2c3e50" strokeWidth="2"/>
          <line x1="310" y1="560" x2="330" y2="560" stroke="#2c3e50" strokeWidth="2"/>
          <line x1="315" y1="565" x2="325" y2="565" stroke="#2c3e50" strokeWidth="2"/>
          
          {/* R1 resistor */}
          <line x1="150" y1="50" x2="150" y2="100" stroke="black" strokeWidth="2"/>
          <rect x="135" y="100" width="30" height="80" fill="none" stroke="black" strokeWidth="2"/>
          <line x1="150" y1="180" x2="150" y2="250" stroke="black" strokeWidth="2"/>
          <text x="160" y="140" fontSize="14" fontWeight="bold">R₁</text>
          <text x="155" y="160" fontSize="12">33 кОм</text>
          
          {/* R2 resistor */}
          <line x1="150" y1="250" x2="150" y2="300" stroke="black" strokeWidth="2"/>
          <rect x="135" y="300" width="30" height="80" fill="none" stroke="black" strokeWidth="2"/>
          <line x1="150" y1="380" x2="150" y2="550" stroke="black" strokeWidth="2"/>
          <text x="160" y="340" fontSize="14" fontWeight="bold">R₂</text>
          <text x="155" y="360" fontSize="12">4.7 кОм</text>
          
          {/* Base connection point */}
          <circle cx="150" cy="250" r="4" fill="black"/>
          <line x1="150" y1="250" x2="250" y2="250" stroke="black" strokeWidth="2"/>
          
          {/* Cin capacitor */}
          <line x1="50" y1="250" x2="100" y2="250" stroke="black" strokeWidth="2"/>
          <line x1="100" y1="230" x2="100" y2="270" stroke="black" strokeWidth="3"/>
          <line x1="110" y1="230" x2="110" y2="270" stroke="black" strokeWidth="3"/>
          <line x1="110" y1="250" x2="150" y2="250" stroke="black" strokeWidth="2"/>
          <text x="90" y="220" fontSize="14" fontWeight="bold">Cкир</text>
          <text x="90" y="295" fontSize="12">1 мкФ</text>
          
          {/* Input signal */}
          <circle cx="30" cy="250" r="15" fill="none" stroke="#3498db" strokeWidth="2"/>
          <text x="20" y="255" fontSize="20" fill="#3498db">~</text>
          <line x1="45" y1="250" x2="50" y2="250" stroke="black" strokeWidth="2"/>
          <text x="10" y="230" fontSize="14" fill="#3498db" fontWeight="bold">Uкир</text>
          
          {/* Transistor 2N2925 (NPN) */}
          <circle cx="320" cy="290" r="50" fill="none" stroke="black" strokeWidth="2"/>
          
          {/* Collector (top) - to +V for NPN */}
          <line x1="320" y1="240" x2="320" y2="160" stroke="black" strokeWidth="3"/>
          
          {/* Base */}
          <line x1="250" y1="250" x2="305" y2="290" stroke="black" strokeWidth="2"/>
          <line x1="305" y1="270" x2="305" y2="310" stroke="black" strokeWidth="3"/>
          
          {/* Emitter (bottom) with arrow pointing OUT for NPN */}
          <line x1="305" y1="300" x2="320" y2="320" stroke="black" strokeWidth="3"/>
          <polygon points="320,320 315,310 325,310" fill="black"/>
          <line x1="320" y1="320" x2="320" y2="380" stroke="black" strokeWidth="3"/>
          
          <text x="340" y="285" fontSize="14" fontWeight="bold">2N2925</text>
          <text x="345" y="305" fontSize="12">(NPN)</text>
          <text x="330" y="325" fontSize="11" fill="#e74c3c">LOW NOISE</text>
          
          {/* Rc resistor */}
          <line x1="320" y1="50" x2="320" y2="100" stroke="black" strokeWidth="2"/>
          <rect x="305" y="100" width="30" height="60" fill="none" stroke="black" strokeWidth="2"/>
          <line x1="320" y1="160" x2="320" y2="180" stroke="black" strokeWidth="2"/>
          <text x="330" y="130" fontSize="14" fontWeight="bold">Rк</text>
          <text x="325" y="150" fontSize="12">400 Ом</text>
          
          {/* Output connection */}
          <circle cx="320" cy="130" r="4" fill="black"/>
          <line x1="320" y1="130" x2="400" y2="130" stroke="black" strokeWidth="2"/>
          
          {/* Cout capacitor */}
          <line x1="400" y1="110" x2="400" y2="150" stroke="black" strokeWidth="3"/>
          <line x1="410" y1="110" x2="410" y2="150" stroke="black" strokeWidth="3"/>
          <line x1="410" y1="130" x2="450" y2="130" stroke="black" strokeWidth="2"/>
          <text x="390" y="100" fontSize="14" fontWeight="bold">Cчиқ</text>
          <text x="390" y="175" fontSize="12">1 мкФ</text>
          
          {/* Load resistor */}
          <line x1="450" y1="130" x2="500" y2="130" stroke="black" strokeWidth="2"/>
          <rect x="485" y="130" width="30" height="80" fill="none" stroke="black" strokeWidth="2"/>
          <line x1="500" y1="210" x2="500" y2="550" stroke="black" strokeWidth="2"/>
          <text x="520" y="170" fontSize="14" fontWeight="bold">Rюк</text>
          <text x="515" y="190" fontSize="12">400 Ом</text>
          
          {/* Output signal */}
          <circle cx="500" cy="270" r="4" fill="red"/>
          <text x="510" y="250" fontSize="14" fill="red" fontWeight="bold">Uчиқ</text>
          
          {/* Re resistor */}
          <line x1="320" y1="380" x2="320" y2="430" stroke="black" strokeWidth="2"/>
          <rect x="305" y="430" width="30" height="60" fill="none" stroke="black" strokeWidth="2"/>
          <line x1="320" y1="490" x2="320" y2="550" stroke="black" strokeWidth="2"/>
          <text x="330" y="455" fontSize="14" fontWeight="bold">Rэ</text>
          <text x="325" y="475" fontSize="12">60 Ом</text>
          
          {/* Ce capacitor */}
          <circle cx="320" cy="460" r="4" fill="black"/>
          <line x1="320" y1="460" x2="380" y2="460" stroke="black" strokeWidth="2"/>
          <line x1="380" y1="440" x2="380" y2="480" stroke="black" strokeWidth="3"/>
          <line x1="390" y1="440" x2="390" y2="480" stroke="black" strokeWidth="3"/>
          <line x1="390" y1="460" x2="420" y2="460" stroke="black" strokeWidth="2"/>
          <line x1="420" y1="460" x2="420" y2="550" stroke="black" strokeWidth="2"/>
          <text x="385" y="430" fontSize="14" fontWeight="bold">Cэ</text>
          <text x="375" y="510" fontSize="12">220 мкФ</text>
          
          {/* Polarity indicators for NPN */}
          <text x="280" y="70" fontSize="16" fill="#e74c3c" fontWeight="bold">+</text>
          <text x="280" y="540" fontSize="16" fill="#2c3e50" fontWeight="bold">−</text>
        </svg>

        <div className="mt-8 grid grid-cols-2 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="text-lg font-bold text-blue-900 mb-3">Қаршиликлар (NPN)</h3>
            <ul className="space-y-1 text-sm">
              <li><strong>R₁:</strong> 33 кОм</li>
              <li><strong>R₂:</strong> 4.7 кОм</li>
              <li><strong>Rк:</strong> 400 Ом</li>
              <li><strong>Rэ:</strong> 60 Ом</li>
              <li><strong>Rюк:</strong> 400 Ом</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h3 className="text-lg font-bold text-green-900 mb-3">Конденсаторлар</h3>
            <ul className="space-y-1 text-sm">
              <li><strong>Cкир:</strong> 1 мкФ (16В)</li>
              <li><strong>Cчиқ:</strong> 1 мкФ (16В)</li>
              <li><strong>Cэ:</strong> 220 мкФ (16В)</li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <h3 className="text-lg font-bold text-yellow-900 mb-3">Иш режими (NPN)</h3>
            <ul className="space-y-1 text-sm">
              <li><strong>IК₀:</strong> 4.7 мА</li>
              <li><strong>IБ₀:</strong> 20 мкА</li>
              <li><strong>UКЭ₀:</strong> 5.84 В</li>
              <li><strong>UБЭ₀:</strong> 0.68 В (мусбат)</li>
            </ul>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <h3 className="text-lg font-bold text-purple-900 mb-3">h-параметрлар (NPN)</h3>
            <ul className="space-y-1 text-sm">
              <li><strong>h₁₁э:</strong> 2.6 кОм</li>
              <li><strong>h₂₁э:</strong> 237 (hFE жадвалда: 235)</li>
              <li><strong>h₂₂э:</strong> 33 мкСм</li>
              <li><strong>h₁₂э:</strong> 2×10⁻⁴</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 bg-red-50 p-4 rounded-lg border-2 border-red-300">
          <h3 className="text-lg font-bold text-red-900 mb-2">⚠️ МУҲИМ: NPN vs PNP фарқи</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <strong>NPN транзистор:</strong>
              <ul className="list-disc list-inside mt-2">
                <li>Коллектор +Eм га уланади (юқорида)</li>
                <li>Эмиттер ерга уланади (пастда)</li>
                <li>UБЭ > 0 (база мусбат)</li>
                <li>Ток коллектордан эмиттерга оқади</li>
              </ul>
            </div>
            <div>
              <strong>PNP транзистор:</strong>
              <ul className="list-disc list-inside mt-2">
                <li>Эмиттер +Eм га уланади (юқорида)</li>
                <li>Коллектор ерга қараб (пастда)</li>
                <li>UБЭ < 0 (база манфий)</li>
                <li>Ток эмиттердан коллекторга оқади</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 className="text-lg font-bold text-green-900 mb-2">Multisim'да йиғиш (NPN):</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Place → Transistors → BJT_NPN → 2N2925</li>
            <li>+8В манбани коллектор занжирига уланг (юқорига)</li>
            <li>Эмиттер занжирини ерга уланг (пастга)</li>
            <li>Барча қаршилик ва конденсаторларни жойлаштиринг</li>
            <li>Қутбларни текширинг: NPN учун + юқорида!</li>
          </ol>
        </div>
      </div>
    </div>
  );
}