// Server Component
export default function FailedCard({ message }: { message: string }) {
  return (
    <div className="result-card failed">
      <div className="icon">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <rect width="64" height="64" rx="32" fill="#BC0909" fillOpacity="0.5" />
          <rect x="8" y="8" width="48" height="48" rx="24" fill="#BC0909" />
          <path
            d="M20.6641 20.6641C19.7786 21.5496 19.7786 22.9853 20.6641 23.8708L28.7933 32L20.6641 40.1293C19.7786 41.0147 19.7786 42.4505 20.6641 43.3359C21.5496 44.2214 22.9853 44.2214 23.8708 43.3359L32 35.2066L40.1293 43.3359C41.0147 44.2214 42.4505 44.2214 43.3359 43.3359C44.2214 42.4505 44.2214 41.0147 43.3359 40.1293L35.2066 32L43.3359 23.8708C44.2214 22.9853 44.2214 21.5497 43.3359 20.6642C42.4502 19.7787 41.0147 19.7787 40.1293 20.6642L32 28.7933L23.8708 20.6641C22.9853 19.7786 21.5496 19.7786 20.6641 20.6641Z"
            fill="white"
          />
        </svg>
      </div>
      <div className="title">Payment Have been Cancelled</div>
      {message && <div className="error-detail">Detail : {message}</div>}
    </div>
  )
}