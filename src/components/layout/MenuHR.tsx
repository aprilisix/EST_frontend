"use client"

import Link from "next/link"
import { useState, ReactNode } from "react"
import { useParams } from "next/navigation"

// ─── Types ────────────────────────────────────────────────────────────────────
interface MenuHRProps {
  menuOpen?: boolean
  onClose?: () => void
}

// ─── Helper: dropdown สำหรับ mobile (has-sub) ─────────────────────────────────
function HasSubMenu({
  label,
  icon,
  children,
  onNavigate,
}: {
  label: string
  icon: ReactNode
  children: ReactNode
  onNavigate?: () => void
}) {
  const [open, setOpen] = useState(false)
  return (
    <li className={`has-sub${open ? " open" : ""}`}>
      <div className="menu-item" onClick={() => setOpen(!open)} style={{ cursor: "pointer" }}>
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="sub-menu" style={{ display: open ? "block" : "none" }}>
        <ul>
          {/* pass onNavigate ลงไปให้ children */}
          {children}
        </ul>
      </div>
    </li>
  )
}

// ─── Helper: sub-sub-menu สำหรับ Settings (mobile) ───────────────────────────
function SubSubMenu({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <li className={`has-sub-sub-menu${open ? " open" : ""}`}>
      <div
        className="expand"
        onClick={() => setOpen(!open)}
        style={{ cursor: "pointer" }}
      >
        <span>{label}</span>
        <span
          className="icon"
          style={{
            display: "inline-block",
            transform: open ? "rotate(90deg)" : "",
            transition: "transform 0.2s",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M11.3549 1.64592C11.4015 1.69236 11.4384 1.74754 11.4636 1.80828C11.4888 1.86903 11.5018 1.93415 11.5018 1.99992C11.5018 2.06568 11.4888 2.13081 11.4636 2.19155C11.4384 2.2523 11.4015 2.30747 11.3549 2.35392L5.70789 7.99992L11.3549 13.6459C11.4488 13.7398 11.5015 13.8671 11.5015 13.9999C11.5015 14.1327 11.4488 14.26 11.3549 14.3539C11.261 14.4478 11.1337 14.5005 11.0009 14.5005C10.8681 14.5005 10.7408 14.4478 10.6469 14.3539L4.64689 8.35392C4.60033 8.30747 4.56339 8.2523 4.53818 8.19155C4.51297 8.13081 4.5 8.06568 4.5 7.99992C4.5 7.93415 4.51297 7.86903 4.53818 7.80828C4.56339 7.74754 4.60033 7.69236 4.64689 7.64592L10.6469 1.64592C10.6933 1.59935 10.7485 1.56241 10.8093 1.5372C10.87 1.512 10.9351 1.49902 11.0009 1.49902C11.0667 1.49902 11.1318 1.512 11.1925 1.5372C11.2533 1.56241 11.3084 1.59935 11.3549 1.64592Z" fill="#ffffff" />
          </svg>
        </span>
      </div>
      <div className="sub-sub-menu" style={{ display: open ? "block" : "none" }}>
        <ul>{children}</ul>
      </div>
    </li>
  )
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const IconDashboard = ({ color = "white" }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1130_10411)">
      <path d="M7.5 1.018C6.20397 1.11088 4.95937 1.56264 3.90553 2.32273C2.85169 3.08282 2.03021 4.12122 1.53304 5.32169C1.03587 6.52216 0.88264 7.83732 1.09051 9.11994C1.29837 10.4026 1.85913 11.602 2.71 12.584L7.5 7.793V1.018ZM8.5 1.018V7.5H14.982C14.8615 5.82071 14.1399 4.24108 12.9494 3.05059C11.7589 1.8601 10.1793 1.13849 8.5 1.018ZM14.982 8.5H8.207L3.417 13.29C4.39902 14.1406 5.59838 14.7011 6.88084 14.9088C8.16331 15.1165 9.47827 14.9632 10.6786 14.4661C11.8789 13.9689 12.9171 13.1476 13.6772 12.0939C14.4372 11.0402 14.889 9.79584 14.982 8.5ZM0 8C0 5.87827 0.842855 3.84344 2.34315 2.34315C3.84344 0.842855 5.87827 0 8 0C10.1217 0 12.1566 0.842855 13.6569 2.34315C15.1571 3.84344 16 5.87827 16 8C16 10.1217 15.1571 12.1566 13.6569 13.6569C12.1566 15.1571 10.1217 16 8 16C5.87827 16 3.84344 15.1571 2.34315 13.6569C0.842855 12.1566 0 10.1217 0 8Z" fill={color} />
    </g>
    <defs><clipPath id="clip0_1130_10411"><rect width="16" height="16" fill="white" /></clipPath></defs>
  </svg>
)

const IconAnnouncement = ({ color = "white" }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1459_5247)">
      <path d="M13 2.5C13 2.10218 13.158 1.72064 13.4393 1.43934C13.7206 1.15804 14.1022 1 14.5 1C14.8978 1 15.2794 1.15804 15.5607 1.43934C15.842 1.72064 16 2.10218 16 2.5V13.5C16 13.8978 15.842 14.2794 15.5607 14.5607C15.2794 14.842 14.8978 15 14.5 15C14.1022 15 13.7206 14.842 13.4393 14.5607C13.158 14.2794 13 13.8978 13 13.5V13.286C10.838 12.045 8.51 11.443 6.088 11.203L6.493 13.915C6.5202 14.0595 6.5152 14.2082 6.47837 14.3505C6.44154 14.4928 6.37378 14.6253 6.27992 14.7385C6.18605 14.8516 6.06839 14.9427 5.93532 15.0052C5.80224 15.0677 5.65702 15.1 5.51 15.1H4.962C4.76762 15.1 4.57746 15.0433 4.41478 14.9369C4.2521 14.8306 4.12395 14.6791 4.046 14.501L2.196 11.011C2.12867 11.0099 2.06133 11.0089 1.994 11.008C1.46436 11.0027 0.95812 10.7891 0.584905 10.4132C0.211691 10.0374 0.00155184 9.52966 0 9L0 7C0.00178478 6.47029 0.21157 5.96248 0.584163 5.58596C0.956756 5.20944 1.46234 4.99434 1.992 4.987C2.82003 4.97577 3.64781 4.95077 4.475 4.912C7.518 4.758 10.623 4.063 13 2.713V2.5ZM14 2.5V13.5C14 13.6326 14.0527 13.7598 14.1464 13.8536C14.2402 13.9473 14.3674 14 14.5 14C14.6326 14 14.7598 13.9473 14.8536 13.8536C14.9473 13.7598 15 13.6326 15 13.5V2.5C15 2.36739 14.9473 2.24021 14.8536 2.14645C14.7598 2.05268 14.6326 2 14.5 2C14.3674 2 14.2402 2.05268 14.1464 2.14645C14.0527 2.24021 14 2.36739 14 2.5ZM13 3.85C10.656 5.055 7.791 5.692 5 5.883V10.116C5.18 10.126 5.359 10.138 5.537 10.152C8.105 10.341 10.63 10.896 13 12.145V3.85ZM4 10.065V5.935C3.3362 5.95929 2.67216 5.97662 2.008 5.987C1.74077 5.99014 1.48545 6.09803 1.29695 6.28747C1.10844 6.47691 1.00182 6.73276 1 7V9C1 9.55 1.448 10.002 2.006 10.009C2.67093 10.0167 3.33569 10.0354 4 10.065ZM3.343 11.04L4.952 14.077L4.962 14.101H5.51L5.508 14.087L5.065 11.121C4.49137 11.0864 3.91732 11.0591 3.343 11.039V11.04Z" fill={color} />
    </g>
    <defs><clipPath id="clip0_1459_5247"><rect width="16" height="16" fill="#351964" /></clipPath></defs>
  </svg>
)

const IconTicket = ({ color = "white" }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.14645 5.14645C4.05268 5.24021 4 5.36739 4 5.5C4 5.63261 4.05268 5.75979 4.14645 5.85355C4.24021 5.94732 4.36739 6 4.5 6H11.5C11.6326 6 11.7598 5.94732 11.8536 5.85355C11.9473 5.75979 12 5.63261 12 5.5C12 5.36739 11.9473 5.24021 11.8536 5.14645C11.7598 5.05268 11.6326 5 11.5 5H4.5C4.36739 5 4.24021 5.05268 4.14645 5.14645Z" fill={color} />
    <path d="M4.14645 10.1464C4.05268 10.2402 4 10.3674 4 10.5C4 10.6326 4.05268 10.7598 4.14645 10.8536C4.24021 10.9473 4.36739 11 4.5 11H11.5C11.6326 11 11.7598 10.9473 11.8536 10.8536C11.9473 10.7598 12 10.6326 12 10.5C12 10.3674 11.9473 10.2402 11.8536 10.1464C11.7598 10.0527 11.6326 10 11.5 10H4.5C4.36739 10 4.24021 10.0527 4.14645 10.1464Z" fill={color} />
    <path d="M4.29289 7.29289C4.48043 7.10536 4.73478 7 5 7H11C11.2652 7 11.5196 7.10536 11.7071 7.29289C11.8946 7.48043 12 7.73478 12 8C12 8.26522 11.8946 8.51957 11.7071 8.70711C11.5196 8.89464 11.2652 9 11 9H5C4.73478 9 4.48043 8.89464 4.29289 8.70711C4.10536 8.51957 4 8.26522 4 8C4 7.73478 4.10536 7.48043 4.29289 7.29289Z" fill={color} />
    <path fillRule="evenodd" clipRule="evenodd" d="M0.43934 3.43934C0.158035 3.72064 0 4.10218 0 4.5V6C0 6.13261 0.0526784 6.25979 0.146447 6.35355C0.240215 6.44732 0.367392 6.5 0.5 6.5C0.897825 6.5 1.27936 6.65804 1.56066 6.93934C1.84196 7.22064 2 7.60218 2 8C2 8.39782 1.84196 8.77936 1.56066 9.06066C1.27936 9.34196 0.897825 9.5 0.5 9.5C0.367392 9.5 0.240215 9.55268 0.146447 9.64645C0.0526784 9.74021 0 9.86739 0 10V11.5C0 11.8978 0.158035 12.2794 0.43934 12.5607C0.720644 12.842 1.10218 13 1.5 13H14.5C14.8978 13 15.2794 12.842 15.5607 12.5607C15.842 12.2794 16 11.8978 16 11.5V10C16 9.86739 15.9473 9.74021 15.8536 9.64645C15.7598 9.55268 15.6326 9.5 15.5 9.5C15.1022 9.5 14.7206 9.34196 14.4393 9.06066C14.158 8.77936 14 8.39782 14 8C14 7.60218 14.158 7.22064 14.4393 6.93934C14.7206 6.65804 15.1022 6.5 15.5 6.5C15.6326 6.5 15.7598 6.44732 15.8536 6.35355C15.9473 6.25979 16 6.13261 16 6V4.5C16 4.10218 15.842 3.72064 15.5607 3.43934C15.2794 3.15804 14.8978 3 14.5 3H1.5C1.10218 3 0.720644 3.15804 0.43934 3.43934ZM1.14645 4.14645C1.24021 4.05268 1.36739 4 1.5 4H14.5C14.6326 4 14.7598 4.05268 14.8536 4.14645C14.9473 4.24021 15 4.36739 15 4.5V5.55C14.4349 5.66476 13.9268 5.97136 13.5618 6.41787C13.1969 6.86438 12.9975 7.42332 12.9975 8C12.9975 8.57668 13.1969 9.13562 13.5618 9.58213C13.9268 10.0286 14.4349 10.3352 15 10.45V11.5C15 11.6326 14.9473 11.7598 14.8536 11.8536C14.7598 11.9473 14.6326 12 14.5 12H1.5C1.36739 12 1.24021 11.9473 1.14645 11.8536C1.05268 11.7598 1 11.6326 1 11.5V10.45C1.56514 10.3352 2.07324 10.0286 2.43819 9.58213C2.80314 9.13562 3.00251 8.57668 3.00251 8C3.00251 7.42332 2.80314 6.86438 2.43819 6.41787C2.07324 5.97136 1.56514 5.66476 1 5.55V4.5C1 4.36739 1.05268 4.24021 1.14645 4.14645Z" fill={color} />
  </svg>
)

const IconInquire = ({ color = "white" }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1459_5256)">
      <path fillRule="evenodd" clipRule="evenodd" d="M11 15C12.0609 15 13.0783 14.5786 13.8284 13.8284C14.5786 13.0783 15 12.0609 15 11C15 9.93913 14.5786 8.92172 13.8284 8.17157C13.0783 7.42143 12.0609 7 11 7C9.93913 7 8.92172 7.42143 8.17157 8.17157C7.42143 8.92172 7 9.93913 7 11C7 12.0609 7.42143 13.0783 8.17157 13.8284C8.92172 14.5786 9.93913 15 11 15ZM16 11C16 12.3261 15.4732 13.5979 14.5355 14.5355C13.5979 15.4732 12.3261 16 11 16C9.67392 16 8.40215 15.4732 7.46447 14.5355C6.52678 13.5979 6 12.3261 6 11C6 9.67392 6.52678 8.40215 7.46447 7.46447C8.40215 6.52678 9.67392 6 11 6C12.3261 6 13.5979 6.52678 14.5355 7.46447C15.4732 8.40215 16 9.67392 16 11Z" fill={color} />
      <path d="M9.438 11.944C9.485 12.54 9.956 13.004 10.801 13.06V13.5H11.176V13.057C12.051 12.996 12.562 12.528 12.562 11.85C12.562 11.232 12.172 10.914 11.472 10.75L11.176 10.68V9.48C11.552 9.523 11.79 9.728 11.847 10.012H12.505C12.458 9.437 11.965 8.988 11.176 8.939V8.5H10.801V8.95C10.054 9.023 9.546 9.472 9.546 10.108C9.546 10.67 9.924 11.028 10.553 11.174L10.801 11.235V12.507C10.417 12.449 10.162 12.237 10.105 11.944H9.438Z" fill={color} />
      <path d="M1 0C0.734784 0 0.48043 0.105357 0.292893 0.292893C0.105357 0.48043 0 0.734784 0 1V9C0 9.26522 0.105357 9.51957 0.292893 9.70711C0.48043 9.89464 0.734784 10 1 10H5.083C5.141 9.656 5.228 9.322 5.341 9H3C3 8.46957 2.78929 7.96086 2.41421 7.58579C2.03914 7.21071 1.53043 7 1 7V3C1.53043 3 2.03914 2.78929 2.41421 2.41421C2.78929 2.03914 3 1.53043 3 1H13C13 1.53043 13.2107 2.03914 13.5858 2.41421C13.9609 2.78929 14.4696 3 15 3V6.528C15.38 6.868 15.717 7.256 16 7.682V1C16 0.734784 15.8946 0.48043 15.7071 0.292893C15.5196 0.105357 15.2652 0 15 0H1Z" fill={color} />
    </g>
    <defs><clipPath id="clip0_1459_5256"><rect width="16" height="16" fill="white" /></clipPath></defs>
  </svg>
)

