import React, {useCallback, useEffect, useState} from 'react'
import Title from "./components/Title.jsx";

const App = () => {

    const [length, setLength] = useState(8);
    const [numberAllowed, setNumberAllowed] = useState(false);
    const [symbolAllowed, setSymbolAllowd] = useState(false);
    const [password, setPassword] = useState("");
    const [copied, setCopied] = useState(false)

    const passwordGenerator = useCallback( () => {
        let pass = "";
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        let numbers = "1234567890";
        let symbols = "@#%&*!~^$+=?/<>|{}[]"

        if (numberAllowed) str += numbers
        if (symbolAllowed) str += symbols

        for (let i = 1; i <= length; i++) {
            const char = Math.floor(Math.random() * str.length);
            pass += str.charAt(char);
        }

        setPassword(pass)
    }, [length, numberAllowed, symbolAllowed])

    useEffect(() => {
        passwordGenerator();
    }, [length, numberAllowed, symbolAllowed, setPassword]);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }



  return <>
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-xl p-6">

              <Title />

              {/* Password Display */}
              <div className="mb-5">
                  <label className="block text-xs font-semibold text-gray-700 mb-2">
                      Your Password
                  </label>
                  <div className="flex gap-2">
                      <input
                          type="text"
                          value={password}
                          readOnly
                          className="flex-1 px-3 py-2 text-lg font-mono bg-gray-50 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                          placeholder="Your password"
                      />
                      <button
                          onClick={copyToClipboard}
                          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md"
                      >
                          {copied ? '✓ Copied!' : '📋 Copy'}
                      </button>
                  </div>
              </div>

              {/* Password Length Slider */}
              <div className="mb-5">
                  <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-semibold text-gray-700">
                          Password Length
                      </label>
                      <span className="text-xl font-bold text-blue-600 bg-blue-50 px-3 py-0.5 rounded-full">
              {length}
            </span>
                  </div>
                  <input
                      type="range"
                      min={5}
                      max={66}
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>5</span>
                      <span>66</span>
                  </div>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-5">
                  <h3 className="text-xs font-semibold text-gray-700">Options</h3>

                  <div className="flex items-center bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                      <input
                          type="checkbox"
                          id="numbers"
                          checked={numberAllowed}
                          onChange={() => setNumberAllowed(!numberAllowed)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                      />
                      <label
                          htmlFor="numbers"
                          className="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
                      >
                          Include Numbers (0-9)
                      </label>
                  </div>

                  <div className="flex items-center bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                      <input
                          type="checkbox"
                          id="symbols"
                          checked={symbolAllowed}
                          onChange={() => setSymbolAllowd(!symbolAllowed)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                      />
                      <label
                          htmlFor="symbols"
                          className="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
                      >
                          Include Symbols (@#%&*)
                      </label>
                  </div>
              </div>

              {/* Generate Button */}
              <button
                  onClick={passwordGenerator}
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-base font-bold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md"
              >
                  🔄 Generate New Password
              </button>

              {/* Footer */}
              <p className="text-center text-xs text-gray-500 mt-4">
                  💡 Tip: Use a unique password for every account
              </p>
          </div>
      </div>
  </>
}

export default App
