'use client'

import { useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import AirportFilterClient from './AirportFilterClient'
import AirportTableClient from './AirportTableClient'
import { AirportAddModal, AirportEditModal } from './AirportModals'
import Pagination from '@/components/reports/shared/Pagination'
import {
  filterAirports,
  paginateAirports,
  mockCityCodes,
  mockZoneCodes,
  mockRegionCodes,
  type AirportItem,
} from '@/data/mockAirport'
import type { PaginationMeta } from '@/types/report-types'

const PER_PAGE = 10
const CURRENT_USER_ROLE = 'Super' // TODO: เปลี่ยนเป็น session จริง

export default function AirportClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? 'E-Staff'
  const formAction = `/HREST/${system}/Settings/Configs/Airport`

  // ── อ่านค่าจาก URL query string ─────────────────────────────
  const searchParams = useSearchParams()
  const currentPage = Number(searchParams.get('currentPage') || 1)
  const keyword = searchParams.get('keyword') || ''

  // ── Modal state ───────────────────────────────────────────────
  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState<AirportItem | null>(null)

  // ── Derived data ──────────────────────────────────────────────
  const filtered = filterAirports({ keyword })
  const { items, totalPages, perPage } = paginateAirports(filtered, currentPage, PER_PAGE)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const isSuperAdmin = CURRENT_USER_ROLE === 'Super'

  // ── Handlers ─────────────────────────────────────────────────
  const handleSearch = (kw: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('keyword', kw)
    params.set('currentPage', '1')
    window.history.replaceState({}, '', `${formAction}?${params.toString()}`)
  }

  const handleAdd = (
    data: Omit<AirportItem, 'txid' | 'createdDate' | 'createdBy' | 'modDate' | 'modBy'>
  ) => {
    console.log('Add airport:', data)
    setShowAddModal(false)
  }

  const handleEdit = (data: AirportItem) => {
    console.log('Edit airport:', data)
    setEditItem(null)
  }

  const handleDelete = (txid: string) => {
    console.log('Delete airport txid:', txid)
    setEditItem(null)
  }

  return (
    <>
      {/* ── Page Title ── */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span>{' '}
              <span>
                <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
                    fill="#212529"
                  />
                </svg>
              </span>{' '}
              <span>Configuration</span>{' '}
              <span>
                <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
                    fill="#212529"
                  />
                </svg>
              </span>{' '}
              <span>Airport</span>
            </h5>
          </div>

          {isSuperAdmin && (
            <div>
              <button className="button secondary" onClick={() => setShowAddModal(true)}>
                Add New
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Main Card ── */}
      <div className="container">
        <div className="card-container">
          <AirportFilterClient initialKeyword={keyword} onSearch={handleSearch} />

          <Pagination pagination={pagination} formAction={formAction} extraParams={{ keyword: keyword || undefined }} />

          <AirportTableClient items={items} onRowClick={setEditItem} />
        </div>
      </div>

      {/* ── Modals ── */}
      {showAddModal && (
        <AirportAddModal
          cityCodes={mockCityCodes}
          zoneCodes={mockZoneCodes}
          regionCodes={mockRegionCodes}
          onClose={() => setShowAddModal(false)}
          onSave={handleAdd}
        />
      )}

      {editItem && (
        <AirportEditModal
          item={editItem}
          cityCodes={mockCityCodes}
          zoneCodes={mockZoneCodes}
          regionCodes={mockRegionCodes}
          isSuperAdmin={isSuperAdmin}
          onClose={() => setEditItem(null)}
          onSave={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </>
  )
}