const IconMyTrip = ({ color = "white" }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1459_5261)">
      <path d="M10 0.666992C10.368 0.666992 10.6667 0.965659 10.6667 1.33366V4.66699H11.3333V4.00033H12.6667V4.66699H13.3333C13.7013 4.66699 14 4.96566 14 5.33366V13.3337C14 13.7017 13.7013 14.0003 13.3333 14.0003H12.6667V14.667H11.3333V14.0003H4.66667V14.667H3.33333V14.0003H2.66667C2.29867 14.0003 2 13.7017 2 13.3337V5.33366C2 4.96566 2.29867 4.66699 2.66667 4.66699H3.33333V4.00033H4.66667V4.66699H5.33333V1.33366C5.33333 0.965659 5.632 0.666992 6 0.666992H10ZM12.6667 6.00033H3.33333V12.667H12.6667V6.00033ZM6 6.66699V12.0003H4.66667V6.66699H6ZM8.66667 6.66699V12.0003H7.33333V6.66699H8.66667ZM11.3333 6.66699V12.0003H10V6.66699H11.3333ZM9.33333 2.00033H6.66667V4.66699H9.33333V2.00033Z" fill={color} />
    </g>
    <defs><clipPath id="clip0_1459_5261"><rect width="16" height="16" fill="white" /></clipPath></defs>
  </svg>
)

