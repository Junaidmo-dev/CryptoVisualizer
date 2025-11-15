import MatrixRain from "../components/MatrixRain";
import {Inter} from "next/font/google";
import ScrambleHoverToggle from "../components/ScrambleText";
import TextScramble from "../components/TextScramble";

const inter = Inter({ subsets: ["latin"] });

const Hero = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Matrix Rain */}
      <div className="absolute inset-0 -z-10 ">
        <MatrixRain  />
      </div>

      {/* Foreground Text */}
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="use-gilroy-font text-9xl text-[#3C3] ">
          Cryptography <br /><span className="text-[#F5F5F5]">Visualizer</span>
          
        </h1>
        <p className={`${inter.className} text-2xl mt-6 max-w-2xl mx-auto`}>Explore and visualize cryptographic algorithms — from Plain Text Caesar ciphers to AES , RSA  — in real-time.</p>
        <div id="btn" className="gap-4 mt-8 flex">
            <button className={`py-4 px-6 bg-amber-50 text-lg text-black rounded-full hover:bg-amber-100 hover:scale-115 duration-500 font-bold ${inter.className}`}>View demo</button>
            <button className={`py-4 px-6 bg-[#3C3] text-lg text-black rounded-full hover:bg-[#2B2] hover:scale-115 duration-500 font-bold ${inter.className}`}>Get started</button>
        </div>
        
            {/* <ScrambleHoverToggle /> */}
            <div className="flex gap-6 p-8">
  {/* Cipher Card */}
  <div
    className="p-8 rounded-[20px] border transition-shadow duration-300 cursor-pointer hover:shadow-[0_12px_45px_rgba(0,0,0,0.3)]"
    style={{
      background: "rgba(255, 255, 255, 0.15)",
      boxShadow: "0 8px 40px rgba(0, 0, 0, 0.2)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      border: "1px solid rgba(255, 255, 255, 0.25)",
    }}
  >
    <div className="border border-white/40 text-white text-sm px-3 py-1 rounded-full uppercase tracking-wide mb-4 w-fit">
      Cipher
    </div>
    <TextScramble
      encrypted="Olssv aopz pz Qbuhpk Olyl Alzapun Jpwoly Alea"
      decrypted="Hello this is Junaid Here Testing Cipher Text"
      className="text-white"
    />
  </div>

  {/* RSA Card */}
  <div
    className="p-8 rounded-[20px] border transition-shadow duration-300 cursor-pointer hover:shadow-[0_12px_45px_rgba(0,0,0,0.3)]"
    style={{
      background: "rgba(255, 255, 255, 0.15)",
      boxShadow: "0 8px 40px rgba(0, 0, 0, 0.2)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      border: "1px solid rgba(255, 255, 255, 0.25)",
    }}
  >
    <div className="border border-white/40 text-white text-sm px-3 py-1 rounded-full uppercase tracking-wide mb-4 w-fit">
      RSA
    </div>
    <TextScramble
      encrypted="A3B#Z"
      decrypted="WELCOME HOME"
      chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#"
      intervalSpeed={40}
      className="text-white"
    />
  </div>

  {/* AES Card */}
  <div
    className="p-8 rounded-[20px] border transition-shadow duration-300 cursor-pointer hover:shadow-[0_12px_45px_rgba(0,0,0,0.3)]"
    style={{
      background: "rgba(255, 255, 255, 0.15)",
      boxShadow: "0 8px 40px rgba(0, 0, 0, 0.2)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      border: "1px solid rgba(255, 255, 255, 0.25)",
    }}
  >
    <div className="border border-white/40 text-white text-sm px-3 py-1 rounded-full uppercase tracking-wide mb-4 w-fit">
      AES
    </div>
    <TextScramble
      encrypted="9D!Q"
      decrypted="REACT ROCKS"
      className="text-white"
    />
  </div>
</div>


      </div>
    </div>
  );
};

export default Hero;
