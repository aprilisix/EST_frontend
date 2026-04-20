import { FAMILY_CODES, MARITAL_CODES } from "@/data/mockStaffFamily"
import { type SectionProps } from "./types"

export function FamilyInformationSection({ form, set }: SectionProps) {
    return (
        <div className="section">
            <h2>ข้อมูลครอบครัว / Family Information</h2>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="family_code">รหัสครอบครัว / Family Code</label>
                    <select id="family_code" name="FAMILY_CODE" value={form.familyCode}
                        onChange={(e) => set("familyCode", e.target.value)}>
                        {FAMILY_CODES.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="family_sequence">ลำดับครอบครัว / Family Sequence</label>
                    <input type="number" id="family_sequence" name="FAMILY_SEQUENCE" min="1"
                        value={form.familySequence} onChange={(e) => set("familySequence", e.target.value)} />
                </div>

                <div className="form-group">
                    <label htmlFor="marital_code">รหัสสถานภาพสมรส / Marital Status Code</label>
                    <select id="marital_code" name="MARITAL_CODE" value={form.maritalCode}
                        onChange={(e) => set("maritalCode", e.target.value)}>
                        <option value="">-- เลือก --</option>
                        {MARITAL_CODES.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="marital_desc_local">สถานภาพสมรส (ภาษาไทย)</label>
                    <input type="text" id="marital_desc_local" name="MARITAL_DESC_LOCAL"
                        value={form.maritalDescLocal} readOnly />
                </div>
                <div className="form-group">
                    <label htmlFor="marital_desc_global">Marital Status (English)</label>
                    <input type="text" id="marital_desc_global" name="MARITAL_DESC_GLOBAL"
                        value={form.maritalDescGlobal} readOnly />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="marriage_date">วันแต่งงาน / Marriage Date</label>
                    <input type="text" id="marriage_date" name="MARRIAGE_DATE" placeholder="dd/mm/yyyy"
                        value={form.marriageDate} onChange={(e) => set("marriageDate", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="divorced_date">วันหย่าร้าง / Divorced Date</label>
                    <input type="text" id="divorced_date" name="DIVORCED_DATE" placeholder="dd/mm/yyyy"
                        value={form.divorcedDate} onChange={(e) => set("divorcedDate", e.target.value)} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="alive_status">สถานะมีชีวิต / Alive Status</label>
                    <select id="alive_status" name="ALIVE_STATUS" value={form.aliveStatus}
                        onChange={(e) => set("aliveStatus", e.target.value)}>
                        <option value="Y">มีชีวิต / Alive</option>
                        <option value="N">เสียชีวิต / Deceased</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="death_date">วันที่เสียชีวิต / Death Date</label>
                    <input type="text" id="death_date" name="DEATH_DATE" placeholder="dd/mm/yyyy"
                        value={form.deathDate} onChange={(e) => set("deathDate", e.target.value)} />
                </div>
            </div>
        </div>
    )
}