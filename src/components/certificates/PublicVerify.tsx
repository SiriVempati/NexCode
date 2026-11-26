import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { INITIAL_CERTIFICATES } from '../../services/mockData';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Search,
  ArrowLeft,
  QrCode,
  Download,
  Share2,
} from 'lucide-react';

export const PublicVerify: React.FC = () => {
  const { publicVerifyCertId, setCurrentView } = useApp();
  const [certQuery, setCertQuery] = useState(publicVerifyCertId || 'SKV-2026-9812A');

  const matchedCert = INITIAL_CERTIFICATES.find(c => c.id.toLowerCase() === certQuery.trim().toLowerCase());

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Top Return Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentView('certificates')}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to NexCode</span>
        </button>
        <span className="text-xs text-brand-400 font-mono">Public Verification Portal</span>
      </div>

      {/* Verification Lookup Box */}
      <div className="rounded-2xl bg-navy-900 border border-slate-800 p-8 shadow-2xl space-y-4">
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/20 text-brand-400 border border-brand-500/40 flex items-center justify-center mx-auto text-xl">
            🛡️
          </div>
          <h1 className="text-2xl font-extrabold text-white">Public Certificate Verification</h1>
          <p className="text-xs text-slate-400">
            Verify the authenticity of any credential issued by NexCode.
          </p>
        </div>

        <div className="flex gap-2 max-w-md mx-auto pt-2">
          <input
            type="text"
            value={certQuery}
            onChange={e => setCertQuery(e.target.value)}
            placeholder="Enter Certificate ID (e.g. SKV-2026-9812A)"
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:ring-1 focus:ring-brand-500 uppercase"
          />
          <button
            onClick={() => {}}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Verify</span>
          </button>
        </div>
      </div>

      {/* Verification Result Card */}
      {matchedCert ? (
        <div className="rounded-2xl bg-gradient-to-br from-navy-900 to-emerald-950/30 border-2 border-emerald-500/50 p-8 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>Authentic & Verified Credential</span>
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    Official {matchedCert.category}
                  </span>
                </h2>
                <p className="text-xs text-slate-400">ID: <span className="font-mono text-emerald-400 font-bold">{matchedCert.id}</span></p>
              </div>
            </div>

            {/* Simulated QR Code Badge */}
            <div className="flex items-center gap-2 bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
              <div className="w-10 h-10 bg-white rounded-lg p-1 flex items-center justify-center">
                <QrCode className="w-8 h-8 text-black" />
              </div>
              <div className="text-[10px] text-slate-300">
                <p className="font-bold">Cryptographically Verified</p>
                <p className="text-slate-500">SHA-256 Valid</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Recipient</span>
              <p className="text-sm font-bold text-white mt-0.5">{matchedCert.studentName}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Certification Name</span>
              <p className="text-sm font-bold text-white mt-0.5">{matchedCert.title}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Issuing Authority</span>
              <p className="text-sm font-bold text-white mt-0.5">{matchedCert.issuer}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Issued Date & Grade</span>
              <p className="text-sm font-bold text-emerald-400 mt-0.5">{matchedCert.issuedDate} • {matchedCert.grade}</p>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Verified Skills:</span>
            <div className="flex flex-wrap gap-1.5">
              {matchedCert.skills.map(s => (
                <span key={s} className="text-xs bg-slate-800 text-slate-200 px-3 py-1 rounded-lg border border-slate-700">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-rose-950/20 border border-rose-800/50 p-8 text-center space-y-3">
          <XCircle className="w-10 h-10 text-rose-400 mx-auto" />
          <h3 className="text-lg font-bold text-white">Certificate Not Found</h3>
          <p className="text-xs text-slate-400">
            No active certificate matching "{certQuery}" was found. Verify the ID or check the QR code link.
          </p>
        </div>
      )}
    </div>
  );
};
