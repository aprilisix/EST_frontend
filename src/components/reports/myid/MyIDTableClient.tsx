'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import type { RegisterExstaffModel } from '@/types/report-types';

interface FamilyDetailModel {
  familyCode: string;
  employeeNo: string;
  salutationDescGlobal?: string;
  firstNameGlobal?: string;
  lastNameGlobal?: string;
  middleName?: string;
  birthdate?: string;
  terminateDate?: string;
  departmentDescGlobal?: string;
  joinDate?: string;
  mobileNumber?: string;
  personalEmail?: string;
}

// ── Mock family data  ────────
const MOCK_FAMILY: Record<string, FamilyDetailModel[]> = {
  E100001: [
    {
      familyCode: 'EMP',
      employeeNo: 'E100001',
      salutationDescGlobal: 'MR',
      firstNameGlobal: 'SOMCHAI',
      lastNameGlobal: 'JAIDEE',
      birthdate: '1978-05-15',
      terminateDate: '31/12/2023',
      departmentDescGlobal: 'Operations',
      joinDate: '01/01/2000',
      mobileNumber: '0812345678',
      personalEmail: 'somchai@example.com',
    },
    {
      familyCode: 'SPO',
      employeeNo: 'E100001',
      salutationDescGlobal: 'MRS',
      firstNameGlobal: 'MALEE',
      lastNameGlobal: 'JAIDEE',
      birthdate: '1980-08-20',
    },
    {
      familyCode: 'DEP',
      employeeNo: 'E100001',
      salutationDescGlobal: 'MISS',
      firstNameGlobal: 'NONG',
      lastNameGlobal: 'JAIDEE',
      birthdate: '2005-03-10',
    },
  ],
  E100002: [
    {
      familyCode: 'EMP',
      employeeNo: 'E100002',
      salutationDescGlobal: 'MRS',
      firstNameGlobal: 'MALEE',
      lastNameGlobal: 'SOMBOON',
      birthdate: '1975-03-01',
      terminateDate: '30/11/2023',
      departmentDescGlobal: 'Commercial',
      joinDate: '01/03/1998',
      mobileNumber: '0898765432',
      personalEmail: 'malee@example.com',
    },
  ],
  E100003: [
    {
      familyCode: 'EMP',
      employeeNo: 'E100003',
      salutationDescGlobal: 'MISS',
      firstNameGlobal: 'PRIYA',
      lastNameGlobal: 'WONGSA',
      birthdate: '1990-06-15',
      terminateDate: '28/02/2024',
      departmentDescGlobal: 'Finance',
      joinDate: '15/06/2005',
      mobileNumber: undefined,
      personalEmail: undefined,
    },
  ],
};

interface MyIDTableClientProps {
  data: RegisterExstaffModel[];
  formAction: string;
}

