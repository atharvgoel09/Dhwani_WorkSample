'use client';

export default function GradientBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Cream Blob */}
      <div 
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#F5F0E8] opacity-60 rounded-full blur-[120px]" 
        style={{ animation: 'float 24s ease-in-out infinite' }}
      />
      {/* Gold Blob */}
      <div 
        className="absolute top-[20%] right-[-10%] w-[45vw] h-[45vw] bg-[#C4A265]/5 opacity-40 rounded-full blur-[130px]" 
        style={{ animation: 'float 28s ease-in-out infinite 2s' }}
      />
      {/* Lavender Blob */}
      <div 
        className="absolute bottom-[10%] left-[-5%] w-[40vw] h-[40vw] bg-[#E8E0F0]/15 opacity-40 rounded-full blur-[120px]" 
        style={{ animation: 'float 26s ease-in-out infinite 1s' }}
      />
      {/* Peach Blob */}
      <div 
        className="absolute bottom-[-10%] right-[10%] w-[50vw] h-[50vw] bg-[#F0D5C0]/10 opacity-30 rounded-full blur-[140px]" 
        style={{ animation: 'float 30s ease-in-out infinite 3s' }}
      />
    </div>
  );
}