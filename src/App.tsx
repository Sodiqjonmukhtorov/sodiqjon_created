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
  { english: "Celebrating", uzbek: "bayram qilish / nishonlash", category: "General" },
  { english: "March", uzbek: "mart", category: "Time" },
  { english: "is", uzbek: "dir / bo‘ladi", category: "General" },
  { english: "therefore", uzbek: "shuning uchun", category: "General" },
  { english: "not", uzbek: "emas", category: "General" },
  { english: "merely", uzbek: "shunchaki", category: "General" },
  { english: "about", uzbek: "haqida", category: "General" },
  { english: "tradition", uzbek: "an’ana", category: "Society" },
  { english: "It", uzbek: "bu / u", category: "General" },
  { english: "recognition", uzbek: "tan olish / qadrlash", category: "Society" },
  { english: "Historical", uzbek: "tarixiy", category: "History" },
  { english: "Meaning", uzbek: "ma’no", category: "General" },
  { english: "of", uzbek: "ning", category: "General" },
  { english: "To", uzbek: "uchun", category: "General" },
  { english: "understand", uzbek: "tushunmoq", category: "Actions" },
  { english: "significance", uzbek: "ahamiyat", category: "General" },
  { english: "helpful", uzbek: "foydali", category: "General" },
  { english: "remember", uzbek: "eslamoq", category: "Actions" },
  { english: "its", uzbek: "uning", category: "General" },
  { english: "origins", uzbek: "kelib chiqishi", category: "History" },
  { english: "International", uzbek: "xalqaro", category: "General" },
  { english: "Women's", uzbek: "ayollar", category: "Society" },
  { english: "Day", uzbek: "kun", category: "Time" },
  { english: "emerged", uzbek: "paydo bo‘ldi", category: "History" },
  { english: "during", uzbek: "davomida", category: "Time" },
  { english: "period", uzbek: "davr", category: "Time" },
  { english: "when", uzbek: "qachon / paytda", category: "General" },
  { english: "women", uzbek: "ayollar", category: "Society" },
  { english: "around", uzbek: "atrofida / bo‘ylab", category: "General" },
  { english: "world", uzbek: "dunyo", category: "General" },
  { english: "were", uzbek: "edi", category: "General" },
  { english: "demanding", uzbek: "talab qilayotgan", category: "Actions" },
  { english: "basic", uzbek: "asosiy", category: "General" },
  { english: "rights", uzbek: "huquqlar", category: "Rights" },
  { english: "fair", uzbek: "adolatli", category: "Rights" },
  { english: "working", uzbek: "ishlash", category: "Actions" },
  { english: "conditions", uzbek: "sharoitlar", category: "General" },
  { english: "voting", uzbek: "ovoz berish", category: "Rights" },
  { english: "access", uzbek: "kirish imkoniyati", category: "Rights" },
  { english: "to", uzbek: "ga", category: "General" },
  { english: "education", uzbek: "ta’lim", category: "Society" },
  { english: "and", uzbek: "va", category: "General" },
  { english: "equal", uzbek: "teng", category: "Rights" },
  { english: "opportunities", uzbek: "imkoniyatlar", category: "Rights" },
  { english: "These", uzbek: "bu", category: "General" },
  { english: "demands", uzbek: "talablar", category: "Actions" },
  { english: "abstract", uzbek: "mavhum", category: "General" },
  { english: "political", uzbek: "siyosiy", category: "Society" },
  { english: "ideas", uzbek: "g‘oyalar", category: "General" },
  { english: "They", uzbek: "ular", category: "General" },
  { english: "responses", uzbek: "javoblar", category: "Actions" },
  { english: "real", uzbek: "haqiqiy", category: "General" },
  { english: "injustices", uzbek: "adolatsizliklar", category: "Rights" },
  { english: "For", uzbek: "uchun", category: "General" },
  { english: "many", uzbek: "ko‘p", category: "General" },
  { english: "years", uzbek: "yillar", category: "Time" },
  { english: "worked", uzbek: "ishlagan", category: "Actions" },
  { english: "in", uzbek: "da", category: "General" },
  { english: "difficult", uzbek: "qiyin", category: "General" },
  { english: "received", uzbek: "olgan", category: "Actions" },
  { english: "lower", uzbek: "pastroq / kamroq", category: "General" },
  { english: "wages", uzbek: "maoshlar", category: "Rights" },
  { english: "than", uzbek: "ga qaraganda", category: "General" },
  { english: "men", uzbek: "erkaklar", category: "Society" },
  { english: "had", uzbek: "ega edi", category: "General" },
  { english: "limited", uzbek: "cheklangan", category: "General" },
  { english: "influence", uzbek: "ta’sir", category: "Society" },
  { english: "over", uzbek: "ustidan", category: "General" },
  { english: "decisions", uzbek: "qarorlar", category: "Actions" },
  { english: "affecting", uzbek: "ta’sir qiladigan", category: "Actions" },
  { english: "their", uzbek: "ularning", category: "General" },
  { english: "lives", uzbek: "hayotlari", category: "General" },
  { english: "Early", uzbek: "dastlabki", category: "Time" },
  { english: "movements", uzbek: "harakatlar", category: "Society" },
  { english: "advocating", uzbek: "himoya qiluvchi", category: "Actions" },
  { english: "aimed", uzbek: "maqsad qilgan", category: "Actions" },
  { english: "change", uzbek: "o‘zgartirmoq", category: "Actions" },
  { english: "realities", uzbek: "haqiqatlar", category: "General" },
  { english: "This", uzbek: "bu", category: "General" },
  { english: "development", uzbek: "rivojlanish", category: "History" },
  { english: "illustrates", uzbek: "ko‘rsatadi", category: "Actions" },
  { english: "gender", uzbek: "jins", category: "Society" },
  { english: "equity", uzbek: "tenglik", category: "Rights" },
  { english: "advocacy", uzbek: "himoya qilish", category: "Actions" },
  { english: "long-term", uzbek: "uzoq muddatli", category: "Time" },
  { english: "effort", uzbek: "harakat", category: "Actions" },
  { english: "ensure", uzbek: "ta’minlash", category: "Actions" },
  { english: "treatment", uzbek: "muomala", category: "Society" },
  { english: "regardless", uzbek: "qat’i nazar", category: "General" },
  { english: "became", uzbek: "bo‘ldi", category: "History" },
  { english: "symbol", uzbek: "ramz", category: "Society" },
  { english: "that", uzbek: "o‘sha / ki", category: "General" },
  { english: "struggle", uzbek: "kurash", category: "History" },
  { english: "reminds", uzbek: "eslatadi", category: "Actions" },
  { english: "us", uzbek: "bizga", category: "General" },
  { english: "progress", uzbek: "taraqqiyot", category: "History" },
  { english: "did", uzbek: "qildi", category: "General" },
  { english: "occur", uzbek: "sodir bo‘lmoq", category: "General" },
  { english: "automatically", uzbek: "avtomatik ravishda", category: "General" },
  { english: "required", uzbek: "talab qildi", category: "General" },
  { english: "courage", uzbek: "jasorat", category: "Society" },
  { english: "persistence", uzbek: "qat’iyat", category: "Society" },
  { english: "collective", uzbek: "jamoaviy", category: "Society" },
  { english: "action", uzbek: "harakat", category: "Actions" },
  { english: "Recognizing", uzbek: "tan olish", category: "Actions" },
  { english: "Contributions", uzbek: "hissalari", category: "Society" },
  { english: "While", uzbek: "garchi", category: "General" },
  { english: "struggles", uzbek: "kurashlar", category: "History" },
  { english: "are", uzbek: "dir", category: "General" },
  { english: "important", uzbek: "muhim", category: "General" },
  { english: "meaning", uzbek: "ma’no", category: "General" },
  { english: "also", uzbek: "ham", category: "General" },
  { english: "lies", uzbek: "yotadi", category: "General" },
  { english: "ongoing", uzbek: "davom etayotgan", category: "Time" },
  { english: "contributions", uzbek: "hissalari", category: "Society" },
  { english: "Women", uzbek: "ayollar", category: "Society" },
  { english: "play", uzbek: "o‘ynaydi", category: "Actions" },
  { english: "essential", uzbek: "muhim", category: "General" },
  { english: "roles", uzbek: "rollar", category: "Society" },
  { english: "families", uzbek: "oilalar", category: "Society" },
  { english: "communities", uzbek: "jamiyatlar", category: "Society" },
  { english: "professional", uzbek: "professional", category: "Society" },
  { english: "fields", uzbek: "sohalar", category: "Society" },
  { english: "educate", uzbek: "tarbiyalaydi / o‘qitadi", category: "Actions" },
  { english: "children", uzbek: "bolalar", category: "Society" },
  { english: "support", uzbek: "qo‘llab-quvvatlaydi", category: "Actions" },
  { english: "lead", uzbek: "boshqaradi", category: "Actions" },
  { english: "organizations", uzbek: "tashkilotlar", category: "Society" },
  { english: "conduct", uzbek: "olib boradi", category: "Actions" },
  { english: "scientific", uzbek: "ilmiy", category: "Society" },
  { english: "research", uzbek: "tadqiqot", category: "Society" },
  { english: "participate", uzbek: "qatnashadi", category: "Actions" },
  { english: "actively", uzbek: "faol", category: "General" },
  { english: "economic", uzbek: "iqtisodiy", category: "Society" },
  { english: "societal", uzbek: "jamiyatga oid", category: "Society" },
  { english: "contribution", uzbek: "hissa", category: "Society" },
  { english: "acknowledgment", uzbek: "e’tirof", category: "Society" },
  { english: "individuals", uzbek: "shaxslar", category: "Society" },
  { english: "whose", uzbek: "kimlarning", category: "General" },
  { english: "efforts", uzbek: "harakatlari", category: "Actions" },
  { english: "sustain", uzbek: "qo‘llab turadi", category: "Actions" },
  { english: "institutions", uzbek: "muassasalar", category: "Society" },
  { english: "consider", uzbek: "o‘ylab ko‘rmoq", category: "Actions" },
  { english: "countless", uzbek: "son-sanoqsiz", category: "General" },
  { english: "professions", uzbek: "kasblar", category: "Professions" },
  { english: "where", uzbek: "qayerda", category: "General" },
  { english: "shape", uzbek: "shakllantirmoq", category: "Actions" },
  { english: "future", uzbek: "kelajak", category: "Time" },
  { english: "medicine", uzbek: "tibbiyot", category: "Professions" },
  { english: "engineering", uzbek: "muhandislik", category: "Professions" },
  { english: "literature", uzbek: "adabiyot", category: "Professions" },
  { english: "business", uzbek: "biznes", category: "Professions" },
  { english: "public", uzbek: "jamoat", category: "Society" },
  { english: "service", uzbek: "xizmat", category: "Society" },
  { english: "often", uzbek: "ko‘pincha", category: "General" },
  { english: "extend", uzbek: "kengaymoq / cho‘zilmoq", category: "Actions" },
  { english: "beyond", uzbek: "tashqarisida", category: "General" },
  { english: "achievements", uzbek: "yutuqlar", category: "General" },
  { english: "within", uzbek: "ichida", category: "General" },
  { english: "frequently", uzbek: "tez-tez", category: "General" },
  { english: "provide", uzbek: "ta’minlamoq", category: "Actions" },
  { english: "emotional", uzbek: "hissiy", category: "Emotions" },
  { english: "guidance", uzbek: "yo‘l-yo‘riq", category: "Society" },
  { english: "stability", uzbek: "barqarorlik", category: "Society" },
  { english: "help", uzbek: "yardam bermoq", category: "Actions" },
  { english: "generations", uzbek: "avlodlar", category: "Family" },
  { english: "polite", uzbek: "muloyim / odobli", category: "Society" },
  { english: "honest", uzbek: "halol / rost", category: "Society" },
  { english: "foundation", uzbek: "poydevor / asos", category: "Society" },
  { english: "cultures", uzbek: "madaniyatlar", category: "Society" },
  { english: "occupy", uzbek: "egallamoq", category: "Actions" },
  { english: "central", uzbek: "markaziy", category: "General" },
  { english: "positions", uzbek: "pozitsiyalar / o‘rinlar", category: "General" },
  { english: "life", uzbek: "hayot", category: "General" },
  { english: "mothers", uzbek: "onalar", category: "Family" },
  { english: "nurture", uzbek: "parvarish qilmoq / tarbiyalamoq", category: "Actions" },
  { english: "infancy", uzbek: "chaqaloqlik", category: "Time" },
  { english: "teaching", uzbek: "o‘rgatish", category: "Actions" },
  { english: "values", uzbek: "qadriyatlar", category: "Society" },
  { english: "language", uzbek: "til", category: "Society" },
  { english: "empathy", uzbek: "hamdardlik", category: "Emotions" },
  { english: "resilience", uzbek: "chidamlilik", category: "Society" },
  { english: "sisters", uzbek: "opa-singillar", category: "Family" },
  { english: "companionship", uzbek: "hamroh bo‘lish / do‘stlik", category: "Society" },
  { english: "wives", uzbek: "xotinlar", category: "Family" },
  { english: "become", uzbek: "bo‘lib qolmoq", category: "Actions" },
  { english: "partners", uzbek: "hamkorlar", category: "Society" },
  { english: "building", uzbek: "qushish / barpo etish", category: "Actions" },
  { english: "stable", uzbek: "barqaror", category: "General" },
  { english: "caring", uzbek: "g‘amxo‘r", category: "Emotions" },
  { english: "households", uzbek: "uy xo‘jaliklari", category: "Family" },
  { english: "dynamic", uzbek: "jarayon / dinamika", category: "General" },
  { english: "familial", uzbek: "oilaviy", category: "Family" },
  { english: "nurturing", uzbek: "parvarish qilish", category: "Actions" },
  { english: "powerful", uzbek: "kuchli", category: "General" },
  { english: "caregivers", uzbek: "parvarish qiluvchilar", category: "Family" },
  { english: "shaping", uzbek: "shakllantirish", category: "Actions" },
  { english: "moral", uzbek: "axloqiy", category: "Society" },
  { english: "learn", uzbek: "o‘rganmoq", category: "Actions" },
  { english: "first", uzbek: "birinchi", category: "General" },
  { english: "lessons", uzbek: "saboqlar / darslar", category: "Society" },
  { english: "kindness", uzbek: "mehribonlik", category: "Emotions" },
  { english: "patience", uzbek: "sabr", category: "Emotions" },
  { english: "responsibility", uzbek: "mas’uliyat", category: "Society" },
  { english: "from", uzbek: "dan", category: "General" },
  { english: "environments", uzbek: "muhitlar", category: "General" },
  { english: "serve", uzbek: "xizmat qilmoq / bo‘lmoq", category: "Actions" },
  { english: "as", uzbek: "sifatida", category: "General" },
  { english: "architects", uzbek: "yaratuvchilar / me’morlar", category: "Professions" },
  { english: "mother", uzbek: "ona", category: "Family" },
  { english: "encouraging", uzbek: "ruhlantirayotgan / undayotgan", category: "Actions" },
  { english: "child", uzbek: "bola", category: "Family" },
  { english: "study", uzbek: "o‘qimoq", category: "Actions" },
  { english: "sister", uzbek: "opa-singil", category: "Family" },
  { english: "offering", uzbek: "taklif qilayotgan / berayotgan", category: "Actions" },
  { english: "advice", uzbek: "maslahat", category: "Society" },
  { english: "times", uzbek: "vaqtlar / davrlar", category: "Time" },
  { english: "wife", uzbek: "xotin / rafiqa", category: "Family" },
  { english: "supporting", uzbek: "qo‘llab-quvvatlayotgan", category: "Actions" },
  { english: "partner", uzbek: "hamkor / turmush o‘rtoq", category: "Society" },
  { english: "ambitions", uzbek: "maqsadlar / intilishlar", category: "General" },
  { english: "all", uzbek: "hammasi", category: "General" },
  { english: "contribute", uzbek: "hissa qo‘shmoq", category: "Actions" },
  { english: "actions", uzbek: "harakatlar", category: "Actions" },
  { english: "receive", uzbek: "qabul qilmoq / olmoq", category: "Actions" },
  { english: "yet", uzbek: "shunga qaramay", category: "General" },
  { english: "they", uzbek: "ular", category: "General" },
  { english: "society", uzbek: "jamiyat", category: "Society" },
  { english: "profoundly", uzbek: "juda kuchli / chuqur", category: "General" },
  { english: "one", uzbek: "bir", category: "General" },
  { english: "although", uzbek: "garchi", category: "General" },
  { english: "provides", uzbek: "ta’minlaydi / beradi", category: "Actions" },
  { english: "opportunity", uzbek: "imkoniyat", category: "General" },
  { english: "celebration", uzbek: "bayram", category: "General" },
  { english: "raises", uzbek: "ko‘taradi", category: "Actions" },
  { english: "question", uzbek: "savol", category: "General" },
  { english: "if", uzbek: "agar", category: "General" },
  { english: "deserve", uzbek: "loyiq bo‘lmoq", category: "Actions" },
  { english: "appreciation", uzbek: "qadrlash", category: "Society" },
  { english: "why", uzbek: "nima uchun", category: "General" },
  { english: "should", uzbek: "kerak", category: "General" },
  { english: "only", uzbek: "faqat", category: "General" },
  { english: "once", uzbek: "bir marta", category: "Time" },
  { english: "each", uzbek: "har", category: "General" },
  { english: "year", uzbek: "yil", category: "Time" },
  { english: "this", uzbek: "bu", category: "General" },
  { english: "concern", uzbek: "tashvish / masala", category: "General" },
  { english: "highlights", uzbek: "ta’kidlaydi / ko‘rsatadi", category: "Actions" },
  { english: "continuous", uzbek: "uzluksiz / doimiy", category: "General" },
  { english: "respect", uzbek: "hurmat", category: "Society" },
  { english: "principle", uzbek: "tamoyil", category: "Society" },
  { english: "idea", uzbek: "g‘oya", category: "General" },
  { english: "genuine", uzbek: "chinakam / haqiqiy", category: "General" },
  { english: "must", uzbek: "kerak / majbur", category: "General" },
  { english: "symbolic", uzbek: "ramziy", category: "General" },
  { english: "gestures", uzbek: "ishoralar / harakatlar", category: "General" },
  { english: "appear", uzbek: "paydo bo‘lmoq / ko‘rinmoq", category: "Actions" },
  { english: "daily", uzbek: "kundalik", category: "Time" },
  { english: "behavior", uzbek: "xulq-atvor", category: "Society" },
  { english: "appears", uzbek: "paydo bo‘ladi", category: "Actions" },
  { english: "fathers", uzbek: "otalar", category: "Family" },
  { english: "encourage", uzbek: "rag‘batlantirmoq / undamoq", category: "Actions" },
  { english: "daughters", uzbek: "qizlar", category: "Family" },
  { english: "pursue", uzbek: "intilmoq / davom ettirmoq", category: "Actions" },
  { english: "ambition", uzbek: "maqsad / intilish", category: "General" },
  { english: "husbands", uzbek: "erlar", category: "Family" },
  { english: "treat", uzbek: "munosabatda bo‘lmoq", category: "Actions" },
  { english: "brothers", uzbek: "aka-ukalar", category: "Family" },
  { english: "protect", uzbek: "himoya qilmoq", category: "Actions" },
  { english: "professional", uzbek: "kasbiy", category: "Society" },
  { english: "environments", uzbek: "muhitlar", category: "General" },
  { english: "valued", uzbek: "qadrlanadi", category: "Actions" },
  { english: "skills", uzbek: "ko‘nikmalar", category: "Society" },
  { english: "contributions", uzbek: "hissalar", category: "Society" },
  { english: "single", uzbek: "bitta", category: "General" },
  { english: "day", uzbek: "kun", category: "Time" },
  { english: "celebration", uzbek: "bayram", category: "General" },
  { english: "has", uzbek: "ega", category: "General" },
  { english: "meaning", uzbek: "ma’no", category: "General" },
  { english: "reflects", uzbek: "aks ettiradi", category: "Actions" },
  { english: "values", uzbek: "qadriyatlar", category: "Society" },
  { english: "practiced", uzbek: "amalda bajariladigan", category: "Actions" },
  { english: "throughout", uzbek: "davomida", category: "Time" },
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
                key={`${word.english}-${index}`}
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
