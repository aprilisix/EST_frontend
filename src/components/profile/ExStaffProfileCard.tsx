import Link from "next/link"
import type { ExStaffProfile, SystemType } from "@/data/mockProfile"
import ProfileDetailItem from "./ProfileDetailItem"
import {
  PersonIcon, BuildingIcon, MobileIcon,
  PhoneIcon, EmailIcon, CalendarCheckIcon,
} from "./ProfileIcons"

interface Props {
  profile: ExStaffProfile
  system:  SystemType
}

export default function ExStaffProfileCard({ profile, system }: Props) {
  const isExSquare = system === "Ex-Square"
  const isExStaff  = system === "Ex-Staff"

  return (
    <div className="container">
      <div className="card-container profile-detail-container">
        <div className="top-section">
          <div className="name">
            {profile.firstNameGlobal}&nbsp;{profile.lastNameGlobal}
          </div>
          <div className="button-row">
            {/* Change Password — Ex-Staff และ Ex-Square เท่านั้น */}
            {(isExStaff || isExSquare) && (
              <Link
                href={`/HREST/${system}/ChangePassword`}
                className="button primary"
              >
                Change Password
              </Link>
            )}

            {/* Back — Ex-Square เท่านั้น */}
            {isExSquare && (
              <Link
                href={`/HREST/${system}/Portal`}
                className="button ghost"
              >
                Back
              </Link>
            )}
          </div>
        </div>
        <div className="detail-section">
          <ProfileDetailItem icon={<PersonIcon />}        label="Personnel ID"      value={profile.employeeNo} />
          <ProfileDetailItem icon={<BuildingIcon />}      label="Join Date"         value={profile.joinDate} />
          <ProfileDetailItem icon={<MobileIcon />}        label="Mobile"            value={profile.mobileNumber} />
          <ProfileDetailItem icon={<PhoneIcon />}         label="Phone"             value={profile.officePhoneNumber} />
          <ProfileDetailItem icon={<EmailIcon />}         label="Email"             value={profile.personalEmail} />
          <ProfileDetailItem icon={<CalendarCheckIcon />} label="Probation Date"    value={profile.probationDate} />
          <ProfileDetailItem icon={<CalendarCheckIcon />} label="Termination Date"  value={profile.terminateDate} />
        </div>
      </div>
    </div>
  )
}