'use client';
import { useState } from 'react'
import { FaArrowRight } from "react-icons/fa";
import { caesarEncrypt } from '../utils/ceaser';
import { aesEncrypt } from '../utils/aes';
const InputPane = () => {
  const [plainText, setPlainText] = useState('');
  const [encryptedText, setEncryptedText] = useState('');
  const [shift, setShift] = useState(3);

  const handleEncrypt = () => {
    const result = caesarEncrypt(plainText, shift);
    setEncryptedText(result);
  };
  const handleEncrypt2 = () => {
  const result = aesEncrypt(plainText, String(shift));
  setEncryptedText(result);
};


  return (
    <main className=' '>
        <div className='use-gilroy-font pb-10 pt-10 px-15 border-2 border-gray-400 rounded-2xl'>
              <h1 className='text-5xl text-[#0F0]'>Caesar Cipher</h1>
              <p className='text-black text-xl ml-10 mt-5'>One of the simplest and oldest encryption techniques. Each letter is shifted by a fixed number of positions in the alphabet.</p>
              
              {/* Shift Input */}
              <div className="flex items-center gap-2 ml-10 mt-10">
                <span className="rounded-full bg-purple-400 h-3 w-3 "></span>
                <h2 className="text-lg text-black">Shift Value</h2>
              </div>
              <div className="ml-13 mt-2">
                <input
                  type="number"
                  value={shift}
                  onChange={(e) => setShift(parseInt(e.target.value) || 0)}
                  className="text-lg text-black border-2 border-gray-400 rounded-2xl bg-gray-100 w-20 p-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  min="0"
                  max="25"
                />
              </div>

              <div className="flex items-center gap-2 ml-10 mt-10">
                <span className="rounded-full bg-purple-400 h-3 w-3 "></span>
                <h2 className="text-lg text-black">Plaintext Input</h2>
              </div> 
              
              <div id="input-output" className='flex items-center justify-between mr-50'>
                <div id='input' className=' ml-13'>
                  <textarea
                    placeholder="Enter your message here..."
                    className="text-lg text-black border-2 border-gray-400 rounded-2xl bg-gray-100 min-w-[400px] min-h-[250px] p-3 align-top resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                    value={plainText}
                    onChange={(e) => setPlainText(e.target.value)}
                  ></textarea>
                </div>
             
                <button 
                  className=' h-20 w-20 bg-blue-300 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors'
                  onClick={handleEncrypt}
                >
                  <FaArrowRight className="text-4xl" />
                </button>
                
                <div id="output">
                  <div className="flex items-center gap-2 -translate-y-7">
                    <span className="rounded-full bg-purple-400 h-3 w-3 "></span>
                    <h2 className="text-lg text-black">Output text Input</h2>
                  </div> 
                  <textarea 
                    placeholder='Output Encrypted Text.....' 
                    readOnly 
                    className='-translate-y-5 text-lg text-black rounded-2xl bg-gray-100 min-w-[400px] min-h-[250px] p-3 align-top resize-none focus:outline-none focus:ring-2 focus:ring-purple-400  border-2 border-gray-400 '
                    value={encryptedText}
                  ></textarea>
                </div>
              </div>
        </div>
    </main>
  )
}

export default InputPane;