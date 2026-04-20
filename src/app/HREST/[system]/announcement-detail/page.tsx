import Link from "next/link"
import Image from "next/image"
import { mockNews } from "@/data/mockAnnouncement"

export default async function AnnouncementDetail({
  params,
  searchParams,
}: {
  params: Promise<{ system: string }>
  searchParams: Promise<{ txid?: string }>
}) {
  const { system } = await params
  const { txid = "" } = await searchParams

  const announcement = mockNews.find(
    (item) => String(item.txId) === String(txid)
  )

  if (!announcement) {
    return <div>Announcement not found</div>
  }

  const files = [
    { file: announcement.file1, label: announcement.fileLabel1 },
    { file: announcement.file2, label: announcement.fileLabel2 },
    { file: announcement.file3, label: announcement.fileLabel3 },
    { file: announcement.file4, label: announcement.fileLabel4 },
    { file: announcement.file5, label: announcement.fileLabel5 },
  ].filter((f) => f.file)

  return (
    <main>

      <div className="page-title-with-breadcrumb">
        <div className="container">

          <h5>Announcement</h5>

          <div className="breadcrumb">
            <ul>
              <li>
                <Link href={`/HREST/${system}/Announcement`}>Announcement</Link>
              </li>
              <li>{announcement.contentSubject}</li>
            </ul>
          </div>

        </div>
      </div>

      <div className="content-container">
        <div className="container">
          <div className="content">
            <div className="content-container">

              <div className="announcement-detail">
                <div className="header">

                  <div className="title">
                    <div className="title-pin">
                      {announcement.isNew && (
                        <div className="tag-new">NEW</div>
                      )}
                      {announcement.isPin && (
                        <span>📌</span>
                      )}
                    </div>
                    <span className="title-subject">
                      {announcement.contentSubject}
                    </span>
                  </div>

                  <div className="date-time">
                    Published Date {announcement.publishTimestamp}
                  </div>

                </div>
              </div>

              {announcement.cover && (
                <div className="text-center">
                  <p>
                    <Image
                      src={`/files/${announcement.cover}`}
                      alt=""
                      width={800}
                      height={500}
                      style={{ maxWidth: "100%", height: "auto" }}
                    />
                  </p>
                </div>
              )}

              <br />

              {announcement.contentDetail && (
                <p>{announcement.contentDetail}</p>
              )}

              {files.length > 0 && (
                <div className="download-container">
                  {files.map((f, index) => (
                    <a
                      key={index}
                      href={`/files/${f.file}`}
                      target="_blank"
                      className="download-item"
                    >
                      <div className="img">
                        <Image
                          src="/theme/images/article/article-img.png"
                          alt=""
                          width={60}
                          height={60}
                        />
                      </div>
                      <div className="text">
                        <span>{f.label || f.file}</span>
                      </div>
                    </a>
                  ))}
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

    </main>
  )
}