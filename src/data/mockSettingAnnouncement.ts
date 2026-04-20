import type { ContentPublishModel } from '@/types/settingAnnouncement'

// ─── News ────────────────────────────────────────────────────────────────────
export const mockNewsSettings: ContentPublishModel[] = [
  {
    txId: 'N001',
    contentSubject: 'System Maintenance Notice',
    contentDetail: 'The system will undergo scheduled maintenance on April 1, 2025.',
    publishTimestamp: '01/03/2025',
    closedTimestamp: '30/04/2025',
    activeStatus: 'Y',
    isNew: 'Y',
    isPin: 'Y',
    cover: '',
    file1: 'maintenance.pdf', fileLabel1: 'Maintenance Plan',
    file2: '', fileLabel2: '',
    file3: '', fileLabel3: '',
    file4: '', fileLabel4: '',
    file5: '', fileLabel5: '',
  },
  {
    txId: 'N002',
    contentSubject: 'New Leave System Available',
    contentDetail: 'A new leave management system is now available for all employees.',
    publishTimestamp: '12/03/2025',
    closedTimestamp: '31/05/2025',
    activeStatus: 'Y',
    isNew: 'Y',
    isPin: 'N',
    cover: '',
    file1: '', fileLabel1: '',
    file2: '', fileLabel2: '',
    file3: '', fileLabel3: '',
    file4: '', fileLabel4: '',
    file5: '', fileLabel5: '',
  },
  {
    txId: 'N003',
    contentSubject: 'Holiday Schedule 2025',
    contentDetail: 'Please review the updated holiday schedule for 2025.',
    publishTimestamp: '01/01/2025',
    closedTimestamp: '31/12/2025',
    activeStatus: 'N',
    isNew: 'N',
    isPin: 'N',
    cover: '',
    file1: 'holiday-2025.pdf', fileLabel1: 'Holiday Schedule',
    file2: '', fileLabel2: '',
    file3: '', fileLabel3: '',
    file4: '', fileLabel4: '',
    file5: '', fileLabel5: '',
  },
]

// ─── Circular ────────────────────────────────────────────────────────────────
export const mockCircularSettings: ContentPublishModel[] = [
  {
    txId: 'C001',
    docNo: 'HR-2025-001',
    contentSubject: 'HR Policy Update — Remote Work',
    publishTimestamp: '01/02/2025',
    closedTimestamp: '31/12/2025',
    activeStatus: 'Y',
    isNew: 'Y',
    isPin: 'N',
    file1: 'hr-policy-remote.pdf',
  },
  {
    txId: 'C002',
    docNo: 'OPS-2025-003',
    contentSubject: 'Flight Operation Circular Q1',
    publishTimestamp: '15/01/2025',
    closedTimestamp: '31/03/2025',
    activeStatus: 'N',
    isNew: 'N',
    isPin: 'N',
    file1: 'ops-q1.pdf',
  },
]

// ─── User Guide ───────────────────────────────────────────────────────────────
export const mockUserGuideSettings: ContentPublishModel[] = [
  {
    txId: 'UG001',
    contentSubject: 'How to use E-Ticket system',
    publishTimestamp: '18/03/2025',
    closedTimestamp: '31/12/2025',
    activeStatus: 'Y',
    isNew: 'Y',
    isPin: 'Y',
    file1: 'e-ticket-guide.pdf',
  },
  {
    txId: 'UG002',
    contentSubject: 'myIDTravel Change Password Guide',
    publishTimestamp: '01/01/2025',
    closedTimestamp: '',
    activeStatus: 'Y',
    isNew: 'N',
    isPin: 'N',
    file1: 'myIDTravel_ChangePassword.pdf',
  },
]

// ─── Alert ───────────────────────────────────────────────────────────────────
export const mockAlertSettings: ContentPublishModel[] = [
  {
    txId: 'A001',
    contentSubject: 'แจ้งข้อมูลสำคัญเรื่องระบบ',
    contentDetail: 'ระบบจะปิดปรับปรุงในวันที่ 1 เมษายน 2568 เวลา 22:00 - 02:00 น.',
    publishTimestamp: '01/03/2025 09:00',
    closedTimestamp: '30/04/2025 23:59',
    activeStatus: 'Y',
    publishedSystem: 'ALL',
    isNew: 'N',
    isPin: 'N',
  },
  {
    txId: 'A002',
    contentSubject: 'Important Notice — Profile Update',
    contentDetail: 'Please ensure your profile information is up to date before the end of this month.',
    publishTimestamp: '15/03/2025 08:00',
    closedTimestamp: '31/03/2025 23:59',
    activeStatus: 'N',
    publishedSystem: 'estaff',
    isNew: 'N',
    isPin: 'N',
  },
]