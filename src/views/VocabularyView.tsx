import React, { useState, useEffect } from 'react';
import {
  Compass,
  Volume2,
  Bookmark,
  BookmarkCheck,
  RotateCw,
  Plus,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Filter,
} from 'lucide-react';
import { VocabularyWord } from '../types';
import { VOCABULARY_LIST } from '../data/vocabularyData';
import { StorageService } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import { UserService } from '../services/userService';

export const VocabularyView: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'bank' | 'flashcards' | 'notebook'>('bank');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [words, setWords] = useState<VocabularyWord[]>(VOCABULARY_LIST);
  const [savedWords, setSavedWords] = useState<VocabularyWord[]>(StorageService.getSavedWords());

  useEffect(() => {
    if (currentUser?.uid) {
      UserService.getSavedWords(currentUser.uid)
        .then((userWords) => {
          if (userWords && userWords.length > 0) {
            setSavedWords(userWords);
          }
        })
        .catch(() => {});
    }
  }, [currentUser]);

  // Flashcard mode state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Add new word modal / state
  const [showAddWordModal, setShowAddWordModal] = useState(false);
  const [newWord, setNewWord] = useState('');
  const [newDef, setNewDef] = useState('');
  const [newTopic, setNewTopic] = useState('Academic');
  const [newCollocation, setNewCollocation] = useState('');
  const [newExample, setNewExample] = useState('');

  const playPronunciation = (word: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-GB';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleToggleSaveWord = (word: VocabularyWord) => {
    const isSaved = savedWords.some((w) => w.id === word.id);
    if (isSaved) {
      StorageService.removeSavedWord(word.id);
      setSavedWords((prev) => prev.filter((w) => w.id !== word.id));
    } else {
      StorageService.saveWord(word);
      setSavedWords((prev) => [word, ...prev]);
      if (currentUser?.uid) {
        UserService.saveWord(currentUser.uid, word).catch(() => {});
      }
    }
  };

  const handleAddCustomWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord || !newDef) return;

    const custom: VocabularyWord = {
      id: 'custom_v_' + Date.now(),
      word: newWord,
      phonetic: '/—/',
      partOfSpeech: 'noun',
      definition: newDef,
      topic: newTopic,
      collocations: newCollocation ? [newCollocation] : [],
      exampleSentence: newExample || 'Personal note added by candidate.',
      bandLevel: '7.5+',
      mastery: 'new',
    };

    StorageService.saveWord(custom);
    if (currentUser?.uid) {
      UserService.saveWord(currentUser.uid, custom).catch(() => {});
    }
    setSavedWords((prev) => [custom, ...prev]);
    setWords((prev) => [custom, ...prev]);
    setShowAddWordModal(false);
    setNewWord('');
    setNewDef('');
    setNewCollocation('');
    setNewExample('');
  };

  const topics = ['All', 'Technology', 'Environment', 'Society', 'Education', 'Health', 'Science', 'Economy'];
  const filteredWords = selectedTopic === 'All' ? words : words.filter((w) => w.topic === selectedTopic);

  const currentFlashcard = filteredWords[flashcardIndex] || filteredWords[0];

  const handleNextFlashcard = () => {
    setIsFlipped(false);
    setFlashcardIndex((prev) => (prev + 1) % filteredWords.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Lexical Resource Booster</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22C58B]/10 text-[#22C58B] font-bold">
              Band 7.5+ & 8.5+ Words
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Vocabulary Center & Spaced Repetition
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
            Master high-utility IELTS topic collocations with British pronunciation guides and interactive review flashcards.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 dark:bg-[#17243A] p-1 rounded-xl border border-slate-200 dark:border-[#273B5C]">
            <button
              onClick={() => setActiveTab('bank')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                activeTab === 'bank' ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              Word Bank
            </button>
            <button
              onClick={() => {
                setActiveTab('flashcards');
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                activeTab === 'flashcards' ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              Flashcards
            </button>
            <button
              onClick={() => setActiveTab('notebook')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                activeTab === 'notebook' ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              My Notebook ({savedWords.length})
            </button>
          </div>

          <button
            onClick={() => setShowAddWordModal(true)}
            className="p-2 rounded-xl bg-[#22C58B] hover:bg-[#1eb37d] text-white text-xs font-bold cursor-pointer shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Word</span>
          </button>
        </div>
      </div>

      {/* FLASHCARD INTERACTIVE FLIP MODE */}
      {activeTab === 'flashcards' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Card {flashcardIndex + 1} of {filteredWords.length}</span>
            <span>Click card to reveal definition & collocations</span>
          </div>

          {/* Flashcard Component */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="relative h-80 rounded-3xl bg-white dark:bg-[#17243A] border-2 border-slate-200 dark:border-[#273B5C] p-8 shadow-xl flex flex-col justify-between cursor-pointer transition-all hover:border-[#477BFA]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#477BFA]">{currentFlashcard.topic}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                {currentFlashcard.bandLevel}
              </span>
            </div>

            {!isFlipped ? (
              <div className="text-center space-y-2">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white">
                  {currentFlashcard.word}
                </h3>
                <span className="text-xs text-[#36C6D9] font-mono block">{currentFlashcard.phonetic}</span>
                <span className="text-xs text-slate-400 italic">({currentFlashcard.partOfSpeech})</span>
                <p className="text-[11px] text-slate-400 pt-3">Tap anywhere to flip card</p>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Definition:</span>
                  <p className="text-xs text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                    {currentFlashcard.definition}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">High-Band Collocations:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentFlashcard.collocations.map((c, i) => (
                      <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-[#477BFA]/10 text-[#477BFA] font-medium">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-[#273B5C]/60 text-[11px] text-slate-500 italic">
                  "{currentFlashcard.exampleSentence}"
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-[#273B5C]/60">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playPronunciation(currentFlashcard.word);
                }}
                className="p-2 rounded-lg bg-slate-100 dark:bg-[#101827] text-slate-600 dark:text-slate-300 hover:text-[#477BFA] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSaveWord(currentFlashcard);
                }}
                className="p-2 rounded-lg bg-slate-100 dark:bg-[#101827] text-slate-600 dark:text-slate-300 hover:text-[#477BFA] cursor-pointer"
              >
                {savedWords.some((w) => w.id === currentFlashcard.id) ? (
                  <BookmarkCheck className="w-4 h-4 text-[#22C58B]" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={handleNextFlashcard}
              className="px-6 py-2.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-2"
            >
              <span>Next Card</span>
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* WORD BANK / NOTEBOOK LIST VIEW */}
      {(activeTab === 'bank' || activeTab === 'notebook') && (
        <div className="space-y-6">
          {/* Topic Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
            {topics.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTopic(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
                  selectedTopic === t
                    ? 'bg-[#477BFA] text-white'
                    : 'bg-white dark:bg-[#17243A] text-slate-600 dark:text-[#A4B1C4] border border-slate-200 dark:border-[#273B5C]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(activeTab === 'notebook' ? savedWords : filteredWords).map((word) => {
              const isSaved = savedWords.some((w) => w.id === word.id);
              return (
                <div
                  key={word.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs hover:border-[#477BFA] transition-all flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                            {word.word}
                          </h3>
                          <button
                            onClick={() => playPronunciation(word.word)}
                            className="p-1 text-slate-400 hover:text-[#477BFA] cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-[11px] font-mono text-[#36C6D9]">{word.phonetic}</span>
                        <span className="text-[11px] text-slate-400 ml-2 italic">({word.partOfSpeech})</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                          {word.bandLevel}
                        </span>
                        <button
                          onClick={() => handleToggleSaveWord(word)}
                          className="p-1 text-slate-400 hover:text-[#477BFA] cursor-pointer"
                        >
                          {isSaved ? <BookmarkCheck className="w-4 h-4 text-[#22C58B]" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {word.definition}
                    </p>

                    <div className="mt-3 space-y-1.5">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Collocations:</span>
                      <div className="flex flex-wrap gap-1">
                        {word.collocations.map((c, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#477BFA]/10 text-[#477BFA] font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-[#273B5C]/60 text-[11px] text-slate-500 italic">
                    "{word.exampleSentence}"
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Custom Word Modal */}
      {showAddWordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Add Word to Personal Notebook</h3>
            <form onSubmit={handleAddCustomWord} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Word</label>
                <input
                  type="text"
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value)}
                  placeholder="e.g. Disseminate"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Definition</label>
                <input
                  type="text"
                  value={newDef}
                  onChange={(e) => setNewDef(e.target.value)}
                  placeholder="To spread information or knowledge widely"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Key Collocation</label>
                <input
                  type="text"
                  value={newCollocation}
                  onChange={(e) => setNewCollocation(e.target.value)}
                  placeholder="e.g. disseminate research findings"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddWordModal(false)}
                  className="flex-1 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-[#273B5C] text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-xs font-bold rounded-xl bg-[#22C58B] hover:bg-[#1eb37d] text-white"
                >
                  Save to Notebook
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
