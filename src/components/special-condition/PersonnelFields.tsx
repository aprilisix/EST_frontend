"use client"

interface PersonnelFieldsProps {
  perNo: string
  staffName: string
  functionName: string
  isAdd: boolean
  isDisabled: boolean
  onPerNoChange: (v: string) => void
  onSearch: () => void
}

export function PersonnelFields({
  perNo, staffName, functionName,
  isAdd, isDisabled,
  onPerNoChange, onSearch,
}: PersonnelFieldsProps) {
  return (
    <div className="row">
      <div className="col-12 col-md-4">
        <div className="input-group">
          <label><span>Personnel Number</span></label>
          <span id="perNoLabel">{!isAdd ? perNo : ""}</span>
          <div className="input-group with-button mb-3">
            {isAdd ? (
              <>
                <input
                  type="text" id="perNo" name="perNo"
                  value={perNo}
                  onChange={(e) => onPerNoChange(e.target.value.toUpperCase())}
                  disabled={isDisabled}
                />
                <a id="searchButton" href="#" className="button primary"
                  onClick={(e) => { e.preventDefault(); onSearch() }}>
                  Search
                </a>
              </>
            ) : (
              <input type="hidden" id="perNo" name="perNo" value={perNo} />
            )}
          </div>
        </div>
      </div>

      <div className="col-12 col-md-4">
        <div className="input-group">
          <label><span>Name</span></label>
          <span id="staffNameLabel">{staffName}</span>
          <input type="hidden" id="staffName" name="staffName" value={staffName} />
        </div>
      </div>

      <div className="col-12 col-md-4">
        <div className="input-group">
          <label><span>Function</span></label>
          <span id="functionLabel">{functionName}</span>
          <input type="hidden" id="function" name="function" value={functionName} />
        </div>
      </div>
    </div>
  )
}