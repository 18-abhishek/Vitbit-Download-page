import React, { useState, useEffect } from 'react';
import { Tag, Download, Calendar, Sparkles, ChevronDown, ChevronUp, AlertCircle, RefreshCw } from 'lucide-react';

interface ReleaseItem {
  id: number;
  tagName: string;
  name: string;
  publishedAt: string;
  body: string;
  downloadUrl: string;
  isStable: boolean;
  size?: string;
}

const STATIC_FALLBACK_RELEASES: ReleaseItem[] = [
  {
    id: 1,
    tagName: 'v1.0.0',
    name: 'v1.0.0 Stable Release',
    publishedAt: 'October 2026',
    isStable: true,
    size: '4.2 MB',
    downloadUrl:
      'https://github.com/18-abhishek/Vitbit-Download-page/releases/download/v1.0.0/vitbit-v1.0.0.apk',
    body: `### Initial Stable Release (v1.0.0)
- **Attendance Skip Margin Calculator**: Real-time simulation of skippable classes or needed attendances for 75%, 80%, and 85% benchmarks.
- **Continuous Assessment Marks & Weightages**: Granular score breakdowns for CAT-1, CAT-2, DA, and Quiz evaluations with weighted GPA prediction.
- **Exam & Bench Seating Schedule**: Live countdown, room locations, and interactive seat placement floorplans.
- **Academic Calendar & Day Orders**: Daily slot timetable rotation tracking with holiday and exam scheduling alerts.
- **Timetable & Student Profile**: Synchronized slot matrix and private credential storage.`,
  },
];

export const ReleasesSection: React.FC = () => {
  const [releases, setReleases] = useState<ReleaseItem[]>(STATIC_FALLBACK_RELEASES);
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(1);

  useEffect(() => {
    // Attempt dynamic fetch from GitHub API with graceful fallback to static data
    const fetchReleases = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          'https://api.github.com/repos/18-abhishek/Vitbit-Download-page/releases'
        );
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted: ReleaseItem[] = data.map((rel: any) => {
              const apkAsset = rel.assets?.find((a: any) =>
                a.name?.toLowerCase().endsWith('.apk')
              );
              return {
                id: rel.id,
                tagName: rel.tag_name || 'v1.0.0',
                name: rel.name || rel.tag_name || 'VITBIT Stable Release',
                publishedAt: rel.published_at
                  ? new Date(rel.published_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })
                  : 'Recent',
                body: rel.body || 'Official release binaries and performance enhancements.',
                downloadUrl:
                  apkAsset?.browser_download_url ||
                  rel.html_url ||
                  STATIC_FALLBACK_RELEASES[0].downloadUrl,
                isStable: !rel.prerelease,
                size: apkAsset?.size
                  ? `${(apkAsset.size / (1024 * 1024)).toFixed(1)} MB`
                  : '4.2 MB',
              };
            });
            setReleases(formatted);
          }
        }
      } catch (err) {
        // Keep static fallback
      } finally {
        setLoading(false);
      }
    };

    fetchReleases();
  }, []);

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="scroll-mt-24" id="releases">
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 border border-brand-100/90 shadow-card">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-brand-100">
          <div>
            <span className="text-xs font-extrabold tracking-widest text-brand-600 uppercase mb-1 block">
              Version History
            </span>
            <h2 className="text-3xl font-extrabold font-display text-brand-900">
              Auto-Synced Releases &amp; Changelog
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-2 md:mt-0 max-w-md">
            Direct GitHub Release binaries, release notes, and version verification.
          </p>
        </div>

        {/* Releases List */}
        <div className="space-y-4 mb-8">
          {releases.map((rel) => {
            const isExpanded = expandedId === rel.id;
            return (
              <div
                key={rel.id}
                className="bg-brand-50/50 rounded-2xl border border-brand-100 hover:border-brand-200 transition-all overflow-hidden"
              >
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-brand-200 text-brand-800 flex items-center justify-center font-bold text-xs shadow-sm flex-shrink-0">
                      <Tag className="w-4 h-4 text-brand-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-base font-extrabold font-display text-brand-900">
                          {rel.name}
                        </h3>
                        {rel.isStable && (
                          <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Stable
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span className="font-mono text-brand-700 font-semibold">{rel.tagName}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {rel.publishedAt}
                        </span>
                        {rel.size && (
                          <>
                            <span>•</span>
                            <span>{rel.size}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={rel.downloadUrl}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-pill transition-all cursor-pointer whitespace-nowrap active:scale-95"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download APK</span>
                    </a>
                    <button
                      onClick={() => toggleExpand(rel.id)}
                      className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-brand-900 hover:bg-slate-50 transition cursor-pointer"
                      title={isExpanded ? 'Collapse notes' : 'Expand notes'}
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expandable Notes */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-brand-100/70 bg-white/70 text-xs text-slate-700">
                    <h4 className="font-bold text-brand-900 mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-accent-pink" />
                      Changelog &amp; Highlights:
                    </h4>
                    <div className="space-y-1.5 pl-1 leading-relaxed whitespace-pre-line text-slate-600">
                      {rel.body}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Update Tip */}
        <div className="bg-sky-50/80 border border-sky-200/90 rounded-2xl p-4 flex items-start gap-3.5 text-xs text-sky-950">
          <AlertCircle className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold block text-brand-900">Seamless Upgrading Tip</strong>
            <p className="text-slate-600 mt-0.5 leading-relaxed">
              When updating VITBIT, you can install new APK releases directly over your existing installation without losing cached data or preferences. Always review release notes before updating and keep your portal login credentials handy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
