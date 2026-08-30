import React, { useState } from "react";
import { 
  ShieldCheck, 
  Lock, 
  ScanFace, 
  Key, 
  AlertTriangle, 
  CheckCircle2, 
  Smartphone, 
  Globe, 
  Cpu, 
  RefreshCw,
  Eye,
  Activity
} from "lucide-react";

interface SecurityCenterProps {
  isBiometricActive: boolean;
  onToggleBiometrics: () => void;
}

export const SecurityCenter: React.FC<SecurityCenterProps> = ({
  isBiometricActive,
  onToggleBiometrics
}) => {
  const [isEmergencyLocked, setIsEmergencyLocked] = useState(false);
  const [isTestingFaceId, setIsTestingFaceId] = useState(false);
  const [testSuccess, setTestSuccess] = useState(false);

  const handleTestFaceId = () => {
    setIsTestingFaceId(true);
    setTestSuccess(false);

    setTimeout(() => {
      setIsTestingFaceId(false);
      setTestSuccess(true);
      setTimeout(() => setTestSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Title */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Security Vault</h1>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mt-1">
              End-to-End Encrypted data protection, WebAuthn Passkeys, and session audit logs.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="px-4 py-2 bg-zinc-100 border border-zinc-200 text-zinc-800 rounded-full text-xs font-black uppercase tracking-wider">
              TLS 1.3 • AES-256-GCM
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Biometrics + Emergency Lock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Biometrics & Passkeys (7 Cols) */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-black text-white rounded-2xl">
                <ScanFace className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-black uppercase text-zinc-900">Biometric Passkey</h2>
                <p className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Face ID / Touch ID hardware authorization</p>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              onClick={onToggleBiometrics}
              className={`w-14 h-7 rounded-full transition-colors p-1 relative ${
                isBiometricActive ? 'bg-black' : 'bg-zinc-200'
              }`}
              id="biometrics-master-toggle"
            >
              <span className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                isBiometricActive ? 'translate-x-7' : 'translate-x-0'
              }`} />
            </button>
          </div>

          <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-3 font-black text-xs uppercase tracking-wider text-zinc-700">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Passkey Status:</span>
              <span className={isBiometricActive ? 'text-emerald-600 font-black' : 'text-zinc-500 font-black'}>
                {isBiometricActive ? '✓ Registered & Active' : 'Disabled'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Hardware Enclave:</span>
              <span className="text-zinc-900 font-mono font-black">Secure Enclave / TPM 2.0</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleTestFaceId}
              disabled={isTestingFaceId}
              className="w-full py-4 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-black text-xs uppercase tracking-widest border border-zinc-200 flex items-center justify-center space-x-2 transition-colors"
              id="test-biometric-scanner-btn"
            >
              <ScanFace className="w-4 h-4 text-emerald-600" />
              <span>{isTestingFaceId ? "Scanning Hardware..." : "Test Face ID Sensor"}</span>
            </button>

            {testSuccess && (
              <p className="text-xs text-emerald-600 font-black uppercase tracking-wider text-center animate-fade-in flex items-center justify-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Biometric Sensor Verified! Handshake Success.</span>
              </p>
            )}
          </div>
        </div>

        {/* Emergency Lock (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-200">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-black uppercase text-zinc-900">Emergency Lock</h2>
              <p className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Freeze transfers instantly</p>
            </div>
          </div>

          <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Halt all outgoing money transfers immediately if you suspect unauthorized access.
          </p>

          <button
            onClick={() => setIsEmergencyLocked(!isEmergencyLocked)}
            className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
              isEmergencyLocked
                ? "bg-rose-600 text-white shadow-md"
                : "bg-zinc-100 hover:bg-zinc-200 text-rose-600 border border-zinc-200"
            }`}
            id="emergency-lock-toggle-btn"
          >
            {isEmergencyLocked ? "🔒 Account Emergency Locked" : "Toggle Emergency Lock"}
          </button>
        </div>

      </div>

      {/* Active Encrypted Sessions Audit Table */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
        <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900 flex items-center space-x-2">
          <Activity className="w-5 h-5 text-emerald-500" />
          <span>Active Authenticated Sessions</span>
        </h3>

        <div className="divide-y divide-zinc-200">
          <div className="py-4 flex items-center justify-between text-xs font-black uppercase text-zinc-900">
            <div className="flex items-center space-x-3">
              <Smartphone className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="font-black text-zinc-900">iPhone 16 Pro (Current Session)</p>
                <p className="text-[10px] font-bold text-zinc-400 tracking-wider font-mono">TLS 1.3 • AES-256-GCM • Passkey Active</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full font-black text-[10px] uppercase tracking-wider">
              Active Now
            </span>
          </div>

          <div className="py-4 flex items-center justify-between text-xs font-black uppercase text-zinc-900">
            <div className="flex items-center space-x-3">
              <Globe className="w-5 h-5 text-zinc-400" />
              <div>
                <p className="font-black text-zinc-900">Chrome macOS Web Dashboard</p>
                <p className="text-[10px] font-bold text-zinc-400 tracking-wider font-mono">IP: 198.51.100.42 • Session Valid</p>
              </div>
            </div>
            <span className="text-zinc-400 text-[10px] font-bold tracking-wider">Active 2h ago</span>
          </div>
        </div>
      </div>

    </div>
  );
};
