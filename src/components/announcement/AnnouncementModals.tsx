'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { mockConsent } from '@/data/mockAnnouncement';

// ==============================
// TYPES
// ==============================

export interface AlertItem {
  txId: string;
  contentSubject: string;
  contentDetail: string;
}

interface AnnouncementModalsProps {
  showConsent: boolean;
  alerts: AlertItem[];
  formAction: string;
}

// ==============================
// COMPONENT
// ==============================

export default function AnnouncementModals({
  showConsent,
  alerts,
  formAction,
}: AnnouncementModalsProps) {

  const router = useRouter();

  // ── Consent modal ──────────────────────────
  const [consentOpen, setConsentOpen] = useState(showConsent);

  // ── Alert modal ─────────────
  const [alertIndex, setAlertIndex] = useState(0);
  const [alertOpen, setAlertOpen] = useState(
    !showConsent && alerts.length > 0
  );

  // เมื่อ consent ปิด เปิด alert ตัวแรก (ถ้ามี)
  useEffect(() => {
    if (!consentOpen && alerts.length > 0) {
      setAlertOpen(true);
    }
  }, [consentOpen, alerts.length]);

  const currentAlert = alerts[alertIndex] ?? null;

  const closeAlert = () => {
    const next = alertIndex + 1;
    if (next < alerts.length) {
      setAlertIndex(next);
    } else {
      setAlertOpen(false);
    }
  };

  return (
    <>
      {/* ════════════════════════════════════════
          CONSENT MODAL
      ════════════════════════════════════════ */}
      {consentOpen && (
        <>
          <form
            method="POST"
            action={formAction}
            onSubmit={(e) => e.preventDefault()} // กัน submit
          >
            <div
              className="modal fade modal-container show"
              id="consentModal"
              tabIndex={-1}
              style={{ display: 'block' }}
            >
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-body">

                    {/* Logo */}
                    <div>
                      <img
                        src="/theme/images/consent-logo.png"
                        alt=""
                        className="logo"
                      />
                    </div>

                    {/* TH TITLE */}
                    <div className="title">
                      <strong>{mockConsent.thTitle}</strong>
                    </div>

                    {/* TH DETAILS */}
                    {mockConsent.thDetails.map((text, i) => (
                      <div key={i} className="detail text-start indent">
                        {text}
                      </div>
                    ))}

                    {/* EN TITLE */}
                    <div className="title">
                      <strong>{mockConsent.enTitle}</strong>
                    </div>

                    {/* EN DETAILS */}
                    {mockConsent.enDetails.map((text, i) => (
                      <div key={i} className="detail text-start indent">
                        {text}
                      </div>
                    ))}

                    {/* BUTTON */}
                    <div className="button-row">
                      <input
                        type="hidden"
                        name="action"
                        value="is_announcement"
                      />

                      <button
                        type="button"
                        className="primary button"
                        onClick={() => {
                          // จำว่าเคยกดแล้ว
                          localStorage.setItem('consentAccepted', 'true');

                          // ปิด modal
                          setConsentOpen(false);

                          // reload หน้าเดิม
                          router.replace(window.location.pathname);
                        }}
                      >
                        Accept
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* BACKDROP */}
            <div className="modal-backdrop fade show" />
          </form>
        </>
      )}

      {/* ════════════════════════════════════════
          ALERT MODAL (ยังอยู่ เผื่อใช้)
      ════════════════════════════════════════ */}
      {alertOpen && currentAlert && (
        <>
          <form
            id="preview_form"
            method="POST"
            action={formAction}
            onSubmit={(e) => e.preventDefault()}
          >
            <div
              className="modal fade modal-container show"
              id="alertModal"
              tabIndex={-1}
              style={{ display: 'block' }}
            >
              <div className="modal-dialog">
                <div className="modal-content">

                  {/* HEADER */}
                  <div className="modal-header">
                    <h1 className="modal-title">
                      {currentAlert.contentSubject}
                    </h1>
                  </div>

                  {/* BODY */}
                  <div className="modal-body">
                    <p>{currentAlert.contentDetail}</p>
                  </div>

                  {/* FOOTER */}
                  <div className="modal-footer">
                    <div className="container">
                      <div className="button-row justify-content-end">

                        <button
                          className="ghost button"
                          type="button"
                          onClick={() => {
                            closeAlert();
                            localStorage.setItem('alertClosed', 'true');
                          }}
                        >
                          Close
                        </button>

                        <input type="hidden" name="action" value="is_alert" />
                        <input type="hidden" name="txid" value={currentAlert.txId} />

                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <div className="modal-backdrop fade show" />
          </form>
        </>
      )}
    </>
  );
}