export default function MyIDTableClient({ data, formAction }: MyIDTableClientProps) {

  // ── Checkbox ──────────────────────────────────────────────
  const [selectedTxIds, setSelectedTxIds] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const eligibleRows = data.filter(
    (r) => r.registerDate && r.email && r.status?.toUpperCase() === 'Y'
  );

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    setSelectedTxIds(checked ? eligibleRows.map((r) => r.txId) : []);
  };

  const handleCheckbox = (txId: string, checked: boolean) => {
    setSelectedTxIds((prev) =>
      checked ? [...prev, txId] : prev.filter((id) => id !== txId)
    );
  };

  // ── Detail modal ──────────────────────────────────────────
  const [detailOpen, setDetailOpen]               = useState(false);
  const [detailLoading, setDetailLoading]         = useState(false);
  const [detailEmp, setDetailEmp]                 = useState<FamilyDetailModel | null>(null);
  const [detailFamily, setDetailFamily]           = useState<FamilyDetailModel[]>([]);
  const [detailSendMailDate, setDetailSendMailDate] = useState('');

  const calcAge = (birthdate?: string): string => {
    if (!birthdate) return '-';
    const birth = new Date(birthdate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return String(age);
  };

  const handleOpenDetail = useCallback(
    async (employeeNo: string, sendMailDate: string) => {
      setDetailOpen(true);
      setDetailLoading(true);
      setDetailSendMailDate(sendMailDate);
      try {
        // ── TODO ถ้ามี backend ให้เปลี่ยน fetch จริง ──
        // const res = await fetch(formAction, {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        //   body: new URLSearchParams({ id: employeeNo, action: 'getFamily' }),
        // });
        // const json: FamilyDetailModel[] = await res.json();

        // ── Mock: ใช้ MOCK_FAMILY แทน ────────────────────────
        await new Promise((r) => setTimeout(r, 300)); // simulate latency
        const json = MOCK_FAMILY[employeeNo] ?? [];

        setDetailEmp(json.find((i) => i.familyCode === 'EMP') ?? null);
        setDetailFamily(json.filter((i) => i.familyCode !== 'EMP'));
      } catch {
        setDetailEmp(null);
        setDetailFamily([]);
      } finally {
        setDetailLoading(false);
      }
    },
    [formAction]
  );

  // ── Select Date modal ─────────────────────────────────────
  const [dateModalOpen, setDateModalOpen]         = useState(false);
  const [dateModalPerNo, setDateModalPerNo]       = useState('');
  const [dateModalTxId, setDateModalTxId]         = useState('');
  const [registerDateInput, setRegisterDateInput] = useState('');

  // ref สำหรับ input datepicker ใน modal
  const datePickerRef = useRef<HTMLInputElement>(null);
  const fpInstanceRef = useRef<any>(null);

  // init flatpickr ทุกครั้งที่ modal เปิด
  useEffect(() => {
    if (!dateModalOpen) return;
    const fp = (window as any).flatpickr;
    if (!fp || !datePickerRef.current) return;

    // destroy instance เก่าก่อน (ถ้ามี)
    fpInstanceRef.current?.destroy();

    fpInstanceRef.current = fp(datePickerRef.current, {
      dateFormat: 'd/m/Y',       // format เดียวกับ JSP ต้นฉบับ
      defaultDate: registerDateInput || null,
      onChange: ([date]: Date[]) => {
        if (!date) return;
        const d = String(date.getDate()).padStart(2, '0');
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const y = date.getFullYear();
        setRegisterDateInput(`${d}/${m}/${y}`);
      },
    });

    return () => {
      fpInstanceRef.current?.destroy();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateModalOpen]);

  const handleOpenDateModal = (perNo: string, txId: string, existingDate?: string) => {
    setDateModalPerNo(perNo);
    setDateModalTxId(txId);
    setRegisterDateInput(existingDate ?? '');
    setDateModalOpen(true);
  };

  // ── Confirm Send Email modal ──────────────────────────────
  const [confirmEmailOpen, setConfirmEmailOpen] = useState(false);
  const [emailSending, setEmailSending]         = useState(false);

  const handleSendEmail = async () => {
    setEmailSending(true);
    try {
      // ── ถ้ามี backend uncomment──
      // await Promise.all(
      //   selectedTxIds.map((txid) =>
      //     fetch(formAction, {
      //       method: 'POST',
      //       headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      //       body: new URLSearchParams({ txid, updateType: 'send_email' }),
      //     })
      //   )
      // );
      await new Promise((r) => setTimeout(r, 500)); // simulate
      console.log('Mock send email to txIds:', selectedTxIds);
    } catch (e) {
      console.error('Send email error', e);
    } finally {
      setEmailSending(false);
      setConfirmEmailOpen(false);
      setSelectedTxIds([]);
      setSelectAll(false);
    }
  };

  return (
    <>
      <div className="container register-myidtravel-report-table">

        {/* ── Send Email button ── */}
        <div className="button-row justify-content-end send-mail-button-row">
          <button
            type="button"
            className="button secondary"
            onClick={() => setConfirmEmailOpen(true)}
          >
            Send Email (<span>{selectedTxIds.length}</span>)
          </button>
        </div>

        {/* ── Table ── */}
        <div className="table-wrapper">
          <div className="table-container">
            {/* HEADER */}
            <div className="table-head">
              <div className="container">
                <div className="row">
                  <div className="checkbox">
                    <div>
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                      />
                    </div>
                    <div>Register Date</div>
                  </div>
                  <div className="data">
                    <div>Request Date</div>
                    <div>Email</div>
                    <div>Sent Email Date</div>
                    <div>Pers No.</div>
                    <div>Title</div>
                    <div>Lastname</div>
                    <div>Middlename</div>
                    <div>First Name</div>
                    <div>DOE</div>
                    <div>DOT</div>
                    <div>Phone</div>
                    <div>Sent By</div>
                  </div>
                </div>
              </div>
            </div>


            {/* BODY */}
            <div className="table-body">
              <div className="container">
                {data.length === 0 ? (
                  <div style={{ padding: '20px', textAlign: 'left' }}>No Data</div>
                ) : (
                  data.map((exStaff) => {
                    const isEligible =
                      !!exStaff.registerDate &&
                      !!exStaff.email &&
                      exStaff.status?.toUpperCase() === 'Y';

                    return (
                      <div className="row" key={exStaff.txId}>
                        <div className="checkbox" style={{ gap: 10 }}>
                          <div>
                            {/* checkbox */}
                            {isEligible && (
                              <input
                                type="checkbox"
                                name="txidForSent"
                                value={exStaff.txId}
                                checked={selectedTxIds.includes(exStaff.txId)}
                                onChange={(e) => handleCheckbox(exStaff.txId, e.target.checked)}
                              />
                            )}
                          </div>
                          <div>
                            {/* register date */}
                            {!exStaff.registerDate ? (
                              <button
                                type="button"
                                onClick={() => handleOpenDateModal(exStaff.perNo, exStaff.txId)}
                              >
                                Select Date
                              </button>
                            ) : (
                              <div>{exStaff.registerDate}</div>
                            )}
                          </div>
                        </div>

                        {/* clickable detail */}
                        <div
                          className="data"
                          style={{ gap: 10, cursor: 'pointer' }}
                          onClick={() =>
                            handleOpenDetail(exStaff.employeeNo, exStaff.sentEmailTimeStamp ?? '-')
                          }
                        >
                          <div>{exStaff.createdTimestamp}</div>
                          <div>{exStaff.email ?? '-'}</div>
                          <div>{exStaff.sentEmailTimeStamp ?? '-'}</div>
                          <div>{exStaff.perNo}</div>
                          <div>{exStaff.title ?? '-'}</div>
                          <div>{exStaff.lastName ?? '-'}</div>
                          <div>{exStaff.middleName ?? '-'}</div>
                          <div>{exStaff.firstName ?? '-'}</div>
                          <div>{exStaff.doe ?? '-'}</div>
                          <div>{exStaff.dot ?? '-'}</div>
                          <div>{exStaff.phone ?? '-'}</div>
                          <div>{exStaff.sentEmail ?? '-'}</div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ════ Detail Modal ════ */}
      {detailOpen && (
        <>
          <div
            className="modal fade modal-container show"
            id="detailModal"
            tabIndex={-1}
            aria-labelledby="detailModal"
            style={{ display: 'block' }}
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title" id="detailModal">
                    <span>
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="6.4" fill="#6F5B90" />
                        <path d="M22.552 9.59961H9.6C8.72 9.59961 8.008 10.3196 8.008 11.1996V14.3996C8.888 14.3996 9.6 15.1196 9.6 15.9996C9.6 16.8796 8.888 17.5996 8 17.5996V20.7996C8 21.6796 8.72 22.3996 9.6 22.3996H22.4C23.28 22.3996 24 21.6796 24 20.7996V11.1996C24 10.3196 23.352 9.59961 22.552 9.59961ZM20.584 17.0396L13.496 18.9276L12.168 16.6236L12.912 16.4236L13.92 17.2156L15.832 16.7036L13.912 13.3756L15.032 13.0716L18.24 16.0636L20.192 15.5436C20.6 15.4316 21.024 15.6796 21.136 16.0876C21.24 16.4956 21 16.9196 20.584 17.0396Z" fill="white" />
                      </svg>
                    </span>{' '}
                    <span>Detail</span>
                  </h1>
                </div>

                <div className="modal-body">
                  {detailLoading ? (
                    <div style={{ padding: '40px', textAlign: 'center' }}>Loading…</div>
                  ) : (
                    <>
                      <div className="detail-section">
                        <h2 id="emp-name">
                          {detailEmp
                            ? [detailEmp.salutationDescGlobal, detailEmp.firstNameGlobal, detailEmp.lastNameGlobal]
                                .filter(Boolean).join(' ')
                            : ''}
                        </h2>
                        <div className="detail-row">
                          {(
                            [
                              ['Personnel',      detailEmp?.employeeNo],
                              ['DOT',            detailEmp?.terminateDate],
                              ['Function',       detailEmp?.departmentDescGlobal],
                              ['DOB',            detailEmp?.birthdate],
                              ['DOE',            detailEmp?.joinDate],
                              ['Age',            calcAge(detailEmp?.birthdate)],
                              ['Phone',          detailEmp?.mobileNumber],
                              ['Email',          detailEmp?.personalEmail],
                              ['Send Mail Date', detailSendMailDate],
                            ] as [string, string | undefined][]
                          ).map(([label, value]) => (
                            <div className="detail-group" key={label}>
                              <label>{label}</label>
                              <div className="desc">{value ?? '-'}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="detail-table">
                        <div className="label">Family Info</div>
                        <div className="table-warpper">
                          <div className="table-container">
                            <div className="table-head">
                              <div className="row">
                                <div>Title</div>
                                <div>Lastname</div>
                                <div>Middlename</div>
                                <div>Firstname</div>
                                <div>Date of Birth</div>
                                <div>Passenger</div>
                              </div>
                            </div>
                            <div className="table-body" id="familyTableBody">
                              {detailFamily.length === 0 ? (
                                <div style={{ padding: '16px' }}>No family data</div>
                              ) : (
                                detailFamily.map((item, i) => (
                                  <div className="row" key={i}>
                                    <div>{item.salutationDescGlobal ?? ''}</div>
                                    <div>{item.lastNameGlobal ?? ''}</div>
                                    <div>{item.middleName ?? ''}</div>
                                    <div>{item.firstNameGlobal ?? 'N/A'}</div>
                                    <div>{item.birthdate ?? ''}</div>
                                    <div>{item.familyCode ?? ''}</div>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="modal-footer">
                  <div className="container">
                    <div className="button-row justify-content-between align-items-center">
                      <div>
                        <div className="copy-notice">คัดลอกแล้ว</div>
                      </div>
                      <button type="button" className="primary button" onClick={() => setDetailOpen(false)}>
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={() => setDetailOpen(false)} />
        </>
      )}

      {/* ════ Confirm Send Email Modal ════ */}
      {confirmEmailOpen && (
        <>
          <div
            className="modal fade modal-container show"
            id="confirmSendEmail"
            tabIndex={-1}
            aria-labelledby="confirmSendEmail"
            style={{ display: 'block' }}
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title" id="confirmSendEmail">
                    <span>Confirmation</span>
                  </h1>
                </div>
                <div className="modal-body">
                  <br />
                  <p>
                    <span className="number">{selectedTxIds.length}</span> Email(s) will be sent after clicking Confirm
                  </p>
                  <br />
                  <div className="button-row justify-content-end">
                    <a
                      href="#"
                      className="button ghost"
                      onClick={(e) => { e.preventDefault(); setConfirmEmailOpen(false); }}
                    >
                      Close
                    </a>
                    <button
                      type="button"
                      className="btn btn-primary"
                      id="confirmSendEmailBtn"
                      onClick={handleSendEmail}
                      disabled={emailSending}
                    >
                      {emailSending ? 'Sending…' : 'Confirm'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={() => setConfirmEmailOpen(false)} />
        </>
      )}

      {/* ════ Select Date Modal ════ */}
      {dateModalOpen && (
        <>
          <form action={formAction} method="post" id="updateForm">
            <div
              className="modal fade modal-container show"
              id="selectDateModal"
              aria-labelledby="selectDateModal"
              style={{ display: 'block' }}
            >
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h1 className="modal-title" id="selectDateModal">
                      <span>Personnel No.<span id="modalPerNo">{dateModalPerNo}</span></span>
                    </h1>
                  </div>
                  <div className="modal-body">
                    <div className="input-group">
                      <label><span>Register Date</span></label>
                      <input
                        ref={datePickerRef}
                        type="text"
                        className="datepicker"
                        id="registerDate"
                        name="registerDate"
                        value={registerDateInput}
                        onChange={(e) => setRegisterDateInput(e.target.value)}
                        readOnly
                      />
                    </div>
                    <div className="button-row justify-content-center">
                      <a
                        href="#"
                        className="button ghost"
                        onClick={(e) => { e.preventDefault(); setDateModalOpen(false); }}
                      >
                        Close
                      </a>
                      <button type="submit" id="saveChanges" className="button secondary">
                        Save Change
                      </button>
                      <input type="hidden" name="perNo"      value={dateModalPerNo} />
                      <input type="hidden" name="txId"       value={dateModalTxId} />
                      <input type="hidden" name="updateType" value="update" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
          <div className="modal-backdrop fade show" onClick={() => setDateModalOpen(false)} />
        </>
      )}
    </>
  );
}