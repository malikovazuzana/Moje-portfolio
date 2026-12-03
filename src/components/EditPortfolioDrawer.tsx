import React, { useState, useEffect } from 'react';
import { X, RotateCcw, Check, Copy } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface EditPortfolioDrawerProps {
  isOpen: boolean;
  data: PortfolioData;
  onClose: () => void;
  onSave: (updated: PortfolioData) => void;
  onReset: () => void;
}

export const EditPortfolioDrawer: React.FC<EditPortfolioDrawerProps> = ({
  isOpen,
  data,
  onClose,
  onSave,
  onReset,
}) => {
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [activeTab, setActiveTab] = useState<'omne' | 'zaliby' | 'skola' | 'cile'>('omne');
  const [showExportBox, setShowExportBox] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  useEffect(() => {
    setDraft(data);
    setShowExportBox(false);
    setCopyStatus('idle');
  }, [data, isOpen]);

  const handleCopyExport = async () => {
    const serialized = JSON.stringify(draft, null, 2);
    setShowExportBox(true);
    try {
      await navigator.clipboard.writeText(serialized);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('manual');
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2B1820]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FFF9FB] h-full border-l border-[#EED4DE] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#EED4DE] flex items-center justify-between gap-4">
          <div>
            <h2
              id="editor-title"
              className="font-display text-xl font-semibold text-[#2B1820]"
            >
              Upravit údaje portfolia
            </h2>
            <p className="text-xs text-[#6E4B59] mt-0.5">
              Změny se uloží přímo do vašeho prohlížeče.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zavřít editor"
            className="w-10 h-10 rounded-lg border border-[#EED4DE] bg-[#FDF2F6] hover:bg-[#F9E3EC] flex items-center justify-center text-[#2B1820] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section switcher tabs */}
        <div className="px-6 pt-4 pb-2 border-b border-[#F3DCE5] flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('omne')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'omne'
                ? 'bg-[#B53363] text-white'
                : 'bg-[#F7E2EB] text-[#6E4B59] hover:text-[#2B1820]'
            }`}
          >
            O mně
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('zaliby')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'zaliby'
                ? 'bg-[#B53363] text-white'
                : 'bg-[#F7E2EB] text-[#6E4B59] hover:text-[#2B1820]'
            }`}
          >
            Záliby
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('skola')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'skola'
                ? 'bg-[#B53363] text-white'
                : 'bg-[#F7E2EB] text-[#6E4B59] hover:text-[#2B1820]'
            }`}
          >
            Škola
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cile')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'cile'
                ? 'bg-[#B53363] text-white'
                : 'bg-[#F7E2EB] text-[#6E4B59] hover:text-[#2B1820]'
            }`}
          >
            Cíle
          </button>

          <button
            type="button"
            onClick={handleCopyExport}
            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[#E7C6D4] bg-white text-[#9A2E57] hover:bg-[#FCE8F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copyStatus === 'copied' ? 'Zkopírováno!' : 'Zkopírovat texty'}</span>
          </button>
        </div>

        {showExportBox && (
          <div className="px-6 py-3 bg-[#FDF2F6] border-b border-[#EED4DE] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-[#472B36]">
                {copyStatus === 'copied'
                  ? 'Všechny tvé texty jsou zkopírované ve schránce — vlož je do chatu (Ctrl+V).'
                  : 'Označ text níže, zkopíruj ho (Ctrl+C) a pošli do chatu:'}
              </p>
              <button
                type="button"
                onClick={() => setShowExportBox(false)}
                className="text-xs text-[#8C5A6D] hover:text-[#2B1820] cursor-pointer"
              >
                Skrýt
              </button>
            </div>
            <textarea
              readOnly
              rows={4}
              value={JSON.stringify(draft, null, 2)}
              onFocus={(e) => e.currentTarget.select()}
              onClick={(e) => e.currentTarget.select()}
              className="w-full px-3 py-2 text-[11px] font-mono bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
            />
          </div>
        )}

        <form onSubmit={handleSave} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {activeTab === 'omne' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-[#472B36] mb-1.5">
                    Jméno (zobrazí se s mašličkou)
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#472B36] mb-1.5">
                    Krátké motto / podnadpis
                  </label>
                  <input
                    type="text"
                    value={draft.heroHeadline}
                    onChange={(e) =>
                      setDraft({ ...draft, heroHeadline: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#472B36] mb-1.5">
                    Úvodní odstavec (O mně)
                  </label>
                  <textarea
                    rows={3}
                    value={draft.aboutLead}
                    onChange={(e) =>
                      setDraft({ ...draft, aboutLead: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#472B36] mb-1.5">
                    Druhý odstavec (O mně)
                  </label>
                  <textarea
                    rows={3}
                    value={draft.aboutParagraph}
                    onChange={(e) =>
                      setDraft({ ...draft, aboutParagraph: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#472B36] mb-1.5">
                    Kontaktní e-mail (v patičce)
                  </label>
                  <input
                    type="email"
                    value={draft.contactEmail}
                    onChange={(e) =>
                      setDraft({ ...draft, contactEmail: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                  />
                </div>
              </>
            )}

            {activeTab === 'zaliby' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-medium text-[#472B36] mb-1.5">
                    Úvodní text k zálibám
                  </label>
                  <textarea
                    rows={2}
                    value={draft.hobbiesIntro}
                    onChange={(e) =>
                      setDraft({ ...draft, hobbiesIntro: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                  />
                </div>
                {draft.hobbies.map((hobby, index) => (
                  <div
                    key={hobby.id}
                    className="p-4 rounded-xl bg-[#FDF2F6] border border-[#EED4DE] space-y-3"
                  >
                    <p className="text-xs font-semibold text-[#9A2E57]">
                      Záliba {index + 1}
                    </p>
                    <input
                      type="text"
                      value={hobby.title}
                      onChange={(e) => {
                        const next = [...draft.hobbies];
                        next[index] = { ...hobby, title: e.target.value };
                        setDraft({ ...draft, hobbies: next });
                      }}
                      placeholder="Název záliby"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                    />
                    <textarea
                      rows={2}
                      value={hobby.summary}
                      onChange={(e) => {
                        const next = [...draft.hobbies];
                        next[index] = { ...hobby, summary: e.target.value };
                        setDraft({ ...draft, hobbies: next });
                      }}
                      placeholder="Krátký popis"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'skola' && (
              <div className="space-y-6">
                {draft.schools.map((school, index) => (
                  <div
                    key={school.id}
                    className="p-4 rounded-xl bg-[#FDF2F6] border border-[#EED4DE] space-y-3"
                  >
                    <p className="text-xs font-semibold text-[#9A2E57]">
                      {school.order} {school.levelTitle}
                    </p>
                    <div>
                      <label className="block text-[11px] text-[#6E4B59] mb-1">
                        Název školy / fakulty
                      </label>
                      <input
                        type="text"
                        value={school.schoolName}
                        onChange={(e) => {
                          const next = [...draft.schools];
                          next[index] = { ...school, schoolName: e.target.value };
                          setDraft({ ...draft, schools: next });
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#6E4B59] mb-1">
                          Období
                        </label>
                        <input
                          type="text"
                          value={school.period}
                          onChange={(e) => {
                            const next = [...draft.schools];
                            next[index] = { ...school, period: e.target.value };
                            setDraft({ ...draft, schools: next });
                          }}
                          className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6E4B59] mb-1">
                          Město / místo
                        </label>
                        <input
                          type="text"
                          value={school.location}
                          onChange={(e) => {
                            const next = [...draft.schools];
                            next[index] = { ...school, location: e.target.value };
                            setDraft({ ...draft, schools: next });
                          }}
                          className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#6E4B59] mb-1">
                        Obor / zaměření
                      </label>
                      <input
                        type="text"
                        value={school.focus}
                        onChange={(e) => {
                          const next = [...draft.schools];
                          next[index] = { ...school, focus: e.target.value };
                          setDraft({ ...draft, schools: next });
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#6E4B59] mb-1">
                        Popis studia
                      </label>
                      <textarea
                        rows={2}
                        value={school.description}
                        onChange={(e) => {
                          const next = [...draft.schools];
                          next[index] = { ...school, description: e.target.value };
                          setDraft({ ...draft, schools: next });
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'cile' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-medium text-[#472B36] mb-1.5">
                    Úvodní text sekce
                  </label>
                  <textarea
                    rows={2}
                    value={draft.visionIntro}
                    onChange={(e) =>
                      setDraft({ ...draft, visionIntro: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#472B36] mb-1.5">
                    Moje hlavní přání / vize do budoucna
                  </label>
                  <textarea
                    rows={3}
                    value={draft.visionStatement}
                    onChange={(e) =>
                      setDraft({ ...draft, visionStatement: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                  />
                </div>
                {draft.visionGoals.map((goal, index) => (
                  <div
                    key={goal.id}
                    className="p-4 rounded-xl bg-[#FDF2F6] border border-[#EED4DE] space-y-3"
                  >
                    <p className="text-xs font-semibold text-[#9A2E57]">
                      Cíl / přání {goal.order}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] text-[#6E4B59] mb-1">
                          Název cíle nebo přání
                        </label>
                        <input
                          type="text"
                          value={goal.title}
                          onChange={(e) => {
                            const next = [...draft.visionGoals];
                            next[index] = { ...goal, title: e.target.value };
                            setDraft({ ...draft, visionGoals: next });
                          }}
                          className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6E4B59] mb-1">
                          Časový horizont
                        </label>
                        <input
                          type="text"
                          value={goal.horizon}
                          onChange={(e) => {
                            const next = [...draft.visionGoals];
                            next[index] = { ...goal, horizon: e.target.value };
                            setDraft({ ...draft, visionGoals: next });
                          }}
                          className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#6E4B59] mb-1">
                        Co si přeješ, aby se vyplnilo
                      </label>
                      <textarea
                        rows={2}
                        value={goal.description}
                        onChange={(e) => {
                          const next = [...draft.visionGoals];
                          next[index] = { ...goal, description: e.target.value };
                          setDraft({ ...draft, visionGoals: next });
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E7C6D4] rounded-lg text-[#2B1820] focus:outline-none focus:ring-2 focus:ring-[#B53363]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="px-6 py-4 border-t border-[#EED4DE] bg-[#FDF2F6] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#6E4B59] hover:text-[#2B1820] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Obnovit výchozí</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#2B1820] bg-[#FFF9FB] border border-[#E7C6D4] hover:bg-[#FCE8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Zrušit
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#B53363] hover:bg-[#96254F] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Uložit změny</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
