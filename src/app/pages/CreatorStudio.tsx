import { useState, useRef } from "react";
import { Upload, Check, Eye, Send, ChevronRight, Palette, Layers } from "lucide-react";

const caseTemplates = [
  { id: "round-steel", name: "Round Steel", size: "40mm" },
  { id: "round-gold", name: "Round Gold", size: "38mm" },
  { id: "cushion-black", name: "Cushion Black", size: "42mm" },
  { id: "square-silver", name: "Square Silver", size: "36mm" },
];

const strapTemplates = [
  { id: "leather-brown", name: "Brown Leather" },
  { id: "leather-black", name: "Black Leather" },
  { id: "steel-mesh", name: "Steel Mesh" },
  { id: "rubber-black", name: "Black Rubber" },
  { id: "nato-olive", name: "Olive NATO" },
];

const steps = ["Upload Dial", "Choose Case", "Choose Strap", "Preview & Publish"];

export function CreatorStudio() {
  const [step, setStep] = useState(0);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [selectedStrap, setSelectedStrap] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
      setTimeout(() => setStep(1), 800);
    }
  };

  const handleSubmit = () => {
    if (!title) return;
    setSubmitted(true);
  };

  return (
    <div style={{ fontFamily: "'Jost', sans-serif" }} className="pt-20 min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <div className="border-b border-white/8 py-14 text-center">
        <p className="text-[#C4964A] text-[10px] tracking-[0.3em] uppercase mb-3">UGC</p>
        <h1
          style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 5vw, 4rem)", lineHeight: 1.05 }}
          className="text-white"
        >
          Creator Studio
        </h1>
        <p className="text-white/40 text-xs tracking-wide mt-4 max-w-md mx-auto leading-relaxed">
          Design your custom watch, preview it in 3D, and publish it for the world to try on.
        </p>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-12">
        {submitted ? (
          /* Success State */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 border-2 border-[#C4964A] rounded-full flex items-center justify-center mb-6">
              <Check size={28} className="text-[#C4964A]" />
            </div>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "2rem" }}
              className="text-white mb-4"
            >
              Creation Submitted!
            </h2>
            <p className="text-white/40 text-xs leading-relaxed max-w-xs mb-8">
              Your watch design has been sent for review. Our team will approve it within 24 hours to ensure it meets our community guidelines.
            </p>
            <button
              onClick={() => { setSubmitted(false); setStep(0); setUploadedImage(null); setSelectedCase(null); setSelectedStrap(null); setTitle(""); setDesc(""); }}
              className="border border-[#C4964A] text-[#C4964A] px-8 py-3 text-xs tracking-[0.2em] uppercase hover:bg-[#C4964A] hover:text-black transition-all duration-300"
            >
              Create Another
            </button>
          </div>
        ) : (
          <>
            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-0 mb-12 overflow-x-auto">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center">
                  <button
                    onClick={() => i < step && setStep(i)}
                    className="flex items-center gap-2 px-1"
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] transition-all duration-300 ${
                        i < step
                          ? "bg-[#C4964A] text-black"
                          : i === step
                          ? "border-2 border-[#C4964A] text-[#C4964A]"
                          : "border border-white/20 text-white/30"
                      }`}
                    >
                      {i < step ? <Check size={10} /> : i + 1}
                    </div>
                    <span
                      className={`text-[9px] tracking-[0.15em] uppercase whitespace-nowrap ${
                        i === step ? "text-[#C4964A]" : i < step ? "text-white/50" : "text-white/20"
                      }`}
                    >
                      {s}
                    </span>
                  </button>
                  {i < steps.length - 1 && (
                    <ChevronRight size={12} className="text-white/15 mx-2 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
              {/* Left: Steps */}
              <div className="lg:col-span-3">
                {/* Step 0: Upload */}
                {step === 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <Upload size={16} className="text-[#C4964A]" />
                      <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.5rem" }}
                        className="text-white"
                      >
                        Upload Watch Dial Image
                      </h2>
                    </div>
                    <p className="text-white/40 text-xs leading-relaxed mb-8">
                      Upload your custom watch face (dial) image. We accept PNG, JPG, or SVG files. Our tool will automatically crop it to fit the watch case.
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileRef}
                      onChange={handleFile}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileRef.current?.click()}
                      className="w-full border-2 border-dashed border-white/15 hover:border-[#C4964A]/50 bg-[#111111] hover:bg-[#141414] transition-all duration-300 rounded-none flex flex-col items-center justify-center py-20 gap-5 group"
                    >
                      <div className="w-14 h-14 border border-white/20 group-hover:border-[#C4964A]/50 flex items-center justify-center transition-all duration-300">
                        <Upload size={22} className="text-white/30 group-hover:text-[#C4964A] transition-colors duration-300" />
                      </div>
                      <div className="text-center">
                        <p className="text-white/60 text-xs tracking-[0.15em] uppercase mb-2">Click to Upload</p>
                        <p className="text-white/25 text-[10px]">PNG, JPG, SVG · Max 5MB</p>
                      </div>
                    </button>

                    {/* Or use sample */}
                    <div className="mt-6 text-center">
                      <p className="text-white/25 text-[10px] mb-4 tracking-wide">Or start with a sample dial</p>
                      <div className="flex gap-3 justify-center">
                        {["Black", "White", "Blue"].map((color) => (
                          <button
                            key={color}
                            onClick={() => { setUploadedImage("sample-" + color); setStep(1); }}
                            className="border border-white/15 text-white/40 px-4 py-2 text-[9px] tracking-[0.15em] uppercase hover:border-[#C4964A] hover:text-[#C4964A] transition-all duration-200"
                          >
                            {color} Dial
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 1: Case */}
                {step === 1 && (
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <Layers size={16} className="text-[#C4964A]" />
                      <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.5rem" }}
                        className="text-white"
                      >
                        Choose Case Template
                      </h2>
                    </div>
                    <p className="text-white/40 text-xs leading-relaxed mb-8">
                      Select a watch case shape and material. Your dial image will be automatically mapped onto the case.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      {caseTemplates.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setSelectedCase(c.id)}
                          className={`border p-6 text-left transition-all duration-200 ${
                            selectedCase === c.id
                              ? "border-[#C4964A] bg-[#C4964A]/5"
                              : "border-white/10 hover:border-white/25 bg-[#111111]"
                          }`}
                        >
                          <div className="w-12 h-12 bg-white/5 rounded-full mx-auto mb-4 flex items-center justify-center">
                            <div
                              className={`w-8 h-8 ${c.id.includes("square") ? "" : "rounded-full"} border-2 ${
                                selectedCase === c.id ? "border-[#C4964A]" : "border-white/25"
                              }`}
                            />
                          </div>
                          <p className="text-white/80 text-xs text-center">{c.name}</p>
                          <p className="text-white/30 text-[10px] text-center mt-1">{c.size}</p>
                          {selectedCase === c.id && (
                            <div className="flex justify-center mt-3">
                              <Check size={12} className="text-[#C4964A]" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => selectedCase && setStep(2)}
                      disabled={!selectedCase}
                      className="mt-6 w-full py-3 bg-[#C4964A] text-black text-xs tracking-[0.2em] uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#d4a85a] transition-all duration-300"
                    >
                      Continue
                    </button>
                  </div>
                )}

                {/* Step 2: Strap */}
                {step === 2 && (
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <Palette size={16} className="text-[#C4964A]" />
                      <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.5rem" }}
                        className="text-white"
                      >
                        Choose Strap
                      </h2>
                    </div>
                    <p className="text-white/40 text-xs leading-relaxed mb-8">
                      Pick a strap material and color to complete your watch design.
                    </p>
                    <div className="flex flex-col gap-3">
                      {strapTemplates.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setSelectedStrap(s.id)}
                          className={`flex items-center gap-4 border p-4 text-left transition-all duration-200 ${
                            selectedStrap === s.id
                              ? "border-[#C4964A] bg-[#C4964A]/5"
                              : "border-white/10 hover:border-white/20 bg-[#111111]"
                          }`}
                        >
                          <div className="w-8 h-2 rounded-full" style={{
                            background: s.id.includes("brown") ? "#8B5E3C" :
                              s.id.includes("black") ? "#1A1A1A" :
                              s.id.includes("mesh") ? "#9CA3AF" :
                              s.id.includes("rubber") ? "#111827" : "#6B7280"
                          }} />
                          <p className="text-white/70 text-xs flex-1">{s.name}</p>
                          {selectedStrap === s.id && <Check size={12} className="text-[#C4964A]" />}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => selectedStrap && setStep(3)}
                      disabled={!selectedStrap}
                      className="mt-6 w-full py-3 bg-[#C4964A] text-black text-xs tracking-[0.2em] uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#d4a85a] transition-all duration-300"
                    >
                      Preview My Design
                    </button>
                  </div>
                )}

                {/* Step 3: Preview & Publish */}
                {step === 3 && (
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <Send size={16} className="text-[#C4964A]" />
                      <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.5rem" }}
                        className="text-white"
                      >
                        Publish Your Creation
                      </h2>
                    </div>
                    <p className="text-white/40 text-xs leading-relaxed mb-8">
                      Give your watch a name and description, then submit for review. Our moderators will approve it within 24h.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label className="text-white/50 text-[9px] tracking-[0.2em] uppercase block mb-2">
                          Watch Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Midnight Genesis"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="w-full bg-[#111111] border border-white/10 focus:border-[#C4964A]/50 text-white/80 px-4 py-3 text-xs placeholder:text-white/20 focus:outline-none transition-colors duration-200"
                        />
                      </div>
                      <div>
                        <label className="text-white/50 text-[9px] tracking-[0.2em] uppercase block mb-2">
                          Description
                        </label>
                        <textarea
                          placeholder="Tell the story behind your design..."
                          value={desc}
                          onChange={(e) => setDesc(e.target.value)}
                          rows={4}
                          className="w-full bg-[#111111] border border-white/10 focus:border-[#C4964A]/50 text-white/80 px-4 py-3 text-xs placeholder:text-white/20 focus:outline-none transition-colors duration-200 resize-none"
                        />
                      </div>
                    </div>
                    <button
                      onClick={handleSubmit}
                      disabled={!title}
                      className="mt-6 w-full flex items-center justify-center gap-2 py-4 bg-[#C4964A] text-black text-xs tracking-[0.2em] uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#d4a85a] transition-all duration-300"
                    >
                      <Send size={13} /> Submit for Review
                    </button>
                  </div>
                )}
              </div>

              {/* Right: Preview */}
              <div className="lg:col-span-2">
                <p className="text-white/25 text-[9px] tracking-[0.25em] uppercase mb-4">Live Preview</p>
                <div className="bg-[#111111] border border-white/8 p-6 flex flex-col items-center">
                  {/* Watch Preview Mock */}
                  <div className="relative w-40 h-52 flex items-center justify-center mb-6">
                    {/* Strap top */}
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-14 rounded-t"
                      style={{
                        background: selectedStrap?.includes("brown") ? "#8B5E3C" :
                          selectedStrap?.includes("black") || selectedStrap?.includes("rubber") ? "#1A1A1A" :
                          selectedStrap?.includes("mesh") ? "#9CA3AF" :
                          selectedStrap?.includes("olive") ? "#6B7280" : "#333"
                      }}
                    />
                    {/* Watch case */}
                    <div
                      className={`relative z-10 w-28 h-28 flex items-center justify-center border-4 ${
                        selectedCase?.includes("gold") ? "border-yellow-600 bg-yellow-900/20" :
                        selectedCase?.includes("black") ? "border-gray-700 bg-gray-900" :
                        selectedCase?.includes("silver") ? "border-gray-400 bg-gray-600/20" :
                        "border-gray-500 bg-gray-800/20"
                      } ${selectedCase?.includes("square") ? "" : "rounded-full"}`}
                    >
                      {uploadedImage && !uploadedImage.startsWith("sample") ? (
                        <img src={uploadedImage} alt="Dial" className={`w-20 h-20 object-cover ${selectedCase?.includes("square") ? "" : "rounded-full"}`} />
                      ) : (
                        <div
                          className={`w-20 h-20 flex items-center justify-center ${selectedCase?.includes("square") ? "" : "rounded-full"}`}
                          style={{
                            background: uploadedImage === "sample-White" ? "#F5F5F0" :
                              uploadedImage === "sample-Blue" ? "#1E3A5F" : "#0A0A0A"
                          }}
                        >
                          <div className="w-2 h-2 bg-[#C4964A] rounded-full" />
                          {[12, 3, 6, 9].map((pos) => (
                            <div
                              key={pos}
                              className="absolute w-0.5 h-2 bg-white/60"
                              style={{ transform: `rotate(${(pos / 12) * 360}deg) translateY(-36px)` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    {/* Strap bottom */}
                    <div
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-14 rounded-b"
                      style={{
                        background: selectedStrap?.includes("brown") ? "#8B5E3C" :
                          selectedStrap?.includes("black") || selectedStrap?.includes("rubber") ? "#1A1A1A" :
                          selectedStrap?.includes("mesh") ? "#9CA3AF" :
                          selectedStrap?.includes("olive") ? "#6B7280" : "#333"
                      }}
                    />
                  </div>

                  <p className="text-white/60 text-xs text-center mb-1">
                    {title || "Your Watch Name"}
                  </p>
                  <p className="text-white/25 text-[10px] text-center">
                    {selectedCase ? caseTemplates.find(c => c.id === selectedCase)?.name : "No case selected"} ·{" "}
                    {selectedStrap ? strapTemplates.find(s => s.id === selectedStrap)?.name : "No strap selected"}
                  </p>

                  <button className="mt-6 flex items-center gap-2 border border-white/15 text-white/40 px-5 py-2 text-[9px] tracking-[0.2em] uppercase hover:border-[#C4964A] hover:text-[#C4964A] transition-all duration-200">
                    <Eye size={12} /> Preview in 3D
                  </button>
                </div>

                {/* Progress */}
                <div className="mt-6 space-y-2">
                  {[
                    { label: "Dial", done: !!uploadedImage },
                    { label: "Case", done: !!selectedCase },
                    { label: "Strap", done: !!selectedStrap },
                    { label: "Published", done: submitted },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className={`w-4 h-4 border flex items-center justify-center ${item.done ? "border-[#C4964A] bg-[#C4964A]/10" : "border-white/15"}`}>
                        {item.done && <Check size={8} className="text-[#C4964A]" />}
                      </div>
                      <p className={`text-[10px] tracking-wide ${item.done ? "text-white/60" : "text-white/20"}`}>
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
