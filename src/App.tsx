/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, BookOpen, Brain, Eye, EyeOff, Filter, ChevronRight, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WordEntry {
  english: string;
  uzbek: string;
  category: string;
}

const WORD_LIST: WordEntry[] = [
  // General & Spiritual
  { english: "reflection", uzbek: "tafakkur, mulohaza", category: "Spiritual" },
  { english: "adab", uzbek: "odob", category: "Spiritual" },
  { english: "gratitude", uzbek: "minnatdorlik", category: "Spiritual" },
  { english: "spiritual", uzbek: "ruhiy, ma’naviy", category: "Spiritual" },
  { english: "maturity", uzbek: "yetuklik", category: "Spiritual" },
  { english: "clarity", uzbek: "aniqlik", category: "General" },
  { english: "victory", uzbek: "g‘alaba", category: "General" },
  { english: "excellence", uzbek: "yaxshilik, oliy daraja", category: "Spiritual" },
  { english: "noble", uzbek: "olijanob", category: "Spiritual" },
  { english: "worship", uzbek: "ibodat qilmoq", category: "Spiritual" },
  { english: "decreed", uzbek: "buyurdi, belgiladi", category: "Spiritual" },
  { english: "scripture", uzbek: "muqaddas kitob", category: "Spiritual" },
  { english: "mercy", uzbek: "rahm-shafqat", category: "Spiritual" },
  { english: "barakah", uzbek: "baraka", category: "Spiritual" },
  { english: "faith", uzbek: "e’tiqod", category: "Spiritual" },
  { english: "believer", uzbek: "mo‘min", category: "Spiritual" },
  { english: "divine", uzbek: "ilohiy", category: "Spiritual" },

  // Communication
  { english: "speaking", uzbek: "gapirish", category: "Communication" },
  { english: "arguing", uzbek: "tortishish", category: "Communication" },
  { english: "conversation", uzbek: "suhbat", category: "Communication" },
  { english: "discussion", uzbek: "muhokama", category: "Communication" },
  { english: "reasoning", uzbek: "mantiqiy fikrlash", category: "Communication" },
  { english: "voice", uzbek: "ovoz", category: "Communication" },
  { english: "command", uzbek: "buyruq", category: "Communication" },
  { english: "gesture", uzbek: "ishora", category: "Communication" },
  { english: "wording", uzbek: "ibora tanlovi", category: "Communication" },
  { english: "articulate", uzbek: "aniq ifoda etmoq", category: "Communication" },
  { english: "dialogue", uzbek: "muloqot", category: "Communication" },
  { english: "tone", uzbek: "ohang", category: "Communication" },

  // Behavior & Ethics
  { english: "etiquette", uzbek: "odob qoidasi", category: "Ethics" },
  { english: "obedience", uzbek: "itoat", category: "Ethics" },
  { english: "humility", uzbek: "kamtarlik", category: "Ethics" },
  { english: "arrogance", uzbek: "takabburlik", category: "Ethics" },
  { english: "respect", uzbek: "hurmat", category: "Ethics" },
  { english: "integrity", uzbek: "halollik", category: "Ethics" },
  { english: "virtue", uzbek: "fazilat", category: "Ethics" },
  { english: "discipline", uzbek: "intizom", category: "Ethics" },
  { english: "accountability", uzbek: "javobgarlik", category: "Ethics" },
  { english: "ego", uzbek: "kibir, nafs", category: "Psychology" },
  { english: "contempt", uzbek: "mensimaslik", category: "Ethics" },
  { english: "disrespect", uzbek: "hurmatsizlik", category: "Ethics" },

  // Psychology & Mind
  { english: "psychology", uzbek: "psixologiya", category: "Psychology" },
  { english: "validation", uzbek: "tasdiqlanish", category: "Psychology" },
  { english: "independent", uzbek: "mustaqil", category: "Psychology" },
  { english: "capable", uzbek: "qobiliyatli", category: "Psychology" },
  { english: "interpret", uzbek: "talqin qilmoq", category: "Psychology" },
  { english: "identity", uzbek: "shaxsiyat", category: "Psychology" },
  { english: "composure", uzbek: "xotirjamlik", category: "Psychology" },
  { english: "emotional", uzbek: "hissiy", category: "Psychology" },
  { english: "control", uzbek: "nazorat", category: "Psychology" },
  { english: "suppression", uzbek: "bostirish", category: "Psychology" },
  { english: "management", uzbek: "boshqarish", category: "Psychology" },
  { english: "perspective", uzbek: "nuqtai nazar", category: "Psychology" },
  { english: "defensiveness", uzbek: "o‘zini himoya qilish", category: "Psychology" },
  { english: "self-regulation", uzbek: "o‘zini boshqarish", category: "Psychology" },
  { english: "impulses", uzbek: "ichki turtkilar", category: "Psychology" },

  // Social & Interpersonal
  { english: "publicly", uzbek: "omma oldida", category: "Social" },
  { english: "gathering", uzbek: "yig‘ilish", category: "Social" },
  { english: "interrupted", uzbek: "gapini bo‘ldi", category: "Social" },
  { english: "contradicted", uzbek: "zid chiqdi", category: "Social" },
  { english: "disagreement", uzbek: "kelishmovchilik", category: "Social" },
  { english: "conflict", uzbek: "ziddiyat", category: "Social" },
  { english: "tension", uzbek: "taranglik", category: "Social" },
  { english: "trust", uzbek: "ishonch", category: "Social" },
  { english: "distance", uzbek: "masofa", category: "Social" },
  { english: "relational", uzbek: "munosabatga oid", category: "Social" },
  { english: "dignity", uzbek: "qadr-qimmat", category: "Social" },

  // Academic & Advanced
  { english: "spiritual causality", uzbek: "ruhiy sababiyat", category: "Academic" },
  { english: "ethical consistency", uzbek: "axloqiy izchillik", category: "Academic" },
  { english: "relational ethics", uzbek: "munosabat axloqi", category: "Academic" },
  { english: "character formation", uzbek: "xarakter shakllanishi", category: "Academic" },
  { english: "moral resilience", uzbek: "axloqiy bardoshlilik", category: "Academic" },
  { english: "epistemic humility", uzbek: "bilimdagi kamtarlik", category: "Academic" },
  { english: "framework", uzbek: "tizim, asos", category: "Academic" },
  { english: "structure", uzbek: "tuzilma", category: "Academic" },
  { english: "precise", uzbek: "aniq", category: "Academic" },

  // Emotions & States
  { english: "irritation", uzbek: "jahldorlik, bezovtalik", category: "Emotions" },
  { english: "sigh", uzbek: "xo‘rsinish", category: "Emotions" },
  { english: "regret", uzbek: "afsus", category: "Emotions" },
  { english: "frustration", uzbek: "asabiylik", category: "Emotions" },
  { english: "anxiety", uzbek: "xavotir", category: "Emotions" },
  { english: "anger", uzbek: "g‘azab", category: "Emotions" },
  { english: "pleasure", uzbek: "rozi bo‘lish", category: "Emotions" },
  { english: "impatience", uzbek: "sabrsizlik", category: "Emotions" },

  // Others from list
  { english: "difference", uzbek: "farq", category: "General" },
  { english: "competition", uzbek: "musobaqa", category: "General" },
  { english: "informed", uzbek: "xabardor", category: "General" },
  { english: "firm", uzbek: "qat’iy", category: "General" },
  { english: "line", uzbek: "chegara", category: "General" },
  { english: "delicate", uzbek: "nozik", category: "General" },
  { english: "regarding", uzbek: "haqida", category: "General" },
  { english: "subtle", uzbek: "sezilmas, nozik", category: "General" },
  { english: "raised", uzbek: "ko‘tarilgan", category: "General" },
  { english: "sarcastic", uzbek: "kinoyali", category: "General" },
  { english: "humiliating", uzbek: "kamsituvchi", category: "General" },
  { english: "repel", uzbek: "qaytarmoq, rad etmoq", category: "General" },
  { english: "accidental", uzbek: "tasodifiy", category: "General" },
  { english: "reveals", uzbek: "ochib beradi", category: "General" },
  { english: "honoring", uzbek: "hurmat qilish", category: "General" },
  { english: "merely", uzbek: "shunchaki", category: "General" },
  { english: "rarely", uzbek: "kamdan-kam", category: "General" },
  { english: "facts", uzbek: "faktlar", category: "General" },
  { english: "updated", uzbek: "yangilangan", category: "General" },
  { english: "exposed", uzbek: "duch kelgan", category: "General" },
  { english: "correction", uzbek: "tuzatish", category: "General" },
  { english: "immediate", uzbek: "darhol", category: "General" },
  { english: "forceful", uzbek: "majburiy, keskin", category: "General" },
  { english: "harshly", uzbek: "qo‘pol tarzda", category: "General" },
  { english: "weakens", uzbek: "zaiflashadi", category: "General" },
  { english: "fades", uzbek: "so‘nadi", category: "General" },
  { english: "hardens", uzbek: "qattiqlashadi", category: "General" },
  { english: "coincidence", uzbek: "tasodif", category: "General" },
  { english: "struggles", uzbek: "qiynaladi", category: "General" },
  { english: "sharply", uzbek: "keskin", category: "General" },
  { english: "defend", uzbek: "himoya qilmoq", category: "General" },
  { english: "proven", uzbek: "isbotlangan", category: "General" },
  { english: "loudness", uzbek: "balandlik", category: "General" },
  { english: "demonstrated", uzbek: "namoyon etilgan", category: "General" },
  { english: "sanctuary", uzbek: "osoyishtalik maskani", category: "General" },
  { english: "linger", uzbek: "saqlanib qolmoq", category: "General" },
  { english: "valuable", uzbek: "qadrli", category: "General" },
  { english: "misremembered", uzbek: "noto‘g‘ri esladi", category: "General" },
  { english: "detail", uzbek: "tafsilot", category: "General" },
  { english: "accurate", uzbek: "to‘g‘ri", category: "General" },
  { english: "passed away", uzbek: "vafot etdi", category: "General" },
  { english: "replayed", uzbek: "takror-takror eslandi", category: "General" },
  { english: "cruelty", uzbek: "shafqatsizlik", category: "General" },
  { english: "sinful", uzbek: "gunohli", category: "General" },
  { english: "required", uzbek: "talab qilinadi", category: "General" },
  { english: "strive", uzbek: "harakat qilmoq", category: "General" },
  { english: "associate", uzbek: "sherik qilmoq", category: "General" },
  { english: "refusal", uzbek: "rad etish", category: "General" },
  { english: "preservation", uzbek: "saqlab qolish", category: "General" },
  { english: "harshness", uzbek: "qo‘pollik", category: "General" },
  { english: "ground", uzbek: "pozitsiya", category: "General" },
  { english: "character", uzbek: "fe’l-atvor", category: "General" },
  { english: "hidden", uzbek: "yashirin", category: "General" },
  { english: "cost", uzbek: "narx, zarar", category: "General" },
  { english: "erodes", uzbek: "yemiradi", category: "General" },
  { english: "retrieved", uzbek: "qaytarib bo‘lmaydi", category: "General" },
  { english: "apologies", uzbek: "uzrlar", category: "General" },
  { english: "memory", uzbek: "xotira", category: "General" },
  { english: "tradition", uzbek: "an’ana", category: "General" },
  { english: "weight", uzbek: "og‘irlik", category: "General" },
  { english: "substance", uzbek: "mazmun", category: "General" },
  { english: "builds", uzbek: "quradi", category: "General" },
  { english: "breaks", uzbek: "buzadi", category: "General" },
  { english: "underestimate", uzbek: "yetarlicha baholamaslik", category: "General" },
  { english: "sensitivity", uzbek: "sezgirilik", category: "General" },
  { english: "accumulates", uzbek: "to‘planadi", category: "General" },
  { english: "rooted", uzbek: "asoslangan", category: "General" },
  { english: "dominance", uzbek: "ustunlik", category: "General" },
  { english: "antidote", uzbek: "davo, qarshi chora", category: "General" },
  { english: "reframes", uzbek: "boshqacha ko‘rsatadi", category: "General" },
  { english: "responding", uzbek: "javob berish", category: "General" },
  { english: "sleepless", uzbek: "uyqusiz", category: "General" },
  { english: "financial", uzbek: "moliyaviy", category: "General" },
  { english: "sacrifice", uzbek: "qurbonlik", category: "General" },
  { english: "protective", uzbek: "himoyaviy", category: "General" },
  { english: "unconditional", uzbek: "shartsiz", category: "General" },
  { english: "erase", uzbek: "o‘chirmoq", category: "General" },
  { english: "softens", uzbek: "yumshatadi", category: "General" },
  { english: "deliberate", uzbek: "ataylab qilingan", category: "General" },
  { english: "nurtures", uzbek: "rivojlantiradi", category: "General" },
  { english: "shifts", uzbek: "o‘zgartiradi", category: "General" },
  { english: "disputes", uzbek: "bahslar", category: "General" },
  { english: "blessings", uzbek: "ne’matlar", category: "General" },
  { english: "masks", uzbek: "yashiradi", category: "General" },
  { english: "outdated", uzbek: "eskirgan", category: "General" },
  { english: "technology", uzbek: "texnologiya", category: "General" },
  { english: "escalates", uzbek: "kuchayadi", category: "General" },
  { english: "tolerance", uzbek: "chidamlilik", category: "General" },
  { english: "rewarded", uzbek: "mukofotlanadi", category: "General" },
  { english: "measure", uzbek: "o‘lchov", category: "General" },
  { english: "cultivates", uzbek: "shakllantiradi", category: "General" },
  { english: "gentleness", uzbek: "muloyimlik", category: "General" },
  { english: "pressure", uzbek: "bosim", category: "General" },
  { english: "influence", uzbek: "ta’sir", category: "General" },
  { english: "strictness", uzbek: "qattiqqo‘llik", category: "General" },
  { english: "tyranny", uzbek: "zolimlik", category: "General" },
  { english: "empathy", uzbek: "hamdardlik", category: "General" },
  { english: "confrontation", uzbek: "to‘qnashuv", category: "General" },
  { english: "silence", uzbek: "sukut", category: "General" },
  { english: "weakness", uzbek: "zaiflik", category: "General" },
  { english: "wisdom", uzbek: "donolik", category: "General" },
  { english: "threatens", uzbek: "xavf tug‘diradi", category: "General" },
  { english: "symbolic", uzbek: "ramziy", category: "General" },
  { english: "transformative", uzbek: "o‘zgartiruvchi", category: "General" },
  { english: "atmosphere", uzbek: "muhit", category: "General" },
  { english: "de-escalates", uzbek: "pasaytiradi", category: "General" },
  { english: "surrender", uzbek: "taslim bo‘lish", category: "General" },
  { english: "unfair", uzbek: "adolatsiz", category: "General" },
  { english: "distant", uzbek: "uzoq", category: "General" },
  { english: "imperfection", uzbek: "mukammal emaslik", category: "General" },
  { english: "clarify", uzbek: "aniqlashtirmoq", category: "General" },
  { english: "boundaries", uzbek: "chegaralar", category: "General" },
  { english: "degrade", uzbek: "kamsitmoq", category: "General" },
  { english: "resilience", uzbek: "bardoshlilik", category: "General" },
  { english: "fragile", uzbek: "nozik", category: "General" },
  { english: "debate", uzbek: "bahs", category: "General" },
  { english: "grave", uzbek: "qabr", category: "General" },
  { english: "hugged", uzbek: "quchoqladi", category: "General" },
  { english: "transforming", uzbek: "o‘zgartirish", category: "General" },
  { english: "accusation", uzbek: "ayblov", category: "General" },
  { english: "timing", uzbek: "vaqtni tanlash", category: "General" },
  { english: "superiority", uzbek: "ustunlik", category: "General" },
  { english: "favors", uzbek: "afzal ko‘radi", category: "General" },
  { english: "restraining", uzbek: "tiyish", category: "General" },
  { english: "weighty", uzbek: "og‘ir", category: "General" },
  { english: "scale", uzbek: "tarozi", category: "General" },
  { english: "penetrated", uzbek: "singib ketgan", category: "General" },
  { english: "override", uzbek: "ustun kelmoq", category: "General" },
];

