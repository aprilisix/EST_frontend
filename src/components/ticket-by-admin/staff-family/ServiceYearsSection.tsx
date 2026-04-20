import { type SectionProps } from "./types"

export function ServiceYearsSection({ form, set }: SectionProps) {
    return (
        <div className="section emp-yos">
            <h2>อายุงาน / Service Years</h2>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="service_year_ymd">อายุงาน (ปี-เดือน-วัน)</label>
                    <input type="text" id="service_year_ymd" name="SERVICE_YEAR_YMD"
                        placeholder="YY-MM-DD" maxLength={8}
                        value={form.serviceYearYmd} onChange={(e) => set("serviceYearYmd", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="service_year_desc_local">คำอธิบายอายุงาน (ภาษาไทย)</label>
                    <input type="text" id="service_year_desc_local" name="SERVICE_YEAR_DESC_LOCAL"
                        readOnly value={form.serviceYearDescLocal} />
                </div>
                <div className="form-group">
                    <label htmlFor="service_year_desc_global">Service Year Description (English)</label>
                    <input type="text" id="service_year_desc_global" name="SERVICE_YEAR_DESC_GLOBAL"
                        readOnly value={form.serviceYearDescGlobal} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="service_year_deduct_ymd">อายุงานหักลบ (ปี-เดือน-วัน)</label>
                    <input type="text" id="service_year_deduct_ymd" name="SERVICE_YEAR_DEDUCT_YMD"
                        placeholder="YY-MM-DD" maxLength={8}
                        value={form.serviceYearDeductYmd}
                        onChange={(e) => set("serviceYearDeductYmd", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="service_year_deduct_desc_local">คำอธิบายอายุงานหักลบ (ภาษาไทย)</label>
                    <input type="text" id="service_year_deduct_desc_local" name="SERVICE_YEAR_DEDUCT_DESC_LOCAL"
                        readOnly value={form.serviceYearDeductDescLocal} />
                </div>
                <div className="form-group">
                    <label htmlFor="service_year_deduct_desc_global">Service Year Deduct Description (English)</label>
                    <input type="text" id="service_year_deduct_desc_global" name="SERVICE_YEAR_DEDUCT_DESC_GLOBAL"
                        readOnly value={form.serviceYearDeductDescGlobal} />
                </div>
            </div>
        </div>
    )
}