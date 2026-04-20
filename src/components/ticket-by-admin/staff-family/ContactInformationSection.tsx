import { type SectionProps } from "./types"

export function ContactInformationSection({ form, set }: SectionProps) {
    return (
        <div className="section emp-contact">
            <h2>ข้อมูลการติดต่อ / Contact Information</h2>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="mobile_number" className="required">เบอร์มือถือ / Mobile Number</label>
                    <input type="tel" id="mobile_number" name="MOBILE_NUMBER" required
                        pattern="[0-9]{10}" maxLength={10} placeholder="0812345678"
                        value={form.mobileNumber}
                        onChange={(e) => set("mobileNumber", e.target.value.replace(/[^0-9]/g, ""))} />
                    <div className="error-message">กรุณากรอกเบอร์มือถือ 10 หลัก</div>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="personal_email" className="required">อีเมลส่วนตัว / Personal Email</label>
                    <input type="email" id="personal_email" name="PERSONAL_EMAIL" required
                        value={form.personalEmail} onChange={(e) => set("personalEmail", e.target.value)} />
                    <div className="error-message">กรุณากรอกอีเมลที่ถูกต้อง</div>
                </div>
                <div className="form-group">
                    <label htmlFor="office_email">อีเมลที่ทำงาน / Office Email</label>
                    <input type="email" id="office_email" name="OFFICE_EMAIL"
                        value={form.officeEmail} onChange={(e) => set("officeEmail", e.target.value)} />
                    <div className="error-message">กรุณากรอกอีเมลที่ถูกต้อง</div>
                </div>
            </div>
        </div>
    )
}