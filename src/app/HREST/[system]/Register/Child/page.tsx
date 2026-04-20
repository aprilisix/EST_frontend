// Server Component — Register Child index (index.jsp)
import Link from "next/link"
import {
  MOCK_SELECTED_CHILDREN, MOCK_PERNO,
  MOCK_MSG, MOCK_SHOW_SELECT_BTN, MOCK_SHOW_CHANGE_BTN,
} from "@/data/mockRegisterChild"

export default async function RegisterChildPage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  // TODO: fetch จาก backend
  const result          = MOCK_SELECTED_CHILDREN
  const msg             = MOCK_MSG
  const perno           = MOCK_PERNO
  const showSelectBtn   = MOCK_SHOW_SELECT_BTN
  const showChangeBtn   = MOCK_SHOW_CHANGE_BTN
  const formActionBase  = `/HREST/${system}/Register/Child`

  return (
    <main>
      <div className="page-title">
        <div className="container">
          <div><h5>Register Child</h5></div>
        </div>
      </div>

      <div className="container register-child-container">
        <div className="card-with-header-container">
          <div className="header">
            <span>Selected Child</span>
            <div>
              {showSelectBtn && (
                <Link href={`${formActionBase}/select?action=select`} className="button">
                  Select
                </Link>
              )}
            </div>
          </div>
          <div className="body">
            {msg && (
              <><div style={{ textAlign: "center" }}>{msg}</div><br /></>
            )}

            <div className="light-table-container container">
              <div className="light-table">
                {/* Head */}
                <div className="thead" style={{ textAlign: "center" }}>
                  <div className="row">
                    <div>SEQ</div>
                    <div>Name</div>
                    <div>TG ID</div>
                    <div>Date of Birth</div>
                    <div>Age</div>
                    <div>Alive</div>
                    <div>Reason</div>
                    <div />
                  </div>
                </div>

                {/* Body */}
                <div className="tbody" style={{ textAlign: "center" }}>
                  {result?.map((obj, i) => (
                    <div key={i} className="row">
                      <div>{obj.family_sequence}</div>
                      <div>{obj.first_name_global ?? "-"}&nbsp;{obj.last_name_global ?? "-"}</div>
                      <div>{obj.employee_no}</div>
                      <div>{obj.birthdate ?? "-"}</div>
                      <div>{obj.AGE}</div>
                      <div>{obj.alive_status}</div>
                      <div />
                      <div>
                        {obj.alive_status.toUpperCase() === "N" && showChangeBtn && (
                          <Link
                            className="button primary"
                            href={`${formActionBase}/select?action=edit&perNo=${perno}&famId=${obj.identification_number}`}
                          >
                            Change
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}