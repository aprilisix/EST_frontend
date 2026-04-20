// data/mockAnnouncements.ts
import { NewsItem } from "@/components/announcement/NewsTab"
import { CircularItem } from "@/components/announcement/CircularTab"
import { UserGuideItem } from "@/components/announcement/UserGuideTab"

export const mockNews: NewsItem[] = [
  {
    txId: "1",
    contentSubject: "System Maintenance",
    publishTimestamp: "10 MAR 2026",
    isNew: true,
    isPin: false,

    contentDetail: `
    The system will undergo scheduled maintenance.

    During this time the E-Staff Travel system may be temporarily unavailable.
    Please save your work and log out before the maintenance period.
    `,
  },

  {
    txId: "2",
    contentSubject: "New Leave System Available",
    publishTimestamp: "12 MAR 2026",
    isNew: true,
    isPin: true,

    contentDetail: `
    A new leave management system is now available for all employees.
    Please refer to the user guide for instructions.
    `,
  },
]

export const mockCircular: CircularItem[] = [
  {
    txId: "2",
    docNo: "HR-2026-001",
    contentSubject: "HR Policy Update",
    file1: "hr-policy.pdf",
    isNew: false,
    isPin: false,
  },
]

export const mockUserGuide: UserGuideItem[] = [
  {
    txId: "3",
    contentSubject: "How to use E-Ticket",
    publishTimestamp: "18 MAR 2026",
    file1: "myIDTravel_ChangePassword.pdf",
    isNew: false,
    isPin: false,
  },
]

// ==============================
// TYPES
// ==============================

export interface ConsentContent {
  thTitle: string;
  thDetails: string[];
  enTitle: string;
  enDetails: string[];
}

// ==============================
// CONSENT
// ==============================

export const mockConsent: ConsentContent = {
  thTitle: "โปรดทราบ",
  thDetails: [
    `การเดินทางด้วยบัตรโดยสารพนักงานจะต้องสำรองที่นั่ง หรือ List
ชื่อผู้เดินทาง ล่วงหน้าไม่ต่ำกว่า 12 ชั่วโมง ก่อนเวลาเครื่องออก
มิฉะนั้นท่านอาจถูกปฏิเสธการเดินทาง ทั้งนี้บริษัทฯ
ไม่อนุญาตให้ใช้ บัตรโดยสารพนักงานซ้ำซ้อนในเที่ยวบินเดียวกัน`,

    `การมีเจตนาใช้ บัตรโดยสารซ้ำซ้อนในเที่ยวบินเดียวกัน
ไม่ว่าด้วยวิธีการใดก็ตาม บริษัทฯ
จะพิจารณาระงับสิทธิบัตรโดยสารพนักงานในกรณีดังกล่าว`,
  ],

  enTitle: "Announcement",
  enDetails: [
    `Travelers holding staff tickets should make reservation at
least 12 hours before flight departure; otherwise, you may
be denied travel. Please be reminded that usage of different
types of tickets on the same flight is not allowed.`,

    `The intention to use different types of ticket on the same
flight will result in the suspension of staff ticket benefits`,
  ],
};

// ==============================
// ALERTS
// ==============================

export interface AlertItem {
  txId: string;
  contentSubject: string;
  contentDetail: string;
}

export const mockAlerts: AlertItem[] = [
  {
    txId: 'ALERT001',
    contentSubject: 'แจ้งข้อมูลสำคัญ',
    contentDetail:
      'ระบบจะปิดปรับปรุงในวันที่ 1 เมษายน 2568 เวลา 22:00 - 02:00 น. ขออภัยในความไม่สะดวก',
  },
  {
    txId: 'ALERT002',
    contentSubject: 'Important Notice',
    contentDetail:
      'Please ensure your profile information is up to date before the end of this month.',
  },
];