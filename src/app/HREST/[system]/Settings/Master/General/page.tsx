
import GeneralTableClient from "@/components/general/GeneralTableClient"

// Mock: ใน production ดึงจาก session / auth
const MOCK_IS_SUPER_ADMIN = true
const MOCK_CURRENT_USER = "admin01"

export default function GeneralPage() {
  const isSuperAdmin = MOCK_IS_SUPER_ADMIN
  const currentUser = MOCK_CURRENT_USER

  return (
    <main className="master-data-container master-data-general">
      {/* Page Title / Breadcrumb */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span>{" "}
              <span>
                <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
                    fill="#212529"
                  />
                </svg>
              </span>{" "}
              <span>Master Data</span>{" "}
              <span>
                <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
                    fill="#212529"
                  />
                </svg>
              </span>{" "}
              <span>General</span>
            </h5>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="card-container">
          <GeneralTableClient isSuperAdmin={isSuperAdmin} currentUser={currentUser} />
        </div>
      </div>
    </main>
  )
}