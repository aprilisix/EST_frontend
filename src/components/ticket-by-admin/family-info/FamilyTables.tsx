import Link from "next/link"
import type { FamilyInfoMember, CompanionMember } from "@/data/mockFamilyInfo"
import { FAMILY_CODE_LABELS } from "@/data/mockFamilyInfo"

// ─── Edit icon (shared) ───────────────────────────────────────────────────────
const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.502 1.94039C15.5954 2.03412 15.6479 2.16106 15.6479 2.29339C15.6479 2.42573 15.5954 2.55267 15.502 2.64639L14.459 3.69039L12.459 1.69039L13.502 0.646393C13.5958 0.552658 13.7229 0.5 13.8555 0.5C13.9881 0.5 14.1152 0.552658 14.209 0.646393L15.502 1.93939V1.94039ZM13.752 4.39639L11.752 2.39639L4.939 9.21039C4.88396 9.26542 4.84253 9.33253 4.818 9.40639L4.013 11.8204C3.9984 11.8644 3.99633 11.9116 4.00701 11.9567C4.0177 12.0018 4.04072 12.0431 4.07351 12.0759C4.10629 12.1087 4.14755 12.1317 4.19267 12.1424C4.23779 12.1531 4.28499 12.151 4.329 12.1364L6.743 11.3314C6.81676 11.3072 6.88387 11.2661 6.939 11.2114L13.752 4.39639Z" fill="#6F5B90" />
    <path fillRule="evenodd" clipRule="evenodd" d="M1 13.5004C1 13.8982 1.15804 14.2797 1.43934 14.5611C1.72064 14.8424 2.10218 15.0004 2.5 15.0004H13.5C13.8978 15.0004 14.2794 14.8424 14.5607 14.5611C14.842 14.2797 15 13.8982 15 13.5004V7.50039C15 7.36778 14.9473 7.24061 14.8536 7.14684C14.7598 7.05307 14.6326 7.00039 14.5 7.00039C14.3674 7.00039 14.2402 7.05307 14.1464 7.14684C14.0527 7.24061 14 7.36778 14 7.50039V13.5004C14 13.633 13.9473 13.7602 13.8536 13.8539C13.7598 13.9477 13.6326 14.0004 13.5 14.0004H2.5C2.36739 14.0004 2.24021 13.9477 2.14645 13.8539C2.05268 13.7602 2 13.633 2 13.5004V2.50039C2 2.36778 2.05268 2.24061 2.14645 2.14684C2.24021 2.05307 2.36739 2.00039 2.5 2.00039H9C9.13261 2.00039 9.25979 1.94771 9.35355 1.85395C9.44732 1.76018 9.5 1.633 9.5 1.50039C9.5 1.36779 9.44732 1.24061 9.35355 1.14684C9.25979 1.05307 9.13261 1.00039 9 1.00039H2.5C2.10218 1.00039 1.72064 1.15843 1.43934 1.43973C1.15804 1.72104 1 2.10257 1 2.50039V13.5004Z" fill="#6F5B90" />
  </svg>
)

// ─── CheckMark icon (children hasMatch) ──────────────────────────────────────
const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#check_clip)">
      <rect width="16" height="16" fill="white" fillOpacity="0.01" />
      <path d="M16 7.99902C16 10.1208 15.1571 12.1556 13.6569 13.6559C12.1566 15.1562 10.1217 15.999 8 15.999C5.87827 15.999 3.84344 15.1562 2.34315 13.6559C0.842855 12.1556 0 10.1208 0 7.99902C0 5.87729 0.842855 3.84246 2.34315 2.34217C3.84344 0.841878 5.87827 -0.000976562 8 -0.000976562C10.1217 -0.000976562 12.1566 0.841878 13.6569 2.34217C15.1571 3.84246 16 5.87729 16 7.99902ZM12.03 4.96902C11.9586 4.89784 11.8735 4.8418 11.7799 4.80424C11.6863 4.76668 11.5861 4.74838 11.4853 4.75044C11.3845 4.75249 11.2851 4.77485 11.1932 4.81619C11.1012 4.85753 11.0185 4.91699 10.95 4.99102L7.477 9.41602L5.384 7.32202C5.24183 7.18954 5.05378 7.11742 4.85948 7.12085C4.66518 7.12428 4.47979 7.20299 4.34238 7.3404C4.20497 7.47781 4.12625 7.6632 4.12283 7.8575C4.1194 8.0518 4.19152 8.23985 4.324 8.38202L6.97 11.029C7.04128 11.1002 7.12616 11.1562 7.21958 11.1939C7.313 11.2315 7.41305 11.2499 7.51375 11.2481C7.61444 11.2462 7.71374 11.2241 7.8057 11.183C7.89766 11.1419 7.9804 11.0828 8.049 11.009L12.041 6.01902C12.1771 5.87752 12.2523 5.6883 12.2504 5.49198C12.2485 5.29566 12.1698 5.10791 12.031 4.96902H12.03Z" fill="#0F5132" />
    </g>
    <defs><clipPath id="check_clip"><rect width="16" height="16" fill="white" /></clipPath></defs>
  </svg>
)

function fullName(m: FamilyInfoMember) {
  return [m.salutationDescGlobal, m.firstNameGlobal, m.middleNameGlobal || "", m.lastNameGlobal]
    .filter(Boolean).join(" ")
}

function editCell(m: FamilyInfoMember, isExStaff: boolean, canEdit: boolean, system: string) {
  if (!isExStaff || !canEdit) return <div />
  return (
    <div>
      <Link href={`/HREST/${system}/Settings/Master/TicketByAdmin/StaffFamily?txid=${m.txid}&action=edit`}>
        <EditIcon />
      </Link>
    </div>
  )
}

interface TableProps {
  members: FamilyInfoMember[]
  isExStaff: boolean
  canEdit: boolean
  system: string
}

// ─── Spouse Table ─────────────────────────────────────────────────────────────
export function SpouseTable({ members, isExStaff, canEdit, system }: TableProps) {
  const rows = members.filter((m) => m.familyCode === "SPOUSE")
  if (!rows.length) return null
  return (
    <div className="table-wrapper spouse_">
      <div className="table-container">
        <div className="table-epic">Spouse</div>
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>Action</div><div>Seq No.</div><div>Name EN</div>
              <div>D.O.B</div><div>D.O.D</div><div>Age</div>
              <div>Marriage Date</div><div>Divorced Date</div>
              <div>TG ID</div><div>Citizen ID</div><div>Passport No.</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {rows.map((m) => (
              <div key={m.txid} className="row">
                {editCell(m, isExStaff, canEdit, system)}
                <div>{m.familySequence}</div>
                <div>{fullName(m)}</div>
                <div>{m.birthdate || "-"}</div>
                <div>{m.deathdate || "-"}</div>
                <div>{m.age}</div>
                <div>{m.marriageDate || "-"}</div>
                <div>{m.divorcedDate || "-"}</div>
                <div>{m.isEmp ? m.employeeNo : ""}</div>
                <div>{m.identificationNumber || "-"}</div>
                <div>{m.passportNo || "-"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Children Table ───────────────────────────────────────────────────────────
export function ChildrenTable({ members, isExStaff, canEdit, system }: TableProps) {
  const rows = members.filter((m) => m.familyCode === "C" || m.familyCode === "CD")
  if (!rows.length) return null
  return (
    <div className="table-wrapper chil-dren">
      <div className="table-container">
        <div className="table-epic">Children</div>
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div></div><div>บุตรที่ถูกเลือก</div><div>Seq No.</div>
              <div>Name EN</div><div>D.O.B</div><div>D.O.D</div><div>Age</div>
              <div>Sex</div><div>Marital Status</div>
              <div>TG ID</div><div>Citizen ID</div><div>Passport No.</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {rows.map((m) => (
              <div key={m.txid} className="row">
                {editCell(m, isExStaff, canEdit, system)}
                <div>{m.hasMatch ? <CheckIcon /> : null}</div>
                <div>{m.familySequence}</div>
                <div>{fullName(m)}</div>
                <div>{m.birthdate || "-"}</div>
                <div>{m.deathdate || "-"}</div>
                <div>{m.age}</div>
                <div>{m.genderCode}</div>
                <div>{m.maritalDescGlobal || "-"}</div>
                <div>{m.isEmp ? m.employeeNo : ""}</div>
                <div>{m.identificationNumber || "-"}</div>
                <div>{m.passportNo || "-"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Father/Mother Table ──────────────────────────────────────────────────────
export function FatherMotherTable({ members, isExStaff, canEdit, system }: TableProps) {
  const rows = members.filter((m) => m.familyCode === "FE" || m.familyCode === "ME")
  if (!rows.length) return null
  return (
    <div className="table-wrapper father-mother">
      <div className="table-container">
        <div className="table-epic">Father/Mother</div>
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div></div><div>Family Type</div><div>Name EN</div>
              <div>TG ID</div><div>Alive Status</div>
              <div>Citizen ID</div><div>Passport No.</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {rows.map((m) => (
              <div key={m.txid} className="row">
                {editCell(m, isExStaff, canEdit, system)}
                <div>{FAMILY_CODE_LABELS[m.familyCode] ?? m.familyCode}</div>
                <div>{fullName(m)}</div>
                <div>{m.isEmp ? m.employeeNo : ""}</div>
                <div>{m.aliveStatus}</div>
                <div>{m.identificationNumber || "-"}</div>
                <div>{m.passportNo || "-"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Companion Table (E-Staff only) ──────────────────────────────────────────
export function CompanionTable({ companions }: { companions: CompanionMember[] }) {
  if (!companions.length) return null
  return (
    <div className="table-wrapper companion_">
      <div className="table-container">
        <div className="table-epic">Companion</div>
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>Name EN</div><div>Registered Date</div><div>Expired Date</div>
              <div>Citizen ID</div><div>Passport No.</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {companions.map((c, i) => (
              <div key={i} className="row">
                <div>{[c.title, c.firstname, c.middlename || "", c.lastname].filter(Boolean).join(" ")}</div>
                <div>{c.approvedTimestamp || "-"}</div>
                <div>{c.expireDate || "-"}</div>
                <div>{c.citizenId || "-"}</div>
                <div>{c.passportNo || "-"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}