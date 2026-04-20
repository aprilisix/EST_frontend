import AuthorizeClientWrapper from "@/components/authorize/AuthorizeClientWrapper"

export default function AuthorizePage() {
  return (
    <main className="config-container">
      <div id="loading-container" />

      <AuthorizeClientWrapper />
    </main>
  )
}