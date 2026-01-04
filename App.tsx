
import React, { useState, useCallback, useEffect } from 'react';
import { 
  Shield, 
  Terminal, 
  Lock, 
  Globe, 
  Zap, 
  Server, 
  ChevronRight, 
  Menu, 
  X,
  Database,
  Eye,
  Radar,
  ExternalLink,
  Cpu,
  Loader2,
  Activity,
  ArrowRight,
  UserCheck,
  Fingerprint
} from 'lucide-react';
import { Button } from './components/Button';
import { Logo } from './components/Logo';
import ThreatMap from './components/ThreatMap';
import { SecurityScanner } from './components/SecurityScanner';
import { AdvisorChat } from './components/AdvisorChat';
import { getLatestNews } from './services/geminiService';

const Navbar = ({ isGlobalLoading }: { isGlobalLoading: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-[#00ff41]/20">
      {/* Global Loading Bar */}
      <div className={`absolute top-0 left-0 h-[2px] bg-[#00ff41] transition-all duration-1000 ease-out shadow-[0_0_10px_#00ff41] ${isGlobalLoading ? 'w-full opacity-100 animate-pulse' : 'w-0 opacity-0'}`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-6">
            <Logo size="sm" />
            {isGlobalLoading && (
              <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-[#00ff41]/10 border border-[#00ff41]/30 rounded-full animate-pulse">
                <Loader2 className="h-3 w-3 text-[#00ff41] animate-spin" />
                <span className="text-[10px] font-black text-[#00ff41] mono uppercase tracking-widest">Accessing Network...</span>
              </div>
            )}
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Features', 'Scanner', 'Threat Map', 'AI Advisor'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-[#008f11] hover:text-[#00ff41] px-3 py-2 text-xs font-bold uppercase tracking-widest transition-all">
                  {item}
                </a>
              ))}
              <Button variant="outline" className="ml-4 h-9">Login</Button>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#00ff41] hover:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black border-b border-[#00ff41]/20 py-4 px-6 space-y-4 animate-in slide-in-from-top duration-300">
          {['Features', 'Scanner', 'Threat Map', 'AI Advisor'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="block text-[#008f11] hover:text-[#00ff41] py-2 uppercase font-bold text-xs">
              {item}
            </a>
          ))}
          <Button variant="primary" className="w-full">Get Started</Button>
        </div>
      )}
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay = 0, onLoadingChange }: any) => {
  const [news, setNews] = useState<{ text: string, sources: any[] } | null>(null);
  const [loading, setLoading] = useState(false);

  const isRadar = title.toLowerCase().includes('radar') || title.toLowerCase().includes('intercept');
  const isEye = title.toLowerCase().includes('eye') || title.toLowerCase().includes('observability');

  const fetchIntel = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setLoading(true);
    if (onLoadingChange) onLoadingChange(true);
    try {
      const data = await getLatestNews(title);
      setNews(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      if (onLoadingChange) onLoadingChange(false);
    }
  };

  const handleLearnMore = () => {
    const scannerSection = document.getElementById('scanner');
    if (scannerSection) {
      scannerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <div 
      className="p-8 bg-[#050505] border border-[#00ff41]/10 rounded-3xl hover:border-[#00ff41]/50 transition-all duration-500 group animate-in fade-in slide-in-from-bottom-8 relative overflow-hidden flex flex-col h-full" 
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00ff41]/40 to-transparent -translate-y-full group-hover:animate-[scan_3s_linear_infinite] pointer-events-none opacity-0 group-hover:opacity-100" />
      
      <div className="bg-black w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-[#00ff41]/20 group-hover:bg-[#00ff41] group-hover:border-[#00ff41] transition-all duration-500 shadow-lg group-hover:shadow-[0_0_20px_rgba(0,255,65,0.4)]">
        <Icon 
          className={`h-7 w-7 text-[#00ff41] group-hover:text-black transition-all duration-500 
            ${isRadar ? 'group-hover:animate-spin' : 'group-hover:scale-110 group-hover:rotate-6'}
            ${isEye ? 'group-hover:animate-pulse' : ''}
          `} 
        />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00ff41] transition-colors flex items-center gap-2 uppercase tracking-tighter">
        {title}
        <ChevronRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#00ff41]" />
      </h3>
      <p className="text-[#008f11] leading-relaxed text-sm group-hover:text-[#00ff41] transition-colors mb-4">{description}</p>
      
      <Button 
        variant="ghost" 
        className="self-start text-[10px] h-8 px-0 mb-6 hover:bg-transparent text-[#00ff41] border-none group/learn"
        onClick={handleLearnMore}
      >
        LEARN MORE <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover/learn:translate-x-1" />
      </Button>

      <div className="mt-auto space-y-4">
        {news && (
          <div className="p-4 bg-black border border-[#00ff41]/20 rounded-xl animate-in fade-in zoom-in duration-300">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="h-3 w-3 text-[#00ff41] animate-pulse" />
              <span className="text-[10px] font-black text-[#00ff41] tracking-[0.2em] uppercase">LIVE INTEL FEED</span>
            </div>
            <p className="text-[#008f11] text-[11px] mono leading-tight mb-3 uppercase italic">
              {news.text}
            </p>
            {news.sources.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#00ff41]/10">
                {news.sources.map((src, idx) => (
                  <a 
                    key={idx} 
                    href={src.web?.uri} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1 text-[9px] text-[#00ff41] hover:text-white underline uppercase mono tracking-tighter"
                  >
                    <ExternalLink className="h-2 w-2" />
                    Source {idx + 1}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
        
        <Button 
          variant="secondary" 
          className="w-full text-[10px] h-10 group/btn" 
          onClick={fetchIntel}
          disabled={loading}
        >
          {loading ? 'GATHERING INTEL...' : (news ? 'REFRESH INTEL' : 'GATHER LIVE INTEL')}
          {!loading && <Radar className="h-3 w-3 ml-1 group-hover/btn:animate-spin" />}
        </Button>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeRequests, setActiveRequests] = useState(0);

  const handleLoadingChange = useCallback((loading: boolean) => {
    setActiveRequests(prev => loading ? prev + 1 : Math.max(0, prev - 1));
  }, []);

  const isGlobalLoading = activeRequests > 0;

  return (
    <div className="min-h-screen bg-black cyber-grid overflow-hidden text-[#00ff41]">
      <Navbar isGlobalLoading={isGlobalLoading} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ff41]/10 border border-[#00ff41]/20 text-[#00ff41] text-[10px] font-bold uppercase tracking-[0.3em] shadow-[0_0_15px_rgba(0,255,65,0.1)]">
              <Zap className="h-3 w-3 fill-[#00ff41] animate-pulse" />
              Operational Authorization Confirmed
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase">
              DEFIANT <br />
              <span className="text-[#00ff41] glow-text">DEFENSE</span>
            </h1>
            <p className="text-lg text-[#008f11] max-w-xl leading-relaxed mono">
              AUTHENTICATION SECURED. SYSTEM STATUS: NOMINAL. <br />
              Advanced security protocols active across all nodes. Providing world-class cyber sovereignty.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Button glow className="sm:w-64 h-16 text-sm">
                DEPLOY COUNTERMEASURES
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="sm:w-56 h-16 text-sm">SYSTEM VIEW</Button>
            </div>
            <div className="flex items-center gap-12 pt-10 border-t border-[#00ff41]/10">
              <div className="flex flex-col">
                <span className="text-4xl font-black text-white glow-text">99.9%</span>
                <span className="text-[10px] text-[#008f11] uppercase font-bold tracking-[0.2em]">Intercept Rate</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-white glow-text">25.4K</span>
                <span className="text-[10px] text-[#008f11] uppercase font-bold tracking-[0.2em]">Nodes Active</span>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in zoom-in duration-1000 delay-200 group cursor-crosshair">
            <div className="absolute -inset-2 bg-[#00ff41]/20 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            <div className="relative bg-black border-2 border-[#00ff41]/30 rounded-[2.5rem] overflow-hidden p-2 shadow-2xl transition-all duration-700 group-hover:scale-[1.02] group-hover:border-[#00ff41] shadow-[#00ff41]/5">
              <ThreatMap />
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Bar */}
      <div className="py-8 bg-black border-y border-[#00ff41]/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center gap-10 opacity-30 hover:opacity-100 transition-all duration-700">
          {['ENCRYPTED', 'AUTONOMOUS', 'OFFENSIVE', 'RESILIENT', 'SOVEREIGN'].map(p => (
            <span key={p} className="text-2xl font-black tracking-[0.4em] text-[#00ff41] mono uppercase">{p}</span>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
            <h2 className="text-[#00ff41] font-bold uppercase tracking-[0.4em] text-xs mono">Operational Capabilities</h2>
            <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter">Domain Dominance</h2>
            <p className="text-[#008f11] mono uppercase text-sm">Full-spectrum security for high-value enterprise assets.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard onLoadingChange={handleLoadingChange} icon={Lock} title="ENCRYPTION ENGINE" description="Military-grade AES-256-GCM data hardening across all stateful storage." delay={100} />
            <FeatureCard onLoadingChange={handleLoadingChange} icon={Globe} title="PERIMETER SHIELD" description="Global Anycast network providing sub-millisecond threat mitigation." delay={200} />
            <FeatureCard onLoadingChange={handleLoadingChange} icon={Database} title="VAULT CUSTODY" description="Automated zero-trust architecture for mission-critical databases." delay={300} />
            <FeatureCard onLoadingChange={handleLoadingChange} icon={Radar} title="TRACE DETECTION" description="Deep packet inspection at wire-speed with AI heuristics." delay={400} />
            <FeatureCard onLoadingChange={handleLoadingChange} icon={Terminal} title="KERNEL HARDENING" description="Runtime protection and drift detection at the OS level." delay={500} />
            <FeatureCard onLoadingChange={handleLoadingChange} icon={Eye} title="OMNI VISION" description="Unified observability dashboard for global infrastructure." delay={600} />
          </div>
        </div>
      </section>

      {/* Security Scanner Section */}
      <section id="scanner" className="py-24 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/3 space-y-8">
              <h2 className="text-[#00ff41] font-bold uppercase tracking-[0.4em] text-xs mono">Live Analysis</h2>
              <h2 className="text-5xl font-black text-white uppercase tracking-tighter">HEURISTIC SCANNER</h2>
              <p className="text-[#008f11] leading-relaxed mono text-sm uppercase">
                INITIATE SCAN PROTOCOL TO IDENTIFY ANOMALIES. SYSTEMS WILL PERFORM DEEP PROBING OF THE SPECIFIED TARGET.
              </p>
              <ul className="space-y-6">
                {[
                  "SQL INJECTION PROBING",
                  "XSS VECTOR ANALYSIS",
                  "CVE REPOSITORY SYNC",
                  "LOGIC FLAW DETECTION"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-[#00ff41] group cursor-default font-bold text-xs uppercase tracking-widest">
                    <div className="w-2 h-2 bg-[#00ff41] group-hover:scale-150 transition-transform shadow-[0_0_8px_#00ff41]" />
                    <span className="group-hover:translate-x-2 transition-transform">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-2/3 w-full">
              <SecurityScanner onLoadingChange={handleLoadingChange} />
            </div>
          </div>
        </div>
      </section>

      {/* AI Advisor Section */}
      <section id="ai-advisor" className="py-24 px-4 relative overflow-hidden bg-black">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00ff41] to-transparent opacity-20"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <AdvisorChat />
          </div>
          <div className="order-1 lg:order-2 space-y-10">
            <h2 className="text-[#00ff41] font-bold uppercase tracking-[0.4em] text-xs mono">Command Center</h2>
            <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">AI SOVEREIGN ADVISOR</h2>
            <p className="text-[#008f11] text-lg leading-relaxed mono uppercase">
              INSTANT THREAT INTELLIGENCE AND ARCHITECTURAL GUIDANCE. THE CORE BRAIN IS UPDATED EVERY 5 SECONDS WITH GLOBAL SECURITY DATA.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-8 bg-[#050505] border border-[#00ff41]/20 rounded-3xl hover:border-[#00ff41] transition-all duration-300 group">
                <div className="text-4xl font-black text-white mb-2 group-hover:text-[#00ff41] transition-colors">1.2s</div>
                <div className="text-[10px] text-[#008f11] font-bold uppercase tracking-[0.2em]">Response Latency</div>
              </div>
              <div className="p-8 bg-[#050505] border border-[#00ff41]/20 rounded-3xl hover:border-[#00ff41] transition-all duration-300 group">
                <div className="text-4xl font-black text-white mb-2 group-hover:text-[#00ff41] transition-colors">100%</div>
                <div className="text-[10px] text-[#008f11] font-bold uppercase tracking-[0.2em]">SOC AVAILABILITY</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4 bg-black">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-[3rem] p-12 md:p-24 text-center space-y-10 group border-2 border-[#00ff41]/30">
          <div className="absolute inset-0 bg-[#00ff41]/5"></div>
          
          <div className="relative z-10 space-y-8">
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">SECURE THE PERIMETER</h2>
            <p className="text-[#00ff41]/60 text-lg max-w-2xl mx-auto uppercase mono">
              JOIN THE ELITE DEFENSE FORCE. AUTHENTICATE YOUR INFRASTRUCTURE TODAY.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <button className="px-12 py-6 bg-[#00ff41] text-black font-black rounded-2xl hover:bg-white transition-all text-xl shadow-[0_0_30px_rgba(0,255,65,0.3)] hover:scale-105 active:scale-95 duration-300 uppercase italic">Initiate Defense</button>
              <button className="px-12 py-6 bg-black text-[#00ff41] font-black rounded-2xl hover:bg-[#111] transition-all text-xl border-2 border-[#00ff41] hover:scale-105 active:scale-95 duration-300 uppercase italic">Contact Command</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 border-t border-[#00ff41]/20 px-4 bg-black">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2 space-y-8">
             <Logo size="md" />
            <p className="text-[#008f11] max-w-sm leading-relaxed mono text-xs uppercase">
              DEFENDING GLOBAL INFRASTRUCTURE THROUGH SUPERIOR INTELLIGENCE AND UNCOMPROMISING OFFENSIVE SECURITY RESEARCH.
            </p>
            
            {/* Leadership Section with Portraits */}
            <div className="flex flex-col gap-10 pt-6">
              {/* Founder: Mandip Singh */}
              <div className="flex items-center gap-5 group">
                <div className="relative w-20 h-20 flex-shrink-0">
                  <div className="absolute inset-0 border-2 border-[#00ff41] rounded-full group-hover:animate-spin duration-[3000ms] opacity-50"></div>
                  <div className="absolute inset-[-4px] border border-white/20 rounded-full"></div>
                  <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-[#00ff41]/30">
                     <img 
                        src="https://raw.githubusercontent.com/StackBlitz-User-Uploads/indian-cyber-defense-founder/main/mandip.png" 
                        alt="Mandip Singh" 
                        className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 w-full h-1 bg-[#00ff41]/60 shadow-[0_0_10px_#00ff41] animate-[scan_2s_linear_infinite] opacity-0 group-hover:opacity-100"></div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-[#00ff41] p-1 rounded-full shadow-[0_0_10px_#00ff41]">
                    <UserCheck className="h-3 w-3 text-black" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[#00ff41] font-black mono text-[10px] uppercase tracking-[0.3em] mb-1">Founder / Lead Op</span>
                  <span className="text-white font-black text-xl tracking-tighter uppercase italic group-hover:glow-text transition-all">MANDIP SINGH</span>
                  <span className="text-[#008f11] text-[9px] mono uppercase tracking-widest mt-1">Sovereign Strategic Command</span>
                </div>
              </div>

              {/* Co-Founder: Shibani Kour */}
              <div className="flex items-center gap-5 group">
                <div className="relative w-20 h-20 flex-shrink-0">
                  <div className="absolute inset-0 border-2 border-white/40 rounded-full group-hover:animate-spin duration-[4000ms] opacity-30"></div>
                  <div className="absolute inset-[-4px] border border-[#00ff41]/20 rounded-full"></div>
                  <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-[#00ff41]/30">
                     <img 
                        src="https://raw.githubusercontent.com/StackBlitz-User-Uploads/shibani-kour-co-founder/main/shibani.png" 
                        alt="Shibani Kour" 
                        className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop";
                        }}
                      />
                      <div className="absolute inset-0 w-full h-1 bg-[#00ff41]/60 shadow-[0_0_10px_#00ff41] animate-[scan_2.5s_linear_infinite] opacity-0 group-hover:opacity-100"></div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.4)]">
                    <Fingerprint className="h-3 w-3 text-black" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-white/60 font-black mono text-[10px] uppercase tracking-[0.3em] mb-1">Co-Founder / Intel Chief</span>
                  <span className="text-white font-black text-xl tracking-tighter uppercase italic group-hover:text-[#00ff41] transition-all">SHIBANI KOUR</span>
                  <span className="text-[#008f11] text-[9px] mono uppercase tracking-widest mt-1">Operational Oversight</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 uppercase tracking-widest text-sm">RESOURCES</h4>
            <ul className="space-y-4 text-[#008f11] text-xs font-bold mono uppercase">
              <li><a href="#" className="hover:text-[#00ff41] transition-colors">THREAT LABS</a></li>
              <li><a href="#" className="hover:text-[#00ff41] transition-colors">CVE REPOSITORY</a></li>
              <li><a href="#" className="hover:text-[#00ff41] transition-colors">SECURITY API</a></li>
              <li><a href="#" className="hover:text-[#00ff41] transition-colors">WHITEPAPERS</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black mb-8 uppercase tracking-widest text-sm">COMMAND</h4>
            <ul className="space-y-4 text-[#008f11] text-xs font-bold mono uppercase">
              <li><a href="#" className="hover:text-[#00ff41] transition-colors">MISSION</a></li>
              <li><a href="#" className="hover:text-[#00ff41] transition-colors">SOVEREIGNTY</a></li>
              <li><a href="#" className="hover:text-[#00ff41] transition-colors">CAREERS</a></li>
              <li><a href="#" className="hover:text-[#00ff41] transition-colors">ENCRYPTED MAIL</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[#008f11] text-[10px] mono uppercase tracking-[0.3em] border-t border-[#00ff41]/10 pt-12">
          <div>© 2024 INDIAN CYBER DEFENSE. ALL DATA ENCRYPTED.</div>
          <div className="flex gap-12">
            <a href="#" className="hover:text-[#00ff41] transition-colors">PRIVACY PROTOCOL</a>
            <a href="#" className="hover:text-[#00ff41] transition-colors">OPS TERMS</a>
            <a href="#" className="hover:text-[#00ff41] transition-colors">LEGAL NODE</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
