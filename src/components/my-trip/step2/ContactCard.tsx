import { Step2UserProfile } from "@/data/mockMyTripStep2"

export default function ContactCard({ profile }: { profile: Step2UserProfile }) {
  return (
    <div className="card-with-header-container my-trip-contact-form">
      <div className="header">
        <span>
          <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip-info)">
              <path d="M12.5557 22C7.03266 22 2.55566 17.523 2.55566 12C2.55566 6.477 7.03266 2 12.5557 2C18.0787 2 22.5557 6.477 22.5557 12C22.5557 17.523 18.0787 22 12.5557 22ZM12.5557 20C14.6774 20 16.7122 19.1571 18.2125 17.6569C19.7128 16.1566 20.5557 14.1217 20.5557 12C20.5557 9.87827 19.7128 7.84344 18.2125 6.34315C16.7122 4.84285 14.6774 4 12.5557 4C10.4339 4 8.3991 4.84285 6.89881 6.34315C5.39852 7.84344 4.55566 9.87827 4.55566 12C4.55566 14.1217 5.39852 16.1566 6.89881 17.6569C8.3991 19.1571 10.4339 20 12.5557 20ZM11.5557 7H13.5557V9H11.5557V7ZM11.5557 11H13.5557V17H11.5557V11Z" fill="white"/>
            </g>
            <defs><clipPath id="clip-info"><rect width="24" height="24" fill="white" transform="translate(0.555664)"/></clipPath></defs>
          </svg>
        </span>
        <span>Contact</span>
      </div>

      <div className="body">
        <div className="form-group">
          <div className="input-group">
            <label>Contact Person</label>
            <input type="text" name="contactName" id="contactName" defaultValue={profile.contactName ?? ""} />
          </div>
          <div className="input-group">
            <label>Phone number</label>
            <input type="text" name="tel" id="tel" defaultValue={profile.phone ?? ""} />
          </div>
          <div className="input-group">
            <label>Function</label>
            <input type="text" name="function" id="function" defaultValue={profile.functionDesc ?? ""} readOnly />
          </div>
          <div className="input-group">
            <label>E-mail</label>
            <div className="email-form">
              <input type="text" name="email" id="email" defaultValue={profile.email ?? ""} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}