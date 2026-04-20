'use client';

import { useState } from 'react';
import type { StrHistoryModel } from '@/types/report-types';

interface StrReportTableClientProps {
  data: StrHistoryModel[];
}

export default function StrReportTableClient({ data }: StrReportTableClientProps) {
  const [ticketDetailOpen, setTicketDetailOpen] = useState(false);
  const [ticketDetailContent, setTicketDetailContent] = useState<string>('');

  const handlePNRClick = async (pnr: string, perNo: string) => {
    // In real app: call API to get PNR detail
    setTicketDetailContent(`PNR: ${pnr} | Pers No: ${perNo}`);
    setTicketDetailOpen(true);
  };

  const handleTicketNoClick = async (ticketNo: string, perNo: string) => {
    setTicketDetailContent(`Ticket No: ${ticketNo} | Pers No: ${perNo}`);
    setTicketDetailOpen(true);
  };

  const getFamilyCodeLabel = (code: string) => {
    const map: Record<string, string> = {
      EMP: 'Employee',
      SPO: 'Spouse',
      DEP: 'Dependent',
      PAR: 'Parent',
      SIB: 'Sibling',
    };
    return map[code?.trim()] ?? code;
  };

  const getStrStatusLabel = (status: string) => {
    const map: Record<string, string> = {
      A: 'Active',
      C: 'Cancelled',
      P: 'Pending',
      X: 'Expired',
    };
    return map[status?.trim()] ?? status;
  };

  const toTwoDigitLevel = (level: string) =>
    level?.trim() ? level.trim().padStart(2, '0') : '';

  const combineTicketType = (ticketType?: string, entitlementClass?: string) => {
    if (!ticketType) return '';
    const t = ticketType.trim();
    if (t.startsWith('Z')) return t.substring(0, 4) + (entitlementClass ?? '');
    return t + (entitlementClass ?? '');
  };

  const headers = [
    'Employee number', 'Family Code', 'Title',
    'First Name (English)', 'Middle Name (English)', 'Last Name (English)',
    "Passenger's Age", 'PNR', 'Issue date', 'Sector', 'Zone', 'Deduct Zone',
    'Ticket Type', 'Ticket subtype', 'Payment type', 'Ticket number', 'STR Number',
    'Function', 'Position name', 'Level', 'Requested routing', 'Ticket fare',
    'STR Status', 'Cancel date', 'Family Seq.No.', 'Flight No.', 'Flight Date',
    'Year of right', 'Deduct right', 'Refund/Void date', 'Refund/Void',
    'Ticket Sequence', 'Termination Date', 'Termination Code',
    "Employee's Age", 'YOS', 'Created by', 'Requested by',
  ];

  return (
    <>
      {/* Table */}
      <div className="table-wrapper">
        <div className="table-container">
          <div className="table-head">
            <div className="container">
              <div className="row">
                {headers.map((h) => (
                  <div key={h}>{h}</div>
                ))}
              </div>
            </div>
          </div>

          {/* BODY  */}
          <div className="table-body">
            <div className="container">
              {data.length === 0 ? (
                <div style={{ width: '100%', textAlign: 'left', padding: '20px' }}>
                  No Ticket Data
                </div>
              ) : (
                data.map((result, idx) => (
                  <div className="row" key={idx}>
                    <div>{result.perNo}</div>
                    <div>{getFamilyCodeLabel(result.familyCode)}</div>
                    <div>{result.title ?? ''}</div>
                    <div>{result.firstName ?? ''}</div>
                    <div>{result.middleName ?? ''}</div>
                    <div>{result.lastName ?? ''}</div>
                    <div>{result.age ?? ''}</div>
                    {/* PNR — clickable */}
                    <div
                      className="ticket-number-detail-action"
                      style={{ textDecoration: 'underline', cursor: 'pointer' }}
                      onClick={() =>
                        handlePNRClick(result.pnr ?? '', result.perNo)
                      }
                    >
                      {result.pnr ?? ''}
                    </div>
                    <div>{result.requestedDate ?? ''}</div>
                    <div>{result.sector ?? ''}</div>
                    <div>{result.routingZone ?? ''}</div>
                    <div>{result.deductZone ?? ''}</div>
                    <div>
                      {combineTicketType(result.ticketType, result.entitlementClass)}
                    </div>
                    <div>{result.ticketSubType ?? ''}</div>
                    <div>{result.paymentType ?? ''}</div>
                    {/* Ticket number — clickable */}
                    <div
                      className="ticket-number-detail-action"
                      style={{ textDecoration: 'underline', cursor: 'pointer' }}
                      onClick={() =>
                        handleTicketNoClick(result.ticketNo ?? '', result.perNo)
                      }
                    >
                      {result.ticketNo ?? ''}
                    </div>
                    <div>{result.strNo ?? ''}</div>
                    <div>{result.functionName ?? ''}</div>
                    <div>{result.positionName ?? ''}</div>
                    {/* format level */}
                    <div>{toTwoDigitLevel(result.empLevel ?? '')}</div>
                    <div>{result.routing ?? ''}</div>

                    {/* format number */}
                    <div>
                      {result.ticketFare != null
                        ? result.ticketFare.toLocaleString('th-TH', {
                            minimumFractionDigits: 2,
                          })
                        : ''}
                    </div>
                    {/* map status */}
                    <div>{getStrStatusLabel(result.strStatus ?? '')}</div>
                    <div>{result.strCancelDate ?? ''}</div>
                    <div>{result.familySequence ?? ''}</div>
                    <div>{result.flightNo ?? ''}</div>
                    <div>{result.flightDate ?? ''}</div>
                    <div>{result.rightOfYear ?? ''}</div>
                    <div>{result.deductRight ?? ''}</div>
                    <div>
                      {['R', 'V', 'M'].includes(result.couponStatus ?? '')
                        ? result.couponTimestamp ?? ''
                        : ''}
                    </div>
                    <div>
                      {['R', 'V', 'M'].includes(result.couponStatus ?? '')
                        ? result.couponStatus
                        : ''}
                    </div>
                    <div>{result.segmentNumber ?? ''}</div>
                    <div>{result.terminateDate ?? ''}</div>
                    <div>{result.terminateCode ?? ''}</div>
                    <div>{result.empAge ?? ''}</div>
                    <div>{result.empYos ?? ''}</div>
                    <div>{result.createdBy ?? ''}</div>
                    <div>{result.requestedBy ?? ''}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Detail Modal */}
      {ticketDetailOpen && (
        <div
          className="modal fade modal-container show"
          style={{ display: 'block' }}
          tabIndex={-1}
          aria-hidden={!ticketDetailOpen}
        >
          <div className="modal-dialog modal-ticket-numbet-detail">
            <div className="modal-content">
              <div className="modal-body">
                <div className="container">
                  <div
                    id="container-ticket-number-detail"
                    style={{ overflowX: 'auto', whiteSpace: 'nowrap' }}
                  >
                    {ticketDetailContent}
                  </div>
                </div>
              </div>

              {/* footer */}
              <div className="modal-footer">
                <div className="container">
                  <div className="button-row justify-content-end">
                    <button
                      className="primary button"
                      onClick={() => setTicketDetailOpen(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* backdrop */}
      {ticketDetailOpen && (
        <div
          className="modal-backdrop fade show"
          onClick={() => setTicketDetailOpen(false)}
        />
      )}
    </>
  );
}