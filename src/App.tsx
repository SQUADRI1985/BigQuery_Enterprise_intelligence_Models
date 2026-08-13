import { useState } from 'react'
import {
  Database, Network, Boxes, Route, BookOpen, Building2, Crown,
  Layers, Grid3x3, TrendingUp, Award, Sparkles, ArrowUpRight, Settings,
  Check, Minus, X as XIcon, Shield, Activity, ArrowRight
} from 'lucide-react'

type Level = {
  n: string; num: number; name: string; question: string; deliverable: string
  description: string; signal: string; signalShort: string
  gradient: string; text: string; Icon: any; score: number; barColor: string
}

const levels: Level[] = [
  { n: 'L1', num: 1, name: 'Schema Diagram', question: 'What exists?', deliverable: 'Structural Documentation',
    description: 'The foundation. A schema diagram inventories datasets, tables, and columns so teams can answer the most basic question: what data exists in the platform?',
    signal: 'Structural Visibility', signalShort: 'Structural',
    gradient: 'from-cyan-400 to-teal-500', text: 'text-cyan-600', Icon: Database, score: 16, barColor: '#1e293b' },
  { n: 'L2', num: 2, name: 'ERD', question: 'How do tables connect?', deliverable: 'Relationship Mapping',
    description: 'Entity Relationship Diagrams reveal how tables connect through primary and foreign keys, exposing the physical relationships in the data.',
    signal: 'Relationship Visibility', signalShort: 'Relationship',
    gradient: 'from-teal-400 to-emerald-500', text: 'text-teal-600', Icon: Network, score: 30, barColor: '#1e3a8a' },
  { n: 'L3', num: 3, name: 'Data Model', question: 'How is analytics designed?', deliverable: 'Fact / Dimension Modeling',
    description: 'Analytical modeling using fact and dimension tables to enable performant, business-friendly analytics and reporting.',
    signal: 'Analytical Visibility', signalShort: 'Analytical',
    gradient: 'from-emerald-400 to-lime-500', text: 'text-emerald-600', Icon: Boxes, score: 44, barColor: '#0ea5e9' },
  { n: 'L4', num: 4, name: 'Data Lineage Diagram', question: 'Where did it come from?', deliverable: 'Traceability',
    description: 'Traceability of every column and object from source to consumption. Answers the audit question of origin and transformation.',
    signal: 'Traceability Visibility', signalShort: 'Traceability',
    gradient: 'from-orange-400 to-amber-500', text: 'text-orange-600', Icon: Route, score: 58, barColor: '#22c55e' },
  { n: 'L5', num: 5, name: 'Semantic Model', question: 'What does the business mean?', deliverable: 'Business Definitions',
    description: 'Business definitions layered over the physical model — metrics, KPIs, and terminology that speak the language of the business.',
    signal: 'Business Visibility', signalShort: 'Business',
    gradient: 'from-amber-400 to-orange-500', text: 'text-amber-600', Icon: BookOpen, score: 72, barColor: '#eab308' },
  { n: 'L6', num: 6, name: 'Data Architecture Diagram', question: 'How does the platform work?', deliverable: 'System Architecture',
    description: 'The full platform picture — ingestion, storage, compute, orchestration, governance, and BI — showing how the ecosystem operates.',
    signal: 'Platform Visibility', signalShort: 'Platform',
    gradient: 'from-orange-500 to-pink-500', text: 'text-pink-600', Icon: Building2, score: 86, barColor: '#f97316' },
  { n: 'L7', num: 7, name: 'Enterprise BigQuery Data Model & Lineage Architecture', question: 'How does everything work?', deliverable: 'Enterprise Blueprint',
    description: 'The gold standard. A single, unified blueprint that ties structure, relationships, lineage, semantics, governance, and BI mapping into one source of truth.',
    signal: 'Enterprise Intelligence Visibility', signalShort: 'Enterprise Int...',
    gradient: 'from-pink-500 to-fuchsia-600', text: 'text-fuchsia-600', Icon: Crown, score: 100, barColor: '#b91c1c' },
]

