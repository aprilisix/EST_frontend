import { SALUTATION_LOCAL, SALUTATION_GLOBAL } from "@/data/mockStaffFamily"
import { type SectionProps } from "./types"

export function PersonalInformationSection({ form, set }: SectionProps) {
    return (
        <div className="section emp-personal">
            <h2>ข้อมูลส่วนตัว / Personal Information</h2>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="employee_no" className="required">รหัสพนักงาน / Employee No</label>
                    <input type="text" id="employee_no" name="EMPLOYEE_NO" required
                        pattern="[A-Z0-9]{3,20}" maxLength={13}
                        value={form.employeeNo}
                        onChange={(e) => set("employeeNo", e.target.value.toUpperCase())} />
                    <div className="error-message">กรุณากรอกรหัสพนักงาน</div>
                </div>

                <div className="form-group">
                    <label htmlFor="identification_number" className="required">เลขบัตรประชาชน / ID Number</label>
                    <input type="text" id="identification_number" name="IDENTIFICATION_NUMBER"
                        pattern="[0-9]{13}" maxLength={13}
                        value={form.idCardNo}
                        onChange={(e) => set("idCardNo", e.target.value.replace(/\D/g, ""))} />
                    <div className="error-message">กรุณากรอกเลขบัตร 13 หลัก</div>
                </div>

                <div className="form-group">
                    <label htmlFor="passport_no">หมายเลขหนังสือเดินทาง / Passport No</label>
                    <input type="text" id="passport_no" name="PASSPORT_NO"
                        pattern="[A-Z0-9]{6,15}"
                        value={form.passportNo}
                        onChange={(e) => set("passportNo", e.target.value.toUpperCase())} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="salutation_desc_local">คำนำหน้า (ภาษาไทย)</label>
                    <select id="salutation_desc_local" name="SALUTATION_DESC_LOCAL"
                        value={form.salutationDescLocal}
                        onChange={(e) => set("salutationDescLocal", e.target.value)}>
                        <option value="">-- เลือก --</option>
                        {SALUTATION_LOCAL.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="salutation_desc_global">Salutation (Global)</label>
                    <select id="salutation_desc_global" name="SALUTATION_DESC_GLOBAL"
                        value={form.salutationDescGlobal}
                        onChange={(e) => set("salutationDescGlobal", e.target.value)}>
                        {SALUTATION_GLOBAL.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="first_name_local" className="required">ชื่อ (ภาษาไทย)</label>
                    <input type="text" id="first_name_local" name="FIRST_NAME_LOCAL" required maxLength={255}
                        value={form.firstNameLocal} onChange={(e) => set("firstNameLocal", e.target.value)} />
                    <div className="error-message">กรุณากรอกชื่อภาษาไทย</div>
                </div>
                <div className="form-group">
                    <label htmlFor="middle_name_local">ชื่อกลาง (ภาษาไทย)</label>
                    <input type="text" id="middle_name_local" name="MIDDLE_NAME_LOCAL" maxLength={255}
                        value={form.middleNameLocal} onChange={(e) => set("middleNameLocal", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="last_name_local" className="required">นามสกุล (ภาษาไทย)</label>
                    <input type="text" id="last_name_local" name="LAST_NAME_LOCAL" required maxLength={255}
                        value={form.lastNameLocal} onChange={(e) => set("lastNameLocal", e.target.value)} />
                    <div className="error-message">กรุณากรอกนามสกุล</div>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="first_name_global" className="required">First Name (English)</label>
                    <input type="text" id="first_name_global" name="FIRST_NAME_GLOBAL" required maxLength={255}
                        style={{ textTransform: "uppercase" }}
                        value={form.firstNameGlobal}
                        onChange={(e) => set("firstNameGlobal", e.target.value.toUpperCase())} />
                </div>
                <div className="form-group">
                    <label htmlFor="middle_name_global">Middle Name</label>
                    <input type="text" id="middle_name_global" name="MIDDLE_NAME_GLOBAL" maxLength={255}
                        value={form.middleNameGlobal}
                        onChange={(e) => set("middleNameGlobal", e.target.value.toUpperCase())} />
                </div>
                <div className="form-group">
                    <label htmlFor="last_name_global" className="required">Last Name</label>
                    <input type="text" id="last_name_global" name="LAST_NAME_GLOBAL" required maxLength={255}
                        style={{ textTransform: "uppercase" }}
                        value={form.lastNameGlobal}
                        onChange={(e) => set("lastNameGlobal", e.target.value.toUpperCase())} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="gender_code">เพศ / Gender</label>
                    <select id="gender_code" name="GENDER_CODE" value={form.genderCode}
                        onChange={(e) => set("genderCode", e.target.value)}>
                        <option value="M">ชาย / Male</option>
                        <option value="F">หญิง / Female</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="gender_desc">คำอธิบายเพศ</label>
                    <input type="text" id="gender_desc" name="GENDER_DESC" value={form.genderDesc} readOnly />
                </div>
                <div className="form-group">
                    <label htmlFor="birth_date">วันเกิด</label>
                    <input type="text" id="birth_date" name="BIRTH_DATE" placeholder="dd/mm/yyyy"
                        value={form.birthDate} onChange={(e) => set("birthDate", e.target.value)} />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="nationality_code">รหัสสัญชาติ</label>
                    <input type="text" id="nationality_code" name="NATIONALITY_CODE"
                        value={form.nationalityCode}
                        onChange={(e) => set("nationalityCode", e.target.value.toUpperCase())} />
                </div>
                <div className="form-group">
                    <label htmlFor="nationality_desc_local">สัญชาติ (ไทย)</label>
                    <input type="text" id="nationality_desc_local" name="NATIONALITY_DESC_LOCAL"
                        value={form.nationalityDescLocal}
                        onChange={(e) => set("nationalityDescLocal", e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="nationality_desc_global">Nationality</label>
                    <input type="text" id="nationality_desc_global" name="NATIONALITY_DESC_GLOBAL"
                        value={form.nationalityDescGlobal}
                        onChange={(e) => set("nationalityDescGlobal", e.target.value)} />
                </div>
            </div>
        </div>
    )
}