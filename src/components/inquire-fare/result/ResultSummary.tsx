// Server Component
import PriceDetail from "@/components/inquire-fare/result/PriceDetail"
import ResultTable from "@/components/inquire-fare/result/ResultTable"
import TaxModal from "@/components/inquire-fare/result/TaxModal"
import type { InquireFareResultData } from "@/data/mockInquireFareResult"

export default function ResultSummary({ data }: { data: InquireFareResultData }) {
  return (
    <>
      <div className="card-container inquire-fare-summary">
        <PriceDetail monetaryDetails={data.monetaryDetails} />
        <ResultTable displays={data.displays} />
        <div className="ps-text">
          *หมายเหตุ ราคาบัตรโดยสาร และภาษี ที่ผลเป็นเงินบาทตามที่แสดง
          อาจมีการคลาดเคลื่อนในการคำนวณเทียบอัตราแลกเปลี่ยน
          ตามวันเวลาที่ออกบัตรโดยสาร ซึ่งผลจากการคำนวณที่ได้มีความผิดพลาด
          +/- 5% ของราคาบัตรโดยสาร
        </div>
      </div>
      <TaxModal taxDetails={data.taxDetails} totalTax={data.totalTax} />
    </>
  )
}