const IconFlight = ({ color = "white" }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1459_5268)">
      <path d="M13.58 4.6369L11.3892 6.6973L13.4757 12.4351L11.9108 14L8.79411 9.43581L7.21621 10.8703V12.4351L5.65135 14L4.72547 11.268L2 10.3487L3.56486 8.78379H5.12973L6.69459 7.21893L2 4.0892L3.56486 2.52434L9.30269 4.61082L11.3696 2.42653L11.324 2.45913C11.618 2.16515 12.0167 2 12.4324 2C12.8482 2 13.2469 2.16515 13.5409 2.45913C13.8348 2.75311 14 3.15183 14 3.56758C14 3.98333 13.8348 4.38204 13.5409 4.67602L13.58 4.6369Z" stroke={color} strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs><clipPath id="clip0_1459_5268"><rect width="16" height="16" fill="white" /></clipPath></defs>
  </svg>
)

const IconRegister = ({ color = "white" }: { color?: string }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1459_5278)">
      <path d="M1.5 1C1.36739 1 1.24021 1.05268 1.14645 1.14645C1.05268 1.24021 1 1.36739 1 1.5V4.5C1 4.63261 0.947322 4.75979 0.853553 4.85355C0.759785 4.94732 0.632608 5 0.5 5C0.367392 5 0.240215 4.94732 0.146447 4.85355C0.0526784 4.75979 0 4.63261 0 4.5V1.5C0 1.10218 0.158035 0.720644 0.43934 0.43934C0.720644 0.158035 1.10218 0 1.5 0H4.5C4.63261 0 4.75979 0.0526784 4.85355 0.146447C4.94732 0.240215 5 0.367392 5 0.5C5 0.632608 4.94732 0.759785 4.85355 0.853553C4.75979 0.947322 4.63261 1 4.5 1H1.5ZM11 0.5C11 0.367392 11.0527 0.240215 11.1464 0.146447C11.2402 0.0526784 11.3674 0 11.5 0H14.5C14.8978 0 15.2794 0.158035 15.5607 0.43934C15.842 0.720644 16 1.10218 16 1.5V4.5C16 4.63261 15.9473 4.75979 15.8536 4.85355C15.7598 4.94732 15.6326 5 15.5 5C15.3674 5 15.2402 4.94732 15.1464 4.85355C15.0527 4.75979 15 4.63261 15 4.5V1.5C15 1.36739 14.9473 1.24021 14.8536 1.14645C14.7598 1.05268 14.6326 1 14.5 1H11.5C11.3674 1 11.2402 0.947322 11.1464 0.853553C11.0527 0.759785 11 0.632608 11 0.5ZM0.5 11C0.632608 11 0.759785 11.0527 0.853553 11.1464C0.947322 11.2402 1 11.3674 1 11.5V14.5C1 14.6326 1.05268 14.7598 1.14645 14.8536C1.24021 14.9473 1.36739 15 1.5 15H4.5C4.63261 15 4.75979 15.0527 4.85355 15.1464C4.94732 15.2402 5 15.3674 5 15.5C5 15.6326 4.94732 15.7598 4.85355 15.8536C4.75979 15.9473 4.63261 16 4.5 16H1.5C1.10218 16 0.720644 15.842 0.43934 15.5607C0.158035 15.2794 0 14.8978 0 14.5V11.5C0 11.3674 0.0526784 11.2402 0.146447 11.1464C0.240215 11.0527 0.367392 11 0.5 11ZM15.5 11C15.6326 11 15.7598 11.0527 15.8536 11.1464C15.9473 11.2402 16 11.3674 16 11.5V14.5C16 14.8978 15.842 15.2794 15.5607 15.5607C15.2794 15.842 14.8978 16 14.5 16H11.5C11.3674 16 11.2402 15.9473 11.1464 15.8536C11.0527 15.7598 11 15.6326 11 15.5C11 15.3674 11.0527 15.2402 11.1464 15.1464C11.2402 15.0527 11.3674 15 11.5 15H14.5C14.6326 15 14.7598 14.9473 14.8536 14.8536C14.9473 14.7598 15 14.6326 15 14.5V11.5C15 11.3674 15.0527 11.2402 15.1464 11.1464C15.2402 11.0527 15.3674 11 15.5 11Z" fill={color} />
      <path d="M3 14C3 14 2 14 2 13C2 12 3 9 8 9C13 9 14 12 14 13C14 14 13 14 13 14H3ZM11 5C11 5.79565 10.6839 6.55871 10.1213 7.12132C9.55871 7.68393 8.79565 8 8 8C7.20435 8 6.44129 7.68393 5.87868 7.12132C5.31607 6.55871 5 5.79565 5 5C5 4.20435 5.31607 3.44129 5.87868 2.87868C6.44129 2.31607 7.20435 2 8 2C8.79565 2 9.55871 2.31607 10.1213 2.87868C10.6839 3.44129 11 4.20435 11 5Z" fill={color} />
    </g>
    <defs><clipPath id="clip0_1459_5278"><rect width="16" height="16" fill="white" /></clipPath></defs>
  </svg>
)

