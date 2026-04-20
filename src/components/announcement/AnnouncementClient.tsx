'use client';

import { useState, useRef, useEffect } from 'react';
import NewsTab       from '@/components/announcement/NewsTab';
import CircularTab   from '@/components/announcement/CircularTab';
import UserGuideTab  from '@/components/announcement/UserGuideTab';
import AnnouncementModals from '@/components/announcement/AnnouncementModals';
import { mockNews, mockCircular, mockUserGuide } from '@/data/mockAnnouncement';
import type { AlertItem } from '@/components/announcement/AnnouncementModals';

// ── กำหนดรายการ tab ──────────────────────────────────────────
const TABS = [
  { key: 'news',     label: 'News'       },
  { key: 'circular', label: 'Circular'   },
  { key: 'guide',    label: 'User Guide' },
];

interface AnnouncementClientProps {
  showConsent?: boolean;
  alerts?: AlertItem[];
  formAction?: string;
  system?: string;
}

export default function AnnouncementClient({
  showConsent = true,
  alerts      = [], 
  formAction  = '/Announcement',
  system      = 'estaff',
}: AnnouncementClientProps) {

  const [tab,          setTab]          = useState('news');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // ── ปิด dropdown เมื่อกดข้างนอก ─────────────
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function selectTab(key: string) {
    setTab(key);
    setDropdownOpen(false);
  }

  const currentLabel = TABS.find((t) => t.key === tab)?.label ?? '';

  return (
    <>
      {/* ── Consent Modal */}
      <AnnouncementModals
        showConsent={showConsent}
        alerts={[]}
        formAction={formAction}
      />

      <main>
        <div className="page-title">
          <div className="container">
            <div>
              <h5>Announcement</h5>
            </div>

            <div
              className="pill-button-wrapper"
              ref={wrapperRef}
              style={{ position: 'relative' }}
            >
              {/* Mobile */}
              <div
                className="pill-button-current"
                onClick={() => setDropdownOpen((prev) => !prev)}
                style={{ cursor: 'pointer' }}
              >
                <span className="text">{currentLabel}</span>
                <span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    style={{
                      transform:  dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s',
                    }}
                  >
                    <path
                      d="M1.5 3.75L6 8.25L10.5 3.75"
                      stroke="#F6F6F6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              {/* Tabs */}
              <ul
                className="pill-button-group nav"
                style={
                  dropdownOpen
                    ? {
                        display:         'flex',
                        flexDirection:   'column',
                        position:        'absolute',
                        top:             '100%',
                        left:            0,
                        right:           0,
                        zIndex:          100,
                        backgroundColor: '#fff',
                        boxShadow:       '0 4px 12px rgba(0,0,0,0.15)',
                        borderRadius:    '8px',
                        padding:         '8px 0',
                        margin:          0,
                        listStyle:       'none',
                      }
                    : undefined
                }
              >
                {TABS.map((t) => (
                  <li key={t.key} role="presentation">
                    <button
                      className={tab === t.key ? 'active' : ''}
                      onClick={() => selectTab(t.key)}
                      style={
                        dropdownOpen
                          ? {
                              width:      '100%',
                              textAlign:  'left',
                              padding:    '10px 16px',
                              background: 'none',
                              border:     'none',
                              cursor:     'pointer',
                              fontWeight: tab === t.key ? 'bold' : 'normal',
                              color:      tab === t.key ? '#351964' : '#333',
                            }
                          : undefined
                      }
                    >
                      {t.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="tab-content">
          {tab === 'news'     && <NewsTab     items={mockNews}      system={system} />}
          {tab === 'circular' && <CircularTab items={mockCircular}  />}
          {tab === 'guide'    && <UserGuideTab items={mockUserGuide} />}
        </div>
      </main>
    </>
  );
}