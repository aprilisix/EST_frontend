import { TERMINATE_REASON_CODES } from "@/data/mockStaffFamily"
import { type SectionProps } from "./types"

export function EmploymentInformationSection({ form, set }: SectionProps) {
    return (
        <div className="section emp-employment">
            <h2>ข้อมูลการทำงาน / Employment Information</h2>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="department_code" className="required">รหัสแผนก / Department Code</label>
                    <input type="text" id="department_code" name="DEPARTMENT_CODE" required
                        style={{ textTransform: "uppercase" }} value={form.departmentCode}
                        onChange={(e) => set("departmentCode", e.target.value.toUpperCase())} />
                    <div className="error-message">กรุณากรอกรหัสแผนก</div>
                </div>
                <div className="form-group">
                    <label htmlFor="department_desc_local">ชื่อแผนก (ภาษาไทย)</label>
                    <input type="text" id="department_desc_local" name="DEPARTMENT_DESC_LOCAL"
                        value={form.departmentDescLocal}
                        onChange={(e) => set("departmentDescLocal", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="department_desc_global" className="required">Department (English)</label>
                    <input type="text" id="department_desc_global" name="DEPARTMENT_DESC_GLOBAL" required
                        style={{ textTransform: "uppercase" }} value={form.departmentDescGlobal}
                        onChange={(e) => set("departmentDescGlobal", e.target.value.toUpperCase())} />
                    <div className="error-message">กรุณากรอกชื่อแผนก</div>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="position_code" className="required">รหัสตำแหน่ง / Position Code</label>
                    <input type="text" id="position_code" name="POSITION_CODE" required
                        style={{ textTransform: "uppercase" }} value={form.positionCode}
                        onChange={(e) => set("positionCode", e.target.value.toUpperCase())} />
                    <div className="error-message">กรุณากรอกรหัสตำแหน่ง</div>
                </div>
                <div className="form-group">
                    <label htmlFor="position_desc_local">ตำแหน่ง (ภาษาไทย)</label>
                    <input type="text" id="position_desc_local" name="POSITION_DESC_LOCAL"
                        value={form.positionDescLocal}
                        onChange={(e) => set("positionDescLocal", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="position_desc_global">Position (English)</label>
                    <input type="text" id="position_desc_global" name="POSITION_DESC_GLOBAL"
                        style={{ textTransform: "uppercase" }} value={form.positionDescGlobal}
                        onChange={(e) => set("positionDescGlobal", e.target.value.toUpperCase())} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="grade_code" className="required">รหัสระดับ / Grade Code</label>
                    <input type="text" id="grade_code" name="GRADE_CODE" required
                        value={form.gradeCode} onChange={(e) => set("gradeCode", e.target.value)} />
                    <div className="error-message">กรุณากรอก Grade Code</div>
                </div>
                <div className="form-group">
                    <label htmlFor="grade_desc">คำอธิบายระดับ / Grade Description</label>
                    <input type="text" id="grade_desc" name="GRADE_DESC"
                        value={form.gradeDesc} onChange={(e) => set("gradeDesc", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="work_location_code" className="required">รหัสสถานที่ทำงาน / Work Location Code</label>
                    <input type="text" id="work_location_code" name="WORK_LOCATION_CODE" required
                        style={{ textTransform: "uppercase" }} value={form.workLocationCode}
                        onChange={(e) => set("workLocationCode", e.target.value.toUpperCase())} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="work_location_desc">สถานที่ทำงาน / Work Location</label>
                    <input type="text" id="work_location_desc" name="WORK_LOCATION_DESC"
                        value={form.workLocationDesc}
                        onChange={(e) => set("workLocationDesc", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="join_date" className="required">วันที่เริ่มงาน / Join Date</label>
                    <input type="text" id="join_date" name="JOIN_DATE" placeholder="dd/mm/yyyy"
                        value={form.hireDate} onChange={(e) => set("hireDate", e.target.value)} />
                    <div className="error-message">กรุณากรอกวันที่</div>
                </div>
                <div className="form-group">
                    <label htmlFor="confirm_probation_date">วันที่ผ่านทดลองงาน / Probation Confirm Date</label>
                    <input type="text" id="confirm_probation_date" name="CONFIRM_PROBATION_DATE" placeholder="dd/mm/yyyy"
                        value={form.confirmProbationDate}
                        onChange={(e) => set("confirmProbationDate", e.target.value)} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="terminate_date" className="required">วันที่ออกจากงาน / Terminate Date</label>
                    <input type="text" id="terminate_date" name="TERMINATE_DATE" placeholder="dd/mm/yyyy"
                        value={form.terminateDate} onChange={(e) => set("terminateDate", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="terminate_reason_code" className="required">รหัสเหตุผลการออก / Terminate Reason Code</label>
                    <select id="terminate_reason_code" name="TERMINATE_REASON_CODE"
                        value={form.terminateReasonCode}
                        onChange={(e) => set("terminateReasonCode", e.target.value)}>
                        <option value="">-- เลือก --</option>
                        {TERMINATE_REASON_CODES.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="terminate_reason_desc_local">เหตุผลการออก (ภาษาไทย)</label>
                    <input type="text" id="terminate_reason_desc_local" name="TERMINATE_REASON_DESC_LOCAL"
                        readOnly value={form.terminateReasonDescLocal} />
                </div>
                <div className="form-group">
                    <label htmlFor="terminate_reason_desc_global">Terminate Reason (English)</label>
                    <input type="text" id="terminate_reason_desc_global" name="TERMINATE_REASON_DESC_GLOBAL"
                        readOnly value={form.terminateReasonDescGlobal} />
                </div>
            </div>
        </div>
    )
}