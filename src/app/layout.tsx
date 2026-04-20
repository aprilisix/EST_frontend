// src/app/layout.tsx
import ConditionalLayout from "@/components/layout/ConditionalLayout"
import Script from "next/script"
import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "HREST",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/theme/css/vendor/bootstrap.min.css" />
        <link rel="stylesheet" href="/theme/css/vendor/select2.min.css" />
        <link rel="stylesheet" href="/theme/css/vendor/jquery-ui.min.css" />
        <link rel="stylesheet" href="/theme/css/vendor/toastr.min.css" />
        <link rel="stylesheet" href="/theme/css/vendor/flatpickr.min.css" />
        <link rel="stylesheet" href="/theme/css/font-awesome.min.css" />
        <link rel="stylesheet" href="/theme/css/variable.css" />
        <link rel="stylesheet" href="/theme/css/fonts.css" />
        <link rel="stylesheet" href="/theme/css/header.css" />
        <link rel="stylesheet" href="/theme/css/style.css" />
        <link rel="stylesheet" href="/theme/styles/style.css" />
        <link rel="stylesheet" href="/theme/css/vendor/slidercaptcha.min.css" />
      </head>

      <body>
        <Script src="/theme/js/vendor/jquery-3.7.1.min.js"                strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/bootstrap.bundle.min.js"             strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/jquery-ui.min.js"                    strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/select2.full.min.js"                 strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/toastr.min.js"                       strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/longbow.slidercaptcha.min.js"        strategy="afterInteractive" />
        <Script src="/theme/js/vendor/flatpickr.js"                        strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/flatpickr.monthSelect.js"            strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/chart.umd.min.js"                    strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/chartjs-plugin-datalabels.min.js"    strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/jquery.multi-select.js"              strategy="beforeInteractive" />
        <Script src="/theme/js/vendor/multiselect-dropdown.js"             strategy="beforeInteractive" />
        <Script src="/theme/js/common.js"                                  strategy="beforeInteractive" />

        <ConditionalLayout>
          {children}
        </ConditionalLayout>
      </body>
    </html>
  )
}