'use client'

import { useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { CityAirportModal } from './CityAirportModal'
import Pagination from '@/components/reports/shared/Pagination'
import {
  filterCityAirports,
  paginateCityAirports,
  type CityAirportItem,
} from '@/data/mockCityAirport'
import type { PaginationMeta } from '@/types/report-types'

const PER_PAGE = 10
const CURRENT_USER_ROLE = 'Super'

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

export default function CityAirportClientWrapper() {
  const params = useParams()
  const searchParams = useSearchParams()
  const system = (params?.system as string) ?? 'E-Staff'
  const formAction = `/HREST/${system}/Settings/Configs/CityAirport`

  // ── อ่านค่า page & keyword จาก URL ──
  const currentPage = Number(searchParams.get('currentPage') || 1)
  const keyword = searchParams.get('keyword') || ''

  // ── Modal state ──
  const [modalMode, setModalMode] = useState<'add' | 'edit' | null>(null)
  const [editItem, setEditItem] = useState<CityAirportItem | undefined>(undefined)

  // ── Data ──
  const filtered = filterCityAirports({ keyword })
  const { items, totalPages, perPage } = paginateCityAirports(filtered, currentPage, PER_PAGE)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const isSuperAdmin = CURRENT_USER_ROLE === 'Super'

  // ── Handlers ──
  const handleSearch = (kw: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('keyword', kw)
    params.set('currentPage', '1')
    window.history.replaceState({}, '', `${formAction}?${params.toString()}`)
  }

  const openAdd = () => { setEditItem(undefined); setModalMode('add') }
  const openEdit = (item: CityAirportItem) => { setEditItem(item); setModalMode('edit') }
  const closeModal = () => { setModalMode(null); setEditItem(undefined) }

  const handleSave = (data: CityAirportItem) => {
    console.log(`${modalMode} CityAirport:`, data)
    closeModal()
  }
  const handleDelete = (airportCode: string) => {
    console.log('Delete CityAirport:', airportCode)
    closeModal()
  }

  return (
    <>
      {/* Page Title */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{' '}
              <span>Configuration</span> <span><ChevronRight /></span>{' '}
              <span>City Airport</span>
            </h5>
          </div>
          {isSuperAdmin && (
            <div>
              <button id="addNewButton" className="button secondary" type="button" onClick={openAdd}>
                Add New
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Card */}
      <div className="container">
        <div className="card-container">
          <div className="search-input-container">
            <div className="input-group">
              <input
                type="text"
                name="keyword"
                placeholder=""
                value={keyword}
                onChange={(e) => handleSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch((e.target as HTMLInputElement).value)}
              />
            </div>
            <div className="input-group">
              <button type="button" className="button primary" onClick={() => handleSearch(keyword)}>
                Search
              </button>
            </div>
          </div>

          <Pagination
            pagination={pagination}
            formAction={formAction}
            extraParams={{ keyword: keyword || undefined }}
          />

          {/* Table */}
          <div className="table-wrapper city-airport-table">
            <div className="table-container">
              <div className="table-head">
                <div className="container">
                  <div className="row">
                    <div>Airport Code</div>
                    <div>Part Zone</div>
                    <div>Active Status</div>
                    <div>City Code</div>
                    <div>Country Code</div>
                    <div>City Name</div>
                    <div>Dest Airport</div>
                  </div>
                </div>
              </div>
              <div className="table-body">
                <div className="container">
                  {items.length === 0 ? (
                    <div className="row" style={{ justifyContent: 'center', padding: '24px 0', color: '#6c757d' }}>
                      No data found
                    </div>
                  ) : (
                    items.map((item) => (
                      <div
                        className="row"
                        key={item.airportCode}
                        style={{ cursor: 'pointer' }}
                        onClick={() => openEdit(item)}
                      >
                        <div>{item.airportCode}</div>
                        <div>{item.thDomestic}</div>
                        <div>{item.enableFlag}</div>
                        <div>{item.cityCode}</div>
                        <div>{item.countryCode}</div>
                        <div>{item.cityName}</div>
                        <div>{item.destAirport}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalMode && (
        <CityAirportModal
          mode={modalMode}
          item={editItem}
          isSuperAdmin={isSuperAdmin}
          onClose={closeModal}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </>
  )
}