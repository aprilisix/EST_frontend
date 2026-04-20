// Server Component — ข้อความแจ้งเตือน TH/EN
export default function ResultDetail() {
  return (
    <div className="result-detail">
      <p className="title">
        <strong>เพื่อป้องกันถูกปฏิเสธการเดินทาง</strong>
        {/* language modal trigger — handled by client */}
        <a href="#" className="langauge-modal" id="language-modal-btn">
          🌐
        </a>
      </p>
      <p>
        โปรดตรวจสอบผลการขอออกบัตรโดยสารทุกครั้ง
        กรุณาตรวจสอบความถูกต้องของการสำรองที่นั่งและการออกบัตรโดยสาร ดังนี้
      </p>
      <ol>
        <li>
          <p>
            <strong>Click Booking Code</strong>{" "}
            เพื่อตรวจสอบว่าระบบทำสำรองที่นั่งในเส้นทางและเที่ยวบินอย่างถูกต้อง
          </p>
        </li>
        <li>
          <p>
            <strong>Click Link ที่หมายเลขบัตรโดยสาร</strong>{" "}
            เพื่อตรวจสอบว่าระบบออกบัตรโดยสารสำเร็จอย่างถูกต้อง
          </p>
        </li>
      </ol>
      <p className="title">
        <strong>No Show Fee</strong>
      </p>
      <p>
        บัตรโดยสารเส้นทางบินภายในประเทศที่ได้สํารองที่นั่งไว้แล้ว (Confirmed Space)
        และไม่ได้แจ้งยกเลิกการเดินทาง จะถูกปรับค่า No Show Fee ในอัตรา 20%
        ของราคาเต็มของค่าโดยสาร
      </p>
    </div>
  )
}