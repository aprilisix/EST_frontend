import ReportPageTitleWrapper from "@/components/reports/shared/ReportPageTitleWrapper"
import RequestRefundClientWrapper from "@/components/request-refund/RequestRefundClientWrapper"

export default function RequestRefundPage() {
  return (
    <main className="config-container">
      <div id="loading-container" />

      <ReportPageTitleWrapper
        breadcrumb="Report"
        title="Request Refund"
        exportActions={[
          {
            label: "Export as Excel",
            action: "export-excel",
            formId: "exportExcelForm",
            url: "#", // TODO: replace with real export URL
            filters: {},
          },
        ]}
      />

      <div className="container">
        <div className="card-container">
          <RequestRefundClientWrapper />
        </div>
      </div>
    </main>
  )
}