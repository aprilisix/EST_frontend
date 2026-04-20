"use client"

import { useState, useEffect, useRef  } from "react"
import type { CityAirportItem } from "@/data/mockCityAirport"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import useFormValidator from "@/hooks/useFormValidator"

interface EditModalProps {
  mode: "add" | "edit"
  item?: CityAirportItem        
  isSuperAdmin: boolean
  onClose: () => void
  onSave: (data: CityAirportItem) => void
  onDelete: (airportCode: string) => void
}

export function CityAirportModal({
  mode,
  item,
  isSuperAdmin,
  onClose,
  onSave,
  onDelete,
}: EditModalProps) {
  const isAdd = mode === "add"

  const [airportCode, setAirportCode] = useState(item?.airportCode ?? "")
  const [thDomestic, setThDomestic] = useState<"Y" | "N" | "*" | "">(item?.thDomestic ?? "")
  const [enableFlag, setEnableFlag] = useState<"Y" | "N" | "">(item?.enableFlag ?? "")
  const [cityCode, setCityCode] = useState(item?.cityCode ?? "")
  const [countryCode, setCountryCode] = useState(item?.countryCode ?? "")
  const [cityName, setCityName] = useState(item?.cityName ?? "")
  const [destAirport, setDestAirport] = useState(item?.destAirport ?? "")
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  useEffect(() => {
    if (item) {
      setAirportCode(item.airportCode)
      setThDomestic(item.thDomestic)
      setEnableFlag(item.enableFlag)
      setCityCode(item.cityCode)
      setCountryCode(item.countryCode)
      setCityName(item.cityName)
      setDestAirport(item.destAirport)
    } else {
      setAirportCode(""); setThDomestic(""); setEnableFlag("")
      setCityCode(""); setCountryCode(""); setCityName(""); setDestAirport("")
    }
  }, [item, mode])

  if (showDeleteConfirm) {
    return (
      <CityAirportDeleteModal
        airportCode={airportCode}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => onDelete(airportCode)}
      />
    )
  }

  const { validate } = useFormValidator()
 const handleSave = () => {
  const isValid = validate([
    { value: airportCode, message: "Airport Code is required", type: "required" },
    { value: thDomestic, message: "Please select TH Domestic", type: "required" },
    { value: enableFlag, message: "Please select Enable Flag", type: "required" },
    { value: countryCode, message: "Country Code is required", type: "required" },
    { value: cityName, message: "City Name is required", type: "required" },
  ])

  if (!isValid) return

  onSave({
    airportCode: airportCode.toUpperCase(),
    thDomestic: thDomestic === "Y" ? "Y" : "N",
    enableFlag: enableFlag === "Y" ? "Y" : "N",

    cityCode: cityCode.toUpperCase(),
    countryCode: countryCode.toUpperCase(),
    cityName: cityName.toUpperCase(),
    destAirport: destAirport.toUpperCase(),
  })
}

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
      ref={modalRef}
        className="modal fade show modal-container"
        id="editConfigModal"
        role="dialog"
        style={{ display: "block", zIndex: 1045 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title">
                {/* id="title-modal" ตรงตาม JSP */}
                <span id="title-modal">
                  {isAdd ? "Add City Airport" : "Edit City Airport"}
                </span>
              </h1>
            </div>
            <div className="modal-body">
              <div className="container">

                {/* Airport Code row */}
                <div className="row">
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Airport Code</span></label>
                      {isAdd ? (
                        <input
                          type="text"
                          id="form-input-airportcode"
                          name="airportCode"
                          placeholder=""
                          value={airportCode}
                          onChange={(e) => setAirportCode(e.target.value.toUpperCase())}
                          required
                        />
                      ) : (
                        <>
                          <input type="hidden" id="form-input-airportcode" name="airportCode" value={airportCode} />
                          <span id="span-airportcode">{airportCode}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Fields row */}
                <div className="row">
                  {/* Part Zone (thDomestic) */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Part Zone</span></label>
                      <select
                        className="select-2"
                        id="form-select-thdomestic"
                        name="thDomestic"
                        value={thDomestic}
                        onChange={(e) => setThDomestic(e.target.value as "Y" | "N" | "*")}
                        required
                      >
                        <option value="" disabled>Select</option>
                        <option value="Y">DOM</option>
                        <option value="N">INTER</option>
                      </select>
                    </div>
                  </div>

                  {/* Active Status (enableFlag) */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Active Status</span></label>
                      <select
                        className="select-2"
                        id="form-select-enableflag"
                        name="enableFlag"
                        value={enableFlag}
                        onChange={(e) => setEnableFlag(e.target.value as "Y" | "N")}
                        required
                      >
                        <option value="" disabled>Select</option>
                        <option value="Y">Active</option>
                        <option value="N">Inactive</option>
                      </select>
                    </div>
                  </div>

                  {/* City Code */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>City Code</span></label>
                      <input
                        type="text"
                        id="form-input-citycode"
                        name="cityCode"
                        placeholder=""
                        value={cityCode}
                        onChange={(e) => setCityCode(e.target.value.toUpperCase())}
                      />
                    </div>
                  </div>

                  {/* Country Code */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Country Code</span></label>
                      <input
                        type="text"
                        id="form-input-countrycode"
                        name="countryCode"
                        placeholder=""
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value.toUpperCase())}
                      />
                    </div>
                  </div>

                  {/* City Name */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>City Name</span></label>
                      <input
                        type="text"
                        id="form-input-cityname"
                        name="cityName"
                        placeholder=""
                        value={cityName}
                        onChange={(e) => setCityName(e.target.value.toUpperCase())}
                        required
                      />
                    </div>
                  </div>

                  {/* Dest Airport */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Dest Airport</span></label>
                      <input
                        type="text"
                        id="form-input-destairport"
                        name="destAirport"
                        placeholder=""
                        value={destAirport}
                        onChange={(e) => setDestAirport(e.target.value.toUpperCase())}
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div>
                    {!isAdd && isSuperAdmin && (
                      <button
                        type="button"
                        id="form-button-del"
                        className="delete button"
                        onClick={() => setShowDeleteConfirm(true)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <div className="button-row">
                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                    <button type="button" className="primary button" onClick={handleSave}>Save</button>
                    <input type="hidden" id="action" name="action" value={isAdd ? "add" : "edit"} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Delete Confirm Modal ─────────────────────────────────────────────────────
interface DeleteModalProps {
  airportCode: string
  onClose: () => void
  onConfirm: () => void
}

export function CityAirportDeleteModal({ airportCode, onClose, onConfirm }: DeleteModalProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onClose} />
      <div
        className="modal fade show modal-container"
        id="confirmDeleteConfigModal"
        role="dialog"
        style={{ display: "block", zIndex: 1055 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Confirmation</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <p id="text-delete">
                  Are you sure to delete AirPort Code <strong>{airportCode}</strong> ?
                </p>
                <input type="hidden" id="form-delete-input-airportcode" name="airportCode" value={airportCode} />
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onClose}>Close</button>
                  <button type="button" id="btn_confirm" className="primary button" onClick={onConfirm}>
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}