const IconReports = ({ color = "white" }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.5 0C9.63261 0 9.75979 0.0526784 9.85355 0.146447C9.94732 0.240215 10 0.367392 10 0.5C10 0.632608 10.0527 0.759785 10.1464 0.853553C10.2402 0.947322 10.3674 1 10.5 1C10.6326 1 10.7598 1.05268 10.8536 1.14645C10.9473 1.24021 11 1.36739 11 1.5V2C11 2.13261 10.9473 2.25979 10.8536 2.35355C10.7598 2.44732 10.6326 2.5 10.5 2.5H5.5C5.36739 2.5 5.24021 2.44732 5.14645 2.35355C5.05268 2.25979 5 2.13261 5 2V1.5C5 1.36739 5.05268 1.24021 5.14645 1.14645C5.24021 1.05268 5.36739 1 5.5 1C5.63261 1 5.75979 0.947322 5.85355 0.853553C5.94732 0.759785 6 0.632608 6 0.5C6 0.367392 6.05268 0.240215 6.14645 0.146447C6.24021 0.0526784 6.36739 0 6.5 0H9.5Z" fill={color} />
    <path d="M3 2.5C3 2.36739 3.05268 2.24021 3.14645 2.14645C3.24021 2.05268 3.36739 2 3.5 2H4C4.13261 2 4.25979 1.94732 4.35355 1.85355C4.44732 1.75979 4.5 1.63261 4.5 1.5C4.5 1.36739 4.44732 1.24021 4.35355 1.14645C4.25979 1.05268 4.13261 1 4 1H3.5C3.10218 1 2.72064 1.15804 2.43934 1.43934C2.15804 1.72064 2 2.10218 2 2.5V14.5C2 14.8978 2.15804 15.2794 2.43934 15.5607C2.72064 15.842 3.10218 16 3.5 16H12.5C12.8978 16 13.2794 15.842 13.5607 15.5607C13.842 15.2794 14 14.8978 14 14.5V2.5C14 2.10218 13.842 1.72064 13.5607 1.43934C13.2794 1.15804 12.8978 1 12.5 1H12C11.8674 1 11.7402 1.05268 11.6464 1.14645C11.5527 1.24021 11.5 1.36739 11.5 1.5C11.5 1.63261 11.5527 1.75979 11.6464 1.85355C11.7402 1.94732 11.8674 2 12 2H12.5C12.6326 2 12.7598 2.05268 12.8536 2.14645C12.9473 2.24021 13 2.36739 13 2.5V14.5C13 14.6326 12.9473 14.7598 12.8536 14.8536C12.7598 14.9473 12.6326 15 12.5 15H3.5C3.36739 15 3.24021 14.9473 3.14645 14.8536C3.05268 14.7598 3 14.6326 3 14.5V2.5Z" fill={color} />
    <path d="M10.2929 6.29289C10.1054 6.48043 10 6.73478 10 7V12C10 12.2652 10.1054 12.5196 10.2929 12.7071C10.4804 12.8946 10.7348 13 11 13C11.2652 13 11.5196 12.8946 11.7071 12.7071C11.8946 12.5196 12 12.2652 12 12V7C12 6.73478 11.8946 6.48043 11.7071 6.29289C11.5196 6.10536 11.2652 6 11 6C10.7348 6 10.4804 6.10536 10.2929 6.29289Z" fill={color} />
    <path d="M4.29289 10.2929C4.10536 10.4804 4 10.7348 4 11V12C4 12.2652 4.10536 12.5196 4.29289 12.7071C4.48043 12.8946 4.73478 13 5 13C5.26522 13 5.51957 12.8946 5.70711 12.7071C5.89464 12.5196 6 12.2652 6 12V11C6 10.7348 5.89464 10.4804 5.70711 10.2929C5.51957 10.1054 5.26522 10 5 10C4.73478 10 4.48043 10.1054 4.29289 10.2929Z" fill={color} />
    <path d="M7.29289 8.29289C7.48043 8.10536 7.73478 8 8 8C8.26522 8 8.51957 8.10536 8.70711 8.29289C8.89464 8.48043 9 8.73478 9 9V12C9 12.2652 8.89464 12.5196 8.70711 12.7071C8.51957 12.8946 8.26522 13 8 13C7.73478 13 7.48043 12.8946 7.29289 12.7071C7.10536 12.5196 7 12.2652 7 12V9C7 8.73478 7.10536 8.48043 7.29289 8.29289Z" fill={color} />
  </svg>
)

