import { type SectionProps } from "./types"

interface Props extends SectionProps {
    action: string
}

export function OtherInformationSection({ form, set, action }: Props) {
    const isUpdate = action === "update"

    return (
        <div className="section emp-other">
            <h2>ข้อมูลอื่นๆ / Other Information</h2>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="soe">SOE</label>
                    <input type="text" id="soe" name="SOE" placeholder="dd/mm/yyyy"
                        maxLength={10} pattern="\d{2}/\d{2}/\d{4}"
                        value={form.soe} onChange={(e) => set("soe", e.target.value)} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group checkbox-group">
                    <input type="checkbox" id="dmi_flag" name="DMI_FLAG"
                        checked={form.dmiFlag} onChange={(e) => set("dmiFlag", e.target.checked)} />
                    <label htmlFor="dmi_flag">DMI Flag</label>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="disciplinary_list">รายการทางวินัย / Disciplinary List</label>
                <textarea id="disciplinary_list" name="DISCIPLINARY_LIST" rows={4}
                    value={form.disciplinaryList}
                    onChange={(e) => set("disciplinaryList", e.target.value)} />
            </div>

            <div className="form-group">
                <label htmlFor="createdBY">CreatedBy</label>
                <input type="text" id="createdBY" name="CREATED_BY" disabled={isUpdate}
                    value={form.createdBy} onChange={(e) => set("createdBy", e.target.value)} />
            </div>

            <div className="form-group">
                <label htmlFor="createdDate">Create Date</label>
                <input type="text" id="createdDate" name="CREATED_TIMESTAMP" disabled={isUpdate}
                    value={form.createdTimestamp} onChange={(e) => set("createdTimestamp", e.target.value)} />
            </div>

            <div className="form-group">
                <label htmlFor="modBY">ModBy</label>
                <input type="text" id="modBY" name="MOD_BY" disabled={isUpdate}
                    value={form.modBy} onChange={(e) => set("modBy", e.target.value)} />
            </div>

            <div className="form-group">
                <label htmlFor="modDate">Mod Date</label>
                <input type="text" id="modDate" name="MOD_TIMESTAMP" disabled={isUpdate}
                    value={form.modTimestamp} onChange={(e) => set("modTimestamp", e.target.value)} />
            </div>
        </div>
    )
}