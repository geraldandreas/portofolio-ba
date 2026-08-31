import React from "react";

export const Showcase: React.FC = () => {
  return (
    <section className="py-20 px-[5vw] relative z-25 bg-surface-container reveal-item">
      <div className="max-w-7xl mx-auto">
        <div className="bg-inverse-surface rounded-3xl overflow-hidden shadow-2xl relative aspect-[16/9] md:aspect-[21/9] border border-outline-variant/10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent mix-blend-overlay"></div>
          
          {/* Top window dots */}
          <div className="absolute top-6 left-6 flex gap-2 z-10 select-none">
            <div className="w-3 h-3 rounded-full bg-error"></div>
            <div className="w-3 h-3 rounded-full bg-secondary-container"></div>
            <div className="w-3 h-3 rounded-full bg-primary"></div>
          </div>
          
          {/* Dashboard contents */}
          <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-full opacity-90 pt-8">
              
              {/* Database Schema Card */}
              <div className="bg-on-background/40 hover:bg-on-background/60 transition-colors duration-300 rounded-xl border border-outline-variant/20 flex flex-col p-6 group cursor-default">
                <div className="font-metadata text-primary-fixed mb-4 tracking-wider text-xs font-bold">DATABASE_SCHEMA.SQL</div>
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
                  <span 
                    className="material-symbols-outlined text-6xl text-outline-variant group-hover:text-primary-fixed group-hover:scale-110 group-hover:animate-pulse-glow rounded-full p-4 transition-all duration-500" 
                    data-icon="database"
                  >
                    database
                  </span>
                  <span className="text-xs text-outline-variant/80 font-mono group-hover:text-primary-fixed transition-colors duration-300">
                    Supabase PostgreSQL · 14 Tables
                  </span>
                </div>
              </div>
              
              {/* API Route Performance Card */}
              <div className="bg-on-background/40 hover:bg-on-background/60 transition-colors duration-300 rounded-xl border border-outline-variant/20 flex flex-col p-6 group cursor-default">
                <div className="font-metadata text-secondary-fixed mb-4 tracking-wider text-xs font-bold">API_ROUTE_LATENCY.TS</div>
                <div className="flex-1 flex flex-col gap-3 justify-center">
                  
                  {/* Row 1 */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-outline-variant/80">
                      <span>GET /api/seminar</span>
                      <span>42ms</span>
                    </div>
                    <div className="h-1.5 w-full bg-outline-variant/10 rounded relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full bg-secondary-fixed/50 w-0 group-hover:w-full transition-all duration-700 ease-out delay-75"></div>
                    </div>
                  </div>
                  
                  {/* Row 2 */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-outline-variant/80">
                      <span>POST /api/bimbingan</span>
                      <span>120ms</span>
                    </div>
                    <div className="h-1.5 w-full bg-outline-variant/10 rounded relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full bg-secondary-fixed/50 w-0 group-hover:w-[75%] transition-all duration-700 ease-out delay-150"></div>
                    </div>
                  </div>
                  
                  {/* Row 3 */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-outline-variant/80">
                      <span>GET /api/proposal</span>
                      <span>58ms</span>
                    </div>
                    <div className="h-1.5 w-full bg-outline-variant/10 rounded relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full bg-secondary-fixed/50 w-0 group-hover:w-[85%] transition-all duration-700 ease-out delay-225"></div>
                    </div>
                  </div>
                  
                  {/* Row 4 */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-outline-variant/80">
                      <span>PUT /api/schedule</span>
                      <span>190ms</span>
                    </div>
                    <div className="h-1.5 w-full bg-outline-variant/10 rounded relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full bg-secondary-fixed/50 w-0 group-hover:w-[50%] transition-all duration-700 ease-out delay-300"></div>
                    </div>
                  </div>
                  
                </div>
              </div>
              
              {/* UAT Checklist Card */}
              <div className="bg-on-background/40 hover:bg-on-background/60 transition-colors duration-300 rounded-xl border border-outline-variant/20 flex flex-col p-6 group cursor-default">
                <div className="font-metadata text-tertiary-fixed mb-4 tracking-wider text-xs font-bold">UAT_CHECKLIST.MD</div>
                <div className="flex-1 flex flex-col gap-3 justify-center text-xs font-mono text-outline-variant/90">
                  
                  <div className="flex items-center gap-2 group/item">
                    <span 
                      className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors duration-300 text-sm" 
                      data-icon="check_box"
                    >
                      check_box
                    </span>
                    <span>Role Auth (Mahasiswa/Dosen/Kaprodi)</span>
                  </div>
                  
                  <div className="flex items-center gap-2 group/item">
                    <span 
                      className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors duration-300 text-sm" 
                      data-icon="check_box"
                    >
                      check_box
                    </span>
                    <span>PDF Document Upload (Supabase Store)</span>
                  </div>
                  
                  <div className="flex items-center gap-2 group/item">
                    <span 
                      className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors duration-300 text-sm" 
                      data-icon="check_box_outline_blank"
                    >
                      check_box_outline_blank
                    </span>
                    <span>Realtime Schedule Notifications</span>
                  </div>
                  
                </div>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};