const IconSettings = ({ color = "white" }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_2110_24726)">
      <rect width="16" height="16" fill="white" fillOpacity="0.01" />
      <g clipPath="url(#clip1_2110_24726)">
        <path fillRule="evenodd" clipRule="evenodd" d="M7.9995 4.7535C7.57323 4.7535 7.15113 4.83746 6.75731 5.00059C6.36349 5.16371 6.00565 5.40281 5.70423 5.70423C5.40281 6.00565 5.16371 6.36349 5.00059 6.75731C4.83746 7.15113 4.7535 7.57323 4.7535 7.9995C4.7535 8.42577 4.83746 8.84787 5.00059 9.24169C5.16371 9.63551 5.40281 9.99335 5.70423 10.2948C6.00565 10.5962 6.36349 10.8353 6.75731 10.9984C7.15113 11.1615 7.57323 11.2455 7.9995 11.2455C8.86039 11.2455 9.68603 10.9035 10.2948 10.2948C10.9035 9.68603 11.2455 8.86039 11.2455 7.9995C11.2455 7.13861 10.9035 6.31297 10.2948 5.70423C9.68603 5.09549 8.86039 4.7535 7.9995 4.7535ZM5.7535 7.9995C5.7535 7.40382 5.99013 6.83254 6.41134 6.41134C6.83254 5.99013 7.40382 5.7535 7.9995 5.7535C8.59518 5.7535 9.16646 5.99013 9.58766 6.41134C10.0089 6.83254 10.2455 7.40382 10.2455 7.9995C10.2455 8.59518 10.0089 9.16645 9.58766 9.58766C9.16646 10.0089 8.59518 10.2455 7.9995 10.2455C7.40382 10.2455 6.83254 10.0089 6.41134 9.58766C5.99013 9.16645 5.7535 8.59518 5.7535 7.9995Z" fill={color} />
        <path fillRule="evenodd" clipRule="evenodd" d="M9.7955 1.3425C9.2685 -0.4475 6.7305 -0.4475 6.2035 1.3425L6.1095 1.6615C6.0727 1.78645 6.0084 1.90158 5.92132 1.99846C5.83424 2.09533 5.72658 2.17149 5.60624 2.22135C5.4859 2.27121 5.35593 2.29351 5.22585 2.28662C5.09578 2.27972 4.96889 2.24381 4.8545 2.1815L4.5625 2.0215C2.9225 1.1295 1.1295 2.9235 2.0225 4.5625L2.1815 4.8545C2.24381 4.96889 2.27972 5.09578 2.28662 5.22585C2.29351 5.35593 2.27121 5.4859 2.22135 5.60624C2.17149 5.72658 2.09533 5.83424 1.99846 5.92132C1.90158 6.0084 1.78645 6.0727 1.6615 6.1095L1.3425 6.2035C-0.4475 6.7305 -0.4475 9.2685 1.3425 9.7955L1.6615 9.8895C1.78645 9.9263 1.90158 9.9906 1.99846 10.0777C2.09533 10.1648 2.17149 10.2724 2.22135 10.3928C2.27121 10.5131 2.29351 10.6431 2.28662 10.7731C2.27972 10.9032 2.24381 11.0301 2.1815 11.1445L2.0215 11.4365C1.1295 13.0765 2.9225 14.8705 4.5625 13.9765L4.8545 13.8175C4.96889 13.7552 5.09578 13.7193 5.22585 13.7124C5.35593 13.7055 5.4859 13.7278 5.60624 13.7776C5.72658 13.8275 5.83424 13.9037 5.92132 14.0005C6.0084 14.0974 6.0727 14.2125 6.1095 14.3375L6.2035 14.6565C6.7305 16.4465 9.2685 16.4465 9.7955 14.6565L9.8895 14.3375C9.9263 14.2125 9.9906 14.0974 10.0777 14.0005C10.1648 13.9037 10.2724 13.8275 10.3928 13.7776C10.5131 13.7278 10.6431 13.7055 10.7731 13.7124C10.9032 13.7193 11.0301 13.7552 11.1445 13.8175L11.4365 13.9775C13.0765 14.8705 14.8705 13.0755 13.9765 11.4365L13.8175 11.1445C13.7552 11.0301 13.7193 10.9032 13.7124 10.7731C13.7055 10.6431 13.7278 10.5131 13.7776 10.3928C13.8275 10.2724 13.9037 10.1648 14.0005 10.0777C14.0974 9.9906 14.2125 9.9263 14.3375 9.8895L14.6565 9.7955C16.4465 9.2685 16.4465 6.7305 14.6565 6.2035L14.3375 6.1095C14.2125 6.0727 14.0974 6.0084 14.0005 5.92132C13.9037 5.83424 13.8275 5.72658 13.7776 5.60624C13.7278 5.4859 13.7055 5.35593 13.7124 5.22585C13.7193 5.09578 13.7552 4.96889 13.8175 4.8545L13.9775 4.5625C14.8705 2.9225 13.0755 1.1295 11.4365 2.0225L11.1445 2.1815C11.0301 2.24381 10.9032 2.27972 10.7731 2.28662C10.6431 2.29351 10.5131 2.27121 10.3928 2.22135C10.2724 2.17149 10.1648 2.09533 10.0777 1.99846C9.9906 1.90158 9.9263 1.78645 9.8895 1.6615L9.7955 1.3425ZM7.1625 1.6255C7.4085 0.7905 8.5905 0.7905 8.8365 1.6255L8.9305 1.9445C9.00952 2.21259 9.14754 2.45959 9.33443 2.6674C9.52132 2.87521 9.75235 3.03856 10.0106 3.14548C10.2688 3.2524 10.5477 3.30017 10.8268 3.28529C11.1059 3.27041 11.3781 3.19326 11.6235 3.0595L11.9145 2.8995C12.6785 2.4845 13.5145 3.3195 13.0985 4.0845L12.9395 4.3765C12.8059 4.62193 12.729 4.89413 12.7143 5.17316C12.6995 5.45218 12.7474 5.73097 12.8544 5.98908C12.9615 6.2472 13.1249 6.4781 13.3327 6.66488C13.5405 6.85165 13.7875 6.98956 14.0555 7.0685L14.3735 7.1625C15.2085 7.4085 15.2085 8.5905 14.3735 8.8365L14.0545 8.9305C13.7864 9.00952 13.5394 9.14754 13.3316 9.33443C13.1238 9.52132 12.9604 9.75235 12.8535 10.0106C12.7466 10.2688 12.6988 10.5477 12.7137 10.8268C12.7286 11.1059 12.8057 11.3781 12.9395 11.6235L13.0995 11.9145C13.5145 12.6785 12.6795 13.5145 11.9145 13.0985L11.6235 12.9395C11.378 12.8057 11.1057 12.7286 10.8266 12.7138C10.5474 12.699 10.2685 12.7469 10.0103 12.8539C9.75204 12.9609 9.52102 13.1244 9.33418 13.3323C9.14734 13.5402 9.00941 13.7873 8.9305 14.0555L8.8365 14.3735C8.5905 15.2085 7.4085 15.2085 7.1625 14.3735L7.0685 14.0545C6.98944 13.7866 6.85145 13.5397 6.66463 13.332C6.47781 13.1243 6.24689 12.961 5.98879 12.8541C5.73069 12.7472 5.45194 12.6994 5.17297 12.7141C4.894 12.7289 4.62186 12.8059 4.3765 12.9395L4.0845 13.0995C3.3205 13.5145 2.4845 12.6795 2.9005 11.9145L3.0595 11.6235C3.19345 11.3781 3.27075 11.1057 3.28573 10.8265C3.3007 10.5473 3.25297 10.2683 3.14604 10.0099C3.03911 9.75158 2.87569 9.52044 2.66778 9.33348C2.45986 9.14652 2.21272 9.00849 1.9445 8.9295L1.6255 8.8355C0.7905 8.5895 0.7905 7.4075 1.6255 7.1615L1.9445 7.0675C2.21231 6.98841 2.45904 6.85044 2.66664 6.66369C2.87425 6.47694 3.03746 6.24613 3.14435 5.98816C3.25124 5.73018 3.2991 5.45157 3.28442 5.17272C3.26973 4.89387 3.19289 4.62182 3.0595 4.3765L2.8995 4.0845C2.4845 3.3205 3.3195 2.4845 4.0845 2.9005L4.3765 3.0595C4.62186 3.19308 4.894 3.27007 5.17297 3.28485C5.45194 3.29963 5.73069 3.25182 5.98879 3.14492C6.24689 3.03801 6.47781 2.87473 6.66463 2.66702C6.85145 2.45931 6.98944 2.21245 7.0685 1.9445L7.1625 1.6255Z" fill={color} />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_2110_24726"><rect width="16" height="16" fill="white" /></clipPath>
      <clipPath id="clip1_2110_24726"><rect width="16" height="16" fill="white" /></clipPath>
    </defs>
  </svg>
)