const capabilities = [
  'Tables', 'Columns / Variables', 'Data Types', 'Relationships', 'PK / FK Mapping',
  'Join Logic', 'SQL Logic', 'Transformations', 'Data Flow', 'Business Definitions',
  'Governance', 'Lineage', 'Usage Analytics', 'End-to-End Traceability'
]
const artifactCols = ['Schema', 'ERD', 'Data Model', 'Lineage', 'Semantic Model', 'Architecture Diagram', 'Enterprise Blueprint']
const matrix: string[][] = [
  ['Y','Y','Y','Y','Y','Y','Y'],
  ['Y','Y','Y','P','Y','P','Y'],
  ['Y','Y','Y','N','N','N','Y'],
  ['P','Y','Y','Y','Y','Y','Y'],
  ['N','Y','Y','Y','N','P','Y'],
  ['N','P','Y','Y','Y','Y','Y'],
  ['N','N','P','Y','Y','Y','Y'],
  ['N','N','P','Y','Y','Y','Y'],
  ['N','N','P','Y','P','Y','Y'],
  ['N','N','P','N','Y','Y','Y'],
  ['N','N','N','P','P','Y','Y'],
  ['N','N','N','Y','P','Y','Y'],
  ['N','N','N','N','P','P','Y'],
  ['N','N','N','P','P','Y','Y'],
]
const goldItemsLeft = ['Datasets','Columns','Relationships','SQL Logic','Views','Column-Level Lineage','Semantic Definitions','Usage Metadata','End-to-End Traceability']
const goldItemsRight = ['Tables','Data Types','PK/FK Mappings','Transformations','Dependencies','Object-Level Lineage','Governance Metadata','BI / Looker Mapping']

const insights = [
  { title: 'Schema → ERD', body: 'You gain relationship visibility and PK/FK mapping.', gradient: 'from-cyan-400 to-teal-500' },
  { title: 'Data Model → Lineage', body: 'Traceability arrives — you can follow data end-to-end.', gradient: 'from-emerald-400 to-amber-500' },
  { title: 'Semantic → Enterprise', body: 'Governance, usage, and business meaning unify into one blueprint.', gradient: 'from-pink-500 to-fuchsia-600' },
]

function CapCell({ v }: { v: string }) {
  if (v === 'Y') return <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-600"><Check size={18} strokeWidth={3} /></span>
  if (v === 'P') return <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-600"><Minus size={18} strokeWidth={3} /></span>
  return <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-rose-100 text-rose-500"><XIcon size={16} strokeWidth={3} /></span>
}

const tabs = [
  { id: 'hierarchy', label: 'Hierarchy', Icon: Layers },
  { id: 'matrix', label: 'Capabilities', Icon: Grid3x3 },
  { id: 'evolution', label: 'Evolution Path', Icon: TrendingUp },
  { id: 'gold', label: 'Gold Standard', Icon: Award },
] as const

