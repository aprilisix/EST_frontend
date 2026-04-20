import EStaffProfileCard  from "@/components/profile/EStaffProfileCard"
import ExStaffProfileCard from "@/components/profile/ExStaffProfileCard"
import type { SystemType } from "@/data/mockProfile"
import {
  MOCK_ESTAFF_PROFILE,
  MOCK_EXSTAFF_PROFILE,
} from "@/data/mockProfile"

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  // TODO: fetch profile จาก backend ตาม system
  const isEStaff = system === "E-Staff"

  return (
    <main>
      <div className="page-title">
        <div className="container">
          <div>
            <h5>Profile</h5>
          </div>
        </div>
      </div>

      {isEStaff ? (
        <EStaffProfileCard
          profile={MOCK_ESTAFF_PROFILE}
          system={system}
        />
      ) : (
        <ExStaffProfileCard
          profile={MOCK_EXSTAFF_PROFILE}
          system={system as SystemType}
        />
      )}
    </main>
  )
}