const IconLogout = () => (
  <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1459_7937)">
      <path d="M21.5361 18.619H19.6531C19.5245 18.619 19.404 18.6752 19.3236 18.7743C19.1361 19.002 18.9352 19.2217 18.7236 19.4306C17.8581 20.2969 16.833 20.9873 15.7049 21.4636C14.5361 21.9573 13.2799 22.2105 12.0111 22.2083C10.7281 22.2083 9.48521 21.9565 8.31735 21.4636C7.18921 20.9873 6.16407 20.2969 5.2986 19.4306C4.43159 18.5672 3.74025 17.5438 3.26289 16.4172C2.76735 15.2493 2.51824 14.0092 2.51824 12.7261C2.51824 11.4431 2.77003 10.2029 3.26289 9.03505C3.73967 7.90737 4.42539 6.89219 5.2986 6.02166C6.17182 5.15112 7.18699 4.4654 8.31735 3.98862C9.48521 3.49576 10.7281 3.24398 12.0111 3.24398C13.2941 3.24398 14.537 3.49308 15.7049 3.98862C16.8352 4.4654 17.8504 5.15112 18.7236 6.02166C18.9352 6.23326 19.1334 6.45291 19.3236 6.67791C19.404 6.77701 19.5272 6.83326 19.6531 6.83326H21.5361C21.7049 6.83326 21.8093 6.64576 21.7156 6.5038C19.6611 3.31094 16.0665 1.19755 11.9816 1.20826C5.56378 1.22433 0.418244 6.43416 0.482529 12.844C0.546815 19.152 5.68432 24.244 12.0111 24.244C16.0852 24.244 19.6638 22.1333 21.7156 18.9484C21.8066 18.8065 21.7049 18.619 21.5361 18.619ZM23.9174 12.5574L20.1165 9.55737C19.9745 9.44487 19.7682 9.54666 19.7682 9.72612V11.7618H11.3575C11.2397 11.7618 11.1432 11.8583 11.1432 11.9761V13.4761C11.1432 13.594 11.2397 13.6904 11.3575 13.6904H19.7682V15.7261C19.7682 15.9056 19.9772 16.0074 20.1165 15.8949L23.9174 12.8949C23.943 12.8748 23.9637 12.8492 23.9779 12.82C23.9922 12.7907 23.9996 12.7586 23.9996 12.7261C23.9996 12.6936 23.9922 12.6615 23.9779 12.6323C23.9637 12.603 23.943 12.5774 23.9174 12.5574Z" fill="white" />
    </g>
    <defs><clipPath id="clip0_1459_7937"><rect width="24" height="24" fill="white" transform="translate(0 0.724854)" /></clipPath></defs>
  </svg>
)

const ChevronIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M11.3549 1.64592C11.4015 1.69236 11.4384 1.74754 11.4636 1.80828C11.4888 1.86903 11.5018 1.93415 11.5018 1.99992C11.5018 2.06568 11.4888 2.13081 11.4636 2.19155C11.4384 2.2523 11.4015 2.30747 11.3549 2.35392L5.70789 7.99992L11.3549 13.6459C11.4488 13.7398 11.5015 13.8671 11.5015 13.9999C11.5015 14.1327 11.4488 14.26 11.3549 14.3539C11.261 14.4478 11.1337 14.5005 11.0009 14.5005C10.8681 14.5005 10.7408 14.4478 10.6469 14.3539L4.64689 8.35392C4.60033 8.30747 4.56339 8.2523 4.53818 8.19155C4.51297 8.13081 4.5 8.06568 4.5 7.99992C4.5 7.93415 4.51297 7.86903 4.53818 7.80828C4.56339 7.74754 4.60033 7.69236 4.64689 7.64592L10.6469 1.64592C10.6933 1.59935 10.7485 1.56241 10.8093 1.5372C10.87 1.512 10.9351 1.49902 11.0009 1.49902C11.0667 1.49902 11.1318 1.512 11.1925 1.5372C11.2533 1.56241 11.3084 1.59935 11.3549 1.64592Z" fill="#212529" />
  </svg>
)