function App() {
  const [tab, setTab] = useState<typeof tabs[number]['id']>('hierarchy')
  const [expanded, setExpanded] = useState<string | null>('L1')
  const [focus, setFocus] = useState<string>('L1')
  const focusLevel = levels.find(l => l.n === focus)!

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Top bar */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-500 to-orange-400 flex items-center justify-center shadow-lg">
              <Sparkles size={16} />
            </div>
            <span className="font-bold text-lg">DataStrata</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-1.5 bg-white text-slate-900 rounded-lg text-sm font-semibold hover:bg-slate-100">Publish</button>
            <button className="w-9 h-9 rounded-lg hover:bg-slate-800 flex items-center justify-center"><ArrowUpRight size={16} /></button>
            <button className="w-9 h-9 rounded-lg hover:bg-slate-800 flex items-center justify-center"><Settings size={16} /></button>
          </div>
        </div>
      </div>

      {/* Brand header */}
      <div className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-fuchsia-500 via-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-lg">
              <Sparkles size={22} />
            </div>
            <div>
              <div className="text-2xl font-black bg-gradient-to-r from-fuchsia-600 to-indigo-600 bg-clip-text text-transparent leading-none">DataStrata</div>
              <div className="text-[10px] tracking-[0.2em] text-slate-500 font-semibold mt-1">BIGQUERY KNOWLEDGE HIERARCHY</div>
            </div>
          </div>
          <nav className="flex items-center gap-1">
            {tabs.map(t => {
              const active = tab === t.id
              return (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all ${
                    active ? 'bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}>
                  <t.Icon size={16} />{t.label}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* ================= HIERARCHY ================= */}
        {tab === 'hierarchy' && (
          <>
            {/* HERO */}
            <div className="bg-gradient-to-br from-white via-indigo-50 to-purple-100 rounded-3xl p-8 md:p-12 shadow-sm mb-8 border border-white">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-purple-200 text-purple-700 text-xs font-bold mb-6">
                <Sparkles size={12} /> BigQuery Data Knowledge Hierarchy
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-[1.05] text-slate-900">
                From <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Database Structure</span><br />
                to <span className="bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">Enterprise Intelligence Architecture</span>
              </h1>
              <p className="mt-5 text-slate-600 max-w-3xl">Explore the seven levels of data knowledge maturity — from a simple schema diagram all the way to an enterprise blueprint that serves as the single source of truth for your entire data ecosystem.</p>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { n: '7', l: 'Levels' },
                  { n: '7', l: 'Artifact Types' },
                  { n: '14', l: 'Capabilities' },
                  { n: '17', l: 'Blueprint Items' },
                ].map(k => (
                  <div key={k.l} className="bg-white/90 backdrop-blur rounded-2xl p-5 shadow-sm border border-white">
                    <div className="text-4xl font-black text-slate-800">{k.n}</div>
                    <div className="text-[11px] tracking-widest text-slate-500 font-semibold mt-1 uppercase">{k.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-end justify-between mb-4">
              <div>
                <h2 className="text-2xl font-black text-slate-900">The 7 Levels</h2>
                <p className="text-slate-500 text-sm">Tap a level to see its purpose and maturity signal.</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
                <span>L1</span>
                <div className="w-32 h-1.5 rounded-full" style={{ background: 'linear-gradient(90deg,#22d3ee,#10b981,#f59e0b,#f97316,#ec4899,#a855f7)' }}></div>
                <span>L7</span>
              </div>
            </div>

            <div className="space-y-3">
              {levels.map(l => {
                const isOpen = expanded === l.n
                return (
                  <div key={l.n} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition flex">
                    <div className={`w-1.5 bg-gradient-to-b ${l.gradient}`}></div>
                    <div className="flex-1">
                      <button onClick={() => setExpanded(isOpen ? null : l.n)} className="w-full flex items-center gap-5 p-5 text-left">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${l.gradient} flex items-center justify-center text-white shadow-md`}>
                          <l.Icon size={26} />
                        </div>
                        <div className="w-16">
                          <div className="text-[10px] tracking-widest text-slate-400 font-bold">LEVEL</div>
                          <div className="text-2xl font-black text-slate-800">{l.n}</div>
                        </div>
                        <div className="flex-1">
                          <div className="text-lg font-bold text-slate-900">{l.name}</div>
                          <div className="text-sm text-slate-500 italic">"{l.question}"</div>
                        </div>
                        <div className="text-right hidden md:block">
                          <div className="text-[10px] tracking-widest text-slate-400 font-bold">DELIVERABLE</div>
                          <div className="text-sm font-bold text-slate-800">{l.deliverable}</div>
                        </div>
                        <div className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}>▾</div>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 grid md:grid-cols-2 gap-4">
                          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                            <div className="text-[10px] tracking-widest text-slate-400 font-bold mb-1">DESCRIPTION</div>
                            <div className="text-slate-700 text-sm leading-relaxed">{l.description}</div>
                          </div>
                          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
                            <div>
                              <div className="text-[10px] tracking-widest text-slate-400 font-bold">MATURITY SIGNAL</div>
                              <div className={`text-sm font-bold ${l.text}`}>{l.signal}</div>
                            </div>
                            <div>
                              <div className="text-[10px] tracking-widest text-slate-400 font-bold">CORE QUESTION</div>
                              <div className="text-sm font-semibold text-slate-800">{l.question}</div>
                            </div>
                            <div>
                              <div className="text-[10px] tracking-widest text-slate-400 font-bold">PRIMARY DELIVERABLE</div>
                              <div className="text-sm font-semibold text-slate-800">{l.deliverable}</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {/* ================= CAPABILITY MATRIX ================= */}
        {tab === 'matrix' && (
          <div>
            <div className="inline-flex items-center px-3 py-1 bg-white border border-fuchsia-200 rounded-full text-fuchsia-600 text-xs font-bold mb-4">Comparison Matrix</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-3">
              Capability <span className="bg-gradient-to-r from-cyan-500 via-purple-500 to-fuchsia-600 bg-clip-text text-transparent">Matrix</span>
            </h2>
            <p className="text-slate-500 text-base mb-6 max-w-3xl">
              Compare what each artifact type natively covers versus what higher-level artifacts unlock.
              Green means native capability, amber means partial, and rose means not typically included.
            </p>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6 flex flex-wrap gap-6">
              <div className="flex items-center gap-2"><CapCell v="Y" /><span className="text-sm text-slate-700"><span className="font-bold">Native</span> capability</span></div>
              <div className="flex items-center gap-2"><CapCell v="P" /><span className="text-sm text-slate-700"><span className="font-bold">Partial</span> capability</span></div>
              <div className="flex items-center gap-2"><CapCell v="N" /><span className="text-sm text-slate-700"><span className="font-bold">Not typically</span> included</span></div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                    <th className="text-left px-4 py-4 font-semibold">Capability</th>
                    {artifactCols.map(c => (
                      <th key={c} className="px-3 py-4 text-center text-xs font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {capabilities.map((cap, i) => (
                    <tr key={cap} className={`border-t border-slate-100 ${i % 2 === 0 ? 'bg-slate-50/50' : 'bg-white'}`}>
                      <td className="px-4 py-3 font-medium text-slate-700">{cap}</td>
                      {matrix[i].map((v, j) => (
                        <td key={j} className="px-3 py-3 text-center"><CapCell v={v} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Insight cards */}
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              {insights.map(ins => (
                <div key={ins.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className={`h-1.5 bg-gradient-to-r ${ins.gradient}`}></div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                      <ArrowRight size={16} className="text-slate-400" />{ins.title}
                    </div>
                    <div className="text-sm text-slate-600">{ins.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= EVOLUTION PATH ================= */}
        {tab === 'evolution' && (
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-1">The Journey to Enterprise Intelligence</h2>
            <p className="text-slate-500 mb-6">Track how far you've come and how much further there is to go.</p>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
              <div className="flex justify-between items-center mb-2">
                <div className="font-bold text-slate-800">Maturity Progress</div>
                <div className="text-sm text-slate-500"><span className="font-semibold text-slate-700">L{focusLevel.num} of L7</span> — <span className={`font-bold ${focusLevel.text}`}>{focusLevel.signal}</span></div>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${(focusLevel.num / 7) * 100}%`, background: 'linear-gradient(90deg,#fbbf24,#a855f7)' }}></div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 relative">
                <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-amber-300 to-purple-400"></div>
                <div className="space-y-3">
                  {levels.map(l => {
                    const isFocus = focus === l.n
                    return (
                      <button key={l.n} onClick={() => setFocus(l.n)}
                        className={`w-full flex items-center gap-4 p-4 bg-white rounded-2xl border-2 transition-all text-left ${
                          isFocus ? 'border-purple-500 shadow-lg' : 'border-slate-100 hover:border-slate-200'
                        }`}>
                        <div className="relative">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${l.gradient} flex items-center justify-center text-white shadow-md`}>
                            <l.Icon size={24} />
                          </div>
                          <div className="absolute -bottom-1 -right-1 bg-white rounded-full px-1.5 py-0.5 text-[10px] font-black text-slate-700 border border-slate-200 shadow-sm">{l.n}</div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <div className="font-bold text-slate-900">{l.name}</div>
                            {isFocus && <span className="text-[10px] font-bold px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full tracking-wider">FOCUS</span>}
                          </div>
                          <div className={`text-sm font-semibold ${l.text}`}>{l.signal}</div>
                          <div className="text-xs text-slate-400 italic">"{l.question}"</div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <div className={`rounded-2xl p-6 text-white shadow-lg bg-gradient-to-br ${focusLevel.gradient}`}>
                  <div className="text-xs tracking-widest opacity-80 font-bold">LEVEL {focusLevel.num}</div>
                  <div className="text-2xl font-black mt-1">{focusLevel.name}</div>
                  <div className="italic opacity-90 mt-2">"{focusLevel.question}"</div>
                  <div className="mt-4 text-sm opacity-95 leading-relaxed">{focusLevel.description}</div>
                  <div className="mt-4 inline-block bg-white/25 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-bold">
                    Deliverable: {focusLevel.deliverable}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <div className="text-[10px] tracking-widest text-slate-400 font-bold mb-3">MATURITY SCORE</div>
                  <div className="space-y-2">
                    {levels.map(l => (
                      <div key={l.n} className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${l.gradient} flex items-center justify-center text-white text-[11px] font-black shadow`}>{l.num}</div>
                        <div className={`text-sm font-semibold ${focus === l.n ? l.text : 'text-slate-700'}`}>{l.signal}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= GOLD STANDARD ================= */}
        {tab === 'gold' && (
          <div>
            <div className="rounded-3xl p-8 md:p-10 text-white shadow-2xl mb-8" style={{ background: 'linear-gradient(135deg,#7c3aed 0%,#a855f7 50%,#c026d3 100%)' }}>
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center shadow-lg shrink-0">
                  <Crown size={30} />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-bold mb-3">
                    <Sparkles size={12} /> Target State • L7
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black leading-tight">Enterprise BigQuery Data Model & Lineage Architecture</h2>
                  <p className="mt-3 text-white/90 max-w-3xl">The pinnacle of data knowledge maturity. A governed, unified blueprint that becomes the single source of truth for your entire ecosystem.</p>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Shield size={20} /></div>
                  <div>
                    <div className="font-bold text-slate-900">Includes</div>
                    <div className="text-xs text-slate-500">All 17 components of the blueprint</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {goldItemsLeft.map(item => (
                    <div key={item} className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><Check size={12} strokeWidth={4} /></span>
                      <span className="text-sm font-medium text-slate-800">{item}</span>
                    </div>
                  ))}
                  {goldItemsRight.map(item => (
                    <div key={item} className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><Check size={12} strokeWidth={4} /></span>
                      <span className="text-sm font-medium text-slate-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center"><Activity size={20} /></div>
                  <div>
                    <div className="font-bold text-slate-900">Maturity Trajectory</div>
                    <div className="text-xs text-slate-500">Visibility gained level by level</div>
                  </div>
                </div>
                <div className="text-center text-sm font-semibold text-slate-700 mb-3">Maturity Score by Level</div>
                <div className="flex items-end justify-between gap-2 h-56 pb-6 border-b border-slate-200 relative">
                  {[100, 80, 60, 40, 20, 0].map(y => (
                    <div key={y} className="absolute left-0 right-0 border-t border-dashed border-slate-100 flex items-center" style={{ bottom: `${y * 0.5 + 24}px` }}>
                      <span className="text-[10px] text-slate-400 -translate-x-6">{y}% —</span>
                    </div>
                  ))}
                  {levels.map(l => (
                    <div key={l.n} className="flex-1 flex flex-col items-center justify-end relative z-10">
                      <div className="text-xs font-bold text-slate-700 mb-1">{l.score}</div>
                      <div className="w-full rounded-t-lg transition-all hover:opacity-80"
                        style={{ height: `${l.score * 2}px`, backgroundColor: l.barColor }}></div>
                      <div className="text-xs font-bold text-slate-600 mt-2">{l.n}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-medium">
                  {levels.map(l => (<div key={l.n} className="flex-1 text-center px-1">{l.signalShort}</div>))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 text-white text-center py-6 shadow-lg">
              <div className="text-xs uppercase tracking-widest opacity-80">Result</div>
              <div className="text-2xl md:text-3xl font-black mt-2">Single Source of Truth for the Entire Data Ecosystem</div>
            </div>
          </div>
        )}
      </main>

      <footer className="text-center py-8 text-slate-400 text-sm">
        DataStrata • From Database Structure → Enterprise Intelligence Architecture
      </footer>
    </div>
  )
}

export default App