const CATEGORIES = ["All", ...Array.from(new Set(WORD_LIST.map(w => w.category)))];

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [hideTranslation, setHideTranslation] = useState(false);
  const [revealedWords, setRevealedWords] = useState<Set<string>>(new Set());

  const filteredWords = useMemo(() => {
    return WORD_LIST.filter(w => {
      const matchesSearch = w.english.toLowerCase().includes(search.toLowerCase()) || 
                           w.uzbek.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || w.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const toggleReveal = (english: string) => {
    const newRevealed = new Set(revealedWords);
    if (newRevealed.has(english)) {
      newRevealed.delete(english);
    } else {
      newRevealed.add(english);
    }
    setRevealedWords(newRevealed);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Leksika</h1>
              <p className="text-xs text-black/40 font-medium uppercase tracking-widest">So'z Boyligi</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-black/5 p-1 rounded-xl">
            <button
              onClick={() => setHideTranslation(false)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${!hideTranslation ? 'bg-white shadow-sm text-emerald-700' : 'text-black/50 hover:text-black'}`}
            >
              <BookOpen size={16} />
              <span>O'qish</span>
            </button>
            <button
              onClick={() => setHideTranslation(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${hideTranslation ? 'bg-white shadow-sm text-emerald-700' : 'text-black/50 hover:text-black'}`}
            >
              <Brain size={16} />
              <span>Yodlash</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30" size={20} />
            <input
              type="text"
              placeholder="So'z qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-black/5 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all shadow-sm"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30" size={18} />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-white border border-black/5 rounded-2xl py-4 pl-12 pr-4 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all shadow-sm cursor-pointer"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Info Banner */}
        {hideTranslation && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 mb-8 flex items-start gap-4"
          >
            <div className="bg-emerald-100 p-2 rounded-lg text-emerald-700">
              <Brain size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-emerald-900">Yodlash rejimi yoqildi</h3>
              <p className="text-sm text-emerald-700/80">Tarjimalar yashirildi. So'z ustiga bosib tarjimani ko'rishingiz mumkin.</p>
            </div>
          </motion.div>
        )}

        {/* Table Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 mb-2 text-xs font-bold text-black/40 uppercase tracking-widest">
          <div className="col-span-4">Inglizcha</div>
          <div className="col-span-5">O'zbekcha</div>
          <div className="col-span-3">Kategoriya</div>
        </div>

        {/* Word List */}
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {filteredWords.map((word, index) => (
              <motion.div
                layout
                key={word.english}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.01 }}
                onClick={() => hideTranslation && toggleReveal(word.english)}
                className={`group grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-white border border-black/5 p-4 md:px-6 md:py-4 rounded-2xl transition-all hover:shadow-md hover:border-emerald-500/20 cursor-pointer ${hideTranslation ? 'hover:bg-emerald-50/30' : ''}`}
              >
                <div className="col-span-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center text-black/40 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                    <span className="text-xs font-bold">{index + 1}</span>
                  </div>
                  <span className="font-semibold text-lg md:text-base">{word.english}</span>
                </div>
                
                <div className="col-span-5 relative">
                  {hideTranslation ? (
                    <div className="flex items-center gap-2">
                      <AnimatePresence mode="wait">
                        {revealedWords.has(word.english) ? (
                          <motion.span
                            key="revealed"
                            initial={{ opacity: 0, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, filter: 'blur(0px)' }}
                            className="text-emerald-700 font-medium"
                          >
                            {word.uzbek}
                          </motion.span>
                        ) : (
                          <motion.div
                            key="hidden"
                            className="flex items-center gap-2 text-black/20 italic text-sm"
                          >
                            <EyeOff size={14} />
                            <span>Bosib ko'ring</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <span className="text-black/70">{word.uzbek}</span>
                  )}
                </div>

                <div className="col-span-3 flex items-center justify-between md:justify-start gap-2">
                  <span className="px-3 py-1 bg-black/5 rounded-full text-[10px] font-bold uppercase tracking-wider text-black/40 group-hover:bg-emerald-100 group-hover:text-emerald-700 transition-colors">
                    {word.category}
                  </span>
                  <ChevronRight className="md:hidden text-black/20" size={16} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredWords.length === 0 && (
            <div className="text-center py-20 bg-black/5 rounded-3xl border border-dashed border-black/10">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm text-black/20">
                <Search size={32} />
              </div>
              <h3 className="text-lg font-semibold text-black/60">Hech narsa topilmadi</h3>
              <p className="text-black/40">Boshqa so'z qidirib ko'ring yoki filtrlarni tozalang.</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer Stats */}
      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-black/5 mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="text-xs font-bold text-black/30 uppercase tracking-widest mb-1">Jami so'zlar</p>
            <p className="text-3xl font-light">{WORD_LIST.length}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-black/30 uppercase tracking-widest mb-1">Kategoriyalar</p>
            <p className="text-3xl font-light">{CATEGORIES.length - 1}</p>
          </div>
          <div className="col-span-2 md:col-span-2 flex flex-col justify-end">
            <p className="text-sm text-black/40 italic">"Ilm o'rganish - beshikdan qabrgacha."</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