// ─── Main Component ───────────────────────────────────────────────────────────
export default function MenuHR({ menuOpen = false, onClose }: MenuHRProps) {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const base = `/HREST/${system}`
  const mc = "white"
  const dc = "#351964"

  const go = (url: string) => (e: any) => {
    e.preventDefault()
    onClose?.()
    setTimeout(() => (window.location.href = url), 0)
  }

  return (
    <div className="nav-section e-staff">
      <div id="loading-container" />

      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 99,
          background: "rgba(0,0,0,0.4)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.2s",
        }}
      />

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <div className="top-section">

          <Link href={`${base}/Profile`} className="name" onClick={go(`${base}/Profile`)}>
            <div>Username</div>
            <div>E-Staff Travel</div>
          </Link>

          <nav>
            <ul>

              <li>
                <Link className="menu-item" href={`${base}/Dashboard`} onClick={go(`${base}/Dashboard`)}>
                  <span><IconDashboard color={mc} /></span>
                  <span>Dashboard</span>
                </Link>
              </li>

              <li>
                <Link className="menu-item" href={`${base}/Announcement`} onClick={go(`${base}/Announcement`)}>
                  <span><IconAnnouncement color={mc} /></span>
                  <span>Announcement</span>
                </Link>
              </li>

              <li>
                <Link className="menu-item" href={`${base}/TicketRights`} onClick={go(`${base}/TicketRights`)}>
                  <span><IconTicket color={mc} /></span>
                  <span>Entitled Tickets</span>
                </Link>
              </li>

              <li>
                <Link className="menu-item" href={`${base}/InquireFare`} onClick={go(`${base}/InquireFare`)}>
                  <span><IconInquire color={mc} /></span>
                  <span>Inquire Fare</span>
                </Link>
              </li>

              <HasSubMenu label="My Trip" icon={<IconMyTrip color={mc} />}>
                <li><Link href={`${base}/MyTrip/New`} onClick={go(`${base}/MyTrip/New`)}>New Trip</Link></li>
                <li><Link href={`${base}/MyTrip/TicketOnHand`} onClick={go(`${base}/MyTrip/TicketOnHand`)}>Ticket On Hand</Link></li>
                <li><Link href={`${base}/MyTrip/History`} onClick={go(`${base}/MyTrip/History`)}>History</Link></li>
              </HasSubMenu>

              <HasSubMenu label="Flight" icon={<IconFlight color={mc} />}>
                <li><Link href={`${base}/Flight`} onClick={go(`${base}/Flight`)}>Flight Information</Link></li>
                <li><Link href={`${base}/Flight/Info`} onClick={go(`${base}/Flight/Info`)}>ID Flight Info</Link></li>
                <li><Link href={`${base}/Flight/Change`} onClick={go(`${base}/Flight/Change`)}>Change Flight</Link></li>
                <li><Link href={`${base}/Flight/Cancel`} onClick={go(`${base}/Flight/Cancel`)}>Cancel Flight</Link></li>
              </HasSubMenu>

              <HasSubMenu label="Register" icon={<IconRegister color={mc} />}>
                <li><Link href={`${base}/Register/Child`} onClick={go(`${base}/Register/Child`)}>Child</Link></li>
                <li><Link href={`${base}/Register/Companion`} onClick={go(`${base}/Register/Companion`)}>Companion</Link></li>
              </HasSubMenu>

              <HasSubMenu label="Reports" icon={<IconReports color={mc} />}>
                <li><Link href={`${base}/Reports/StrReport`} onClick={go(`${base}/Reports/StrReport`)}>STR Report</Link></li>
                <li><Link href={`${base}/Reports/SummaryTicketTypeReport`} onClick={go(`${base}/Reports/SummaryTicketTypeReport`)}>Summary Ticket Type</Link></li>
                <li><Link href={`${base}/Reports/MyIDTravelRegisterReport`} onClick={go(`${base}/Reports/MyIDTravelRegisterReport`)}>myIDTravel for EX-Staff</Link></li>
                <li><Link href={`${base}/RequestRefund`} onClick={go(`${base}/RequestRefund`)}>Request Refund</Link></li>
              </HasSubMenu>

              <HasSubMenu label="Settings" icon={<IconSettings color={mc} />}>
                <SubSubMenu label="Announcement">
                  <li><Link href={`${base}/Settings/Announcement/News`} onClick={go(`${base}/Settings/Announcement/News`)}>News</Link></li>
                  <li><Link href={`${base}/Settings/Announcement/Circular`} onClick={go(`${base}/Settings/Announcement/Circular`)}>Circular</Link></li>
                  <li><Link href={`${base}/Settings/Announcement/UserGuide`} onClick={go(`${base}/Settings/Announcement/UserGuide`)}>User Guide</Link></li>
                  <li><Link href={`${base}/Settings/Announcement/Alert`} onClick={go(`${base}/Settings/Announcement/Alert`)}>Alert</Link></li>
                </SubSubMenu>

                <li><Link href={`${base}/Settings/Authorize`} onClick={go(`${base}/Settings/Authorize`)}>Authorize</Link></li>

                <SubSubMenu label="Configuration">
                  <li><Link href={`${base}/Settings/Configs/Airport`} onClick={go(`${base}/Settings/Configs/Airport`)}>Airport</Link></li>
                  <li><Link href={`${base}/Settings/Configs/CityAirport`} onClick={go(`${base}/Settings/Configs/CityAirport`)}>City Airport</Link></li>
                  <li><Link href={`${base}/Settings/Configs/FamilyCode`} onClick={go(`${base}/Settings/Configs/FamilyCode`)}>Family Code</Link></li>
                  <li><Link href={`${base}/Settings/Configs/PenaltyCode`} onClick={go(`${base}/Settings/Configs/PenaltyCode`)}>Penalty Code</Link></li>
                  <li><Link href={`${base}/Settings/Configs/Route`} onClick={go(`${base}/Settings/Configs/Route`)}>Route</Link></li>
                  <li><Link href={`${base}/Settings/Configs/SpecialCode`} onClick={go(`${base}/Settings/Configs/SpecialCode`)}>Special Code</Link></li>
                  <li><Link href={`${base}/Settings/Configs/StationCode`} onClick={go(`${base}/Settings/Configs/StationCode`)}>Country Code</Link></li>
                  <li><Link href={`${base}/Settings/Configs/TerminationCode`} onClick={go(`${base}/Settings/Configs/TerminationCode`)}>Termination Code</Link></li>
                  <li><Link href={`${base}/Settings/Configs/TicketType`} onClick={go(`${base}/Settings/Configs/TicketType`)}>Ticket Type</Link></li>
                  <li><Link href={`${base}/Settings/Configs/WorkLocation`} onClick={go(`${base}/Settings/Configs/WorkLocation`)}>Work Location (HKT/KBV)</Link></li>
                </SubSubMenu>

                <SubSubMenu label="Master Data">
                  <li><Link href={`${base}/Settings/Master/ActivityLog`} onClick={go(`${base}/Settings/Master/ActivityLog`)}>Activity Log</Link></li>
                  <li><Link href={`${base}/Settings/Master/Embargo`} onClick={go(`${base}/Settings/Master/Embargo`)}>Embargo</Link></li>
                  <li><Link href={`${base}/Settings/Master/General`} onClick={go(`${base}/Settings/Master/General`)}>General</Link></li>
                  <li><Link href={`${base}/Settings/Master/Level`} onClick={go(`${base}/Settings/Master/Level`)}>Level</Link></li>
                  <li><Link href={`${base}/Settings/Master/Payment`} onClick={go(`${base}/Settings/Master/Payment`)}>Payment</Link></li>
                  <li><Link href={`${base}/Settings/Master/Priority`} onClick={go(`${base}/Settings/Master/Priority`)}>Priority</Link></li>
                  <li><Link href={`${base}/Settings/Master/SpecialID`} onClick={go(`${base}/Settings/Master/SpecialID`)}>Special ID</Link></li>
                  <li><Link href={`${base}/Settings/Master/TicketByAdmin`} onClick={go(`${base}/Settings/Master/TicketByAdmin`)}>Ticket</Link></li>
                  <li><Link href={`${base}/Settings/Master/ServiceCargo`} onClick={go(`${base}/Settings/Master/ServiceCargo`)}>Service Cargo</Link></li>
                </SubSubMenu>

                <li><Link href={`${base}/Settings/Companion`} onClick={go(`${base}/Settings/Companion`)}>Companion</Link></li>
              </HasSubMenu>

            </ul>
          </nav>
        </div>

        <div className="bottom-section">
          <Link href={`${base}/LogOut`} className="menu-item" onClick={go(`${base}/LogOut`)}>
            <span><IconLogout /></span>
            <span>Logout</span>
          </Link>
        </div>
      </div>


      {/* ════════════════════════════════════════
          DESKTOP MENU
      ════════════════════════════════════════ */}
      <div className="desktop-menu">
        <div className="container-fluid">
          <ul>

            {/* Dashboard */}
            <li>
              <Link href={`${base}/Dashboard`} className="menu-item">
                <span><IconDashboard color={dc} /></span>
                <span>Dashboard</span>
              </Link>
            </li>

            {/* Announcement */}
            <li>
              <Link href={`${base}/Announcement`} className="menu-item">
                <span><IconAnnouncement color={dc} /></span>
                <span>Announcement</span>
              </Link>
            </li>

            {/* Entitled Tickets */}
            <li>
              <Link href={`${base}/TicketRights`} className="menu-item">
                <span><IconTicket color={dc} /></span>
                <span>Entitled Tickets</span>
              </Link>
            </li>

            {/* Inquire Fare */}
            <li>
              <Link href={`${base}/InquireFare`} className="menu-item">
                <span><IconInquire color={dc} /></span>
                <span>Inquire Fare</span>
              </Link>
            </li>

            {/* My Trip */}
            <li className="has-sub">
              <div className="menu-item">
                <span><IconMyTrip color={dc} /></span>
                <span>My Trip</span>
              </div>
              <div className="sub-menu">
                <ul>
                  <li><Link href={`${base}/MyTrip/New`}>New Trip</Link></li>
                  <li><Link href={`${base}/MyTrip/TicketOnHand`}>Ticket On hand</Link></li>
                  <li><Link href={`${base}/MyTrip/History`}>History</Link></li>
                </ul>
              </div>
            </li>

            {/* Flight */}
            <li className="has-sub">
              <div className="menu-item">
                <span><IconFlight color={dc} /></span>
                <span>Flight</span>
              </div>
              <div className="sub-menu">
                <ul>
                  <li><Link href={`${base}/Flight`}>Flight Information</Link></li>
                  <li><Link href={`${base}/Flight/Info`}>ID Flight Info</Link></li>
                  <li><Link href={`${base}/Flight/Change`}>Change Flight</Link></li>
                  <li><Link href={`${base}/Flight/Cancel`}>Cancel Flight</Link></li>
                </ul>
              </div>
            </li>

            {/* Register */}
            <li className="has-sub">
              <div className="menu-item">
                <span><IconRegister color={dc} /></span>
                <span>Register</span>
              </div>
              <div className="sub-menu">
                <ul>
                  <li><Link href={`${base}/Register/Child`}>Child</Link></li>
                  <li><Link href={`${base}/Register/Companion`}>Companion</Link></li>
                </ul>
              </div>
            </li>

            {/* Reports */}
            <li className="has-sub align-right">
              <div className="menu-item">
                <span><IconReports color={dc} /></span>
                <span>Reports</span>
              </div>
              <div className="sub-menu">
                <ul>
                  <li><Link href={`${base}/Reports/StrReport`}>STR Report</Link></li>
                  <li><Link href={`${base}/Reports/SummaryTicketTypeReport`}>Summary Ticket Type</Link></li>
                  <li><Link href={`${base}/Reports/MyIDTravelRegisterReport`}>myIDTravel for EX-Staff</Link></li>
                  <li><Link href={`${base}/RequestRefund`}>Request Refund</Link></li>
                </ul>
              </div>
            </li>

            {/* Settings */}
            <li className="has-sub align-right">
              <div className="menu-item">
                <span><IconSettings color={dc} /></span>
                <span>Settings</span>
              </div>
              <div className="sub-menu">
                <ul>

                  <li className="has-sub-sub-menu">
                    <div>
                      <span className="icon"><ChevronIcon /></span>
                      <span>Announcement</span>
                    </div>
                    <div className="sub-sub-menu">
                      <ul>
                        <li><Link href={`${base}/Settings/Announcement/News`}>News</Link></li>
                        <li><Link href={`${base}/Settings/Announcement/Circular`}>Circular</Link></li>
                        <li><Link href={`${base}/Settings/Announcement/UserGuide`}>User Guide</Link></li>
                        <li><Link href={`${base}/Settings/Announcement/Alert`}>Alert</Link></li>
                      </ul>
                    </div>
                  </li>

                  <li className="no-sub-sub">
                    <Link href={`${base}/Settings/Authorize`}>Authorize</Link>
                  </li>

                  <li className="has-sub-sub-menu">
                    <div>
                      <span className="icon"><ChevronIcon /></span>
                      <span>Configuration</span>
                    </div>
                    <div className="sub-sub-menu">
                      <ul>
                        <li><Link href={`${base}/Settings/Configs/Airport`}>Airport</Link></li>
                        <li><Link href={`${base}/Settings/Configs/CityAirport`}>City Airport</Link></li>
                        <li><Link href={`${base}/Settings/Configs/FamilyCode`}>Family Code</Link></li>
                        <li><Link href={`${base}/Settings/Configs/PenaltyCode`}>Penalty Code</Link></li>
                        <li><Link href={`${base}/Settings/Configs/Route`}>Route</Link></li>
                        <li><Link href={`${base}/Settings/Configs/SpecialCode`}>Special Code</Link></li>
                        <li><Link href={`${base}/Settings/Configs/StationCode`}>Country Code</Link></li>
                        <li><Link href={`${base}/Settings/Configs/TerminationCode`}>Termination Code</Link></li>
                        <li><Link href={`${base}/Settings/Configs/TicketType`}>Ticket Type</Link></li>
                        <li><Link href={`${base}/Settings/Configs/WorkLocation`}>Work Location (HKT/KBV)</Link></li>
                      </ul>
                    </div>
                  </li>

                  <li className="has-sub-sub-menu">
                    <div>
                      <span className="icon"><ChevronIcon /></span>
                      <span>Master Data</span>
                    </div>
                    <div className="sub-sub-menu">
                      <ul>
                        <li><Link href={`${base}/Settings/Master/ActivityLog`}>Activity Log</Link></li>
                        <li><Link href={`${base}/Settings/Master/Embargo`}>Embargo</Link></li>
                        <li><Link href={`${base}/Settings/Master/General`}>General</Link></li>
                        <li><Link href={`${base}/Settings/Master/Level`}>Level</Link></li>
                        <li><Link href={`${base}/Settings/Master/Payment`}>Payment</Link></li>
                        <li><Link href={`${base}/Settings/Master/Priority`}>Priority</Link></li>
                        <li><Link href={`${base}/Settings/Master/SpecialID`}>Special ID</Link></li>
                        <li><Link href={`${base}/Settings/Master/TicketByAdmin`}>Ticket</Link></li>
                        <li><Link href={`${base}/Settings/Master/ServiceCargo`}>Service Cargo</Link></li>
                      </ul>
                    </div>
                  </li>

                  <li className="no-sub-sub">
                    <Link href={`${base}/Settings/Companion`}>Companion</Link>
                  </li>

                </ul>
              </div>
            </li>

          </ul>
        </div>
      </div>
      {/* /desktop-menu */}

    </div>
  )
}