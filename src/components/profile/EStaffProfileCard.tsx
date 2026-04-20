import Link from "next/link"
import type { EStaffProfile } from "@/data/mockProfile"
import ProfileDetailItem from "./ProfileDetailItem"
import {
  PersonIcon, BuildingIcon, MobileIcon,
  PhoneIcon, EmailIcon, CalendarCheckIcon,
} from "./ProfileIcons"

interface Props {
  profile: EStaffProfile
  system:  string
}

export default function EStaffProfileCard({ profile, system }: Props) {
  return (
    <div className="container">
      <div className="card-container profile-detail-container">
        <div className="top-section">
          <div className="name">
            {profile.firstNameGlobal}&nbsp;{profile.lastNameGlobal}
          </div>
          <div className="button-row">
            {/* Change Password — E-Staff ไม่แสดง แค่ Ex-Staff/Ex-Square */}
          </div>
        </div>
        <div className="detail-section">
          <ProfileDetailItem icon={<PersonIcon />}        label="Personnel ID" value={profile.employeeNo} />
          <ProfileDetailItem icon={<BuildingIcon />}      label="Join Date"    value={profile.joinDate} />
          <ProfileDetailItem icon={<MobileIcon />}        label="Mobile"       value={profile.mobileNumber} />
          <ProfileDetailItem icon={<PhoneIcon />}         label="Phone"        value={profile.officePhoneNumber} />
          <ProfileDetailItem icon={<EmailIcon />}         label="Email"        value={profile.officeEmail} />
          <ProfileDetailItem icon={<CalendarCheckIcon />} label="Probation Date" value={profile.probationDate} />
        </div>
      </div>
    </div>
  )
}