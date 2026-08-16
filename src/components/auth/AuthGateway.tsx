import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Church, Compass, Sparkles } from 'lucide-react';

export default function AuthGateway() {
  return (
    <div className="flex flex-1 min-h-screen bg-neutral-950 font-sans items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Background Gradients & Glows */}
      <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950 via-neutral-900 to-red-950/80"></div>
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/20 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-red-900/30 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="w-full max-w-5xl bg-neutral-900/70 backdrop-blur-2xl border border-red-500/20 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[600px] shadow-2xl shadow-red-950/50 relative z-10">
        
        {/* Left Side: Brand Panel */}
        <div className="lg:col-span-5 bg-black/30 p-8 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
          <div className="relative z-10 flex items-center space-x-3.5">
            <img 
              src="/images/caclha_logo.png" 
              alt="CACLHA Logo" 
              className="w-12 h-12 rounded-full object-cover shadow-lg shadow-red-600/40 border-2 border-red-500/50" 
            />
            <div>
              <span className="font-extrabold text-[10px] tracking-widest text-red-400 uppercase block">
                CHRIST APOSTOLIC CHURCH
              </span>
              <h2 className="text-xs font-semibold text-neutral-300 tracking-wider">
                LIGHTHOUSE ASSEMBLY
              </h2>
            </div>
          </div>

          <div className="my-12 relative z-10 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/30 text-[10px] font-semibold text-red-300">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>Multi-Tenant Architecture Active</span>
            </div>
            <h1 className="text-3xl font-black text-white leading-tight tracking-tight bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent">
              CACLHA CMS Portal
            </h1>
            <p className="text-neutral-400 text-sm leading-relaxed italic">
              ...raising a generation of praise
            </p>
            <p className="text-neutral-400 text-xs leading-relaxed">
              Connect and coordinate branch operations, members database, spiritual tracking, and financial ledgers under a single denominational umbrella.
            </p>
          </div>

          <div className="relative z-10 text-[10px] text-neutral-500">
            Powered by CAC Edge Server • v2.5
          </div>
        </div>

        {/* Right Side: Portal Selection */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Select Access Portal</h3>
            <p className="text-xs text-neutral-400">Choose your administrative level to access the CACLHA management interface.</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Link to="/admin-login" className="block p-5 rounded-2xl bg-black/40 border border-white/10 hover:border-red-500/40 hover:bg-black/60 text-left transition-all group relative overflow-hidden">
              <div className="absolute right-4 top-4 w-2 h-2 rounded-full bg-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-red-500/10 text-red-400 rounded-xl group-hover:bg-red-500/20 transition-all border border-red-500/20">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">Denomination HQ Portal</h4>
                  <p className="text-xs text-neutral-500 mt-1 leading-normal">
                    Spiritual oversight, synod administrative logs, and cross-branch financial auditing.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/organization-login" className="block p-5 rounded-2xl bg-black/40 border border-white/10 hover:border-red-500/40 hover:bg-black/60 text-left transition-all group relative overflow-hidden">
              <div className="absolute right-4 top-4 w-2 h-2 rounded-full bg-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-red-500/10 text-red-400 rounded-xl group-hover:bg-red-500/20 transition-all border border-red-500/20">
                  <Church className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">Local Church Branch Portal</h4>
                  <p className="text-xs text-neutral-500 mt-1 leading-normal">
                    Manage local assembly membership rosters, sermon logs, cell fellowships, and ledger transactions.
                  </p>
                </div>
              </div>
            </Link>
          </div>
          
          <div className="text-[10px] text-neutral-500 text-center">
            Christ Apostolic Church Lighthouse Assembly • IT Division
          </div>
        </div>
      </div>
    </div>
  );
}
