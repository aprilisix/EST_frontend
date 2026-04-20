export type CodeDescItem = {
  txid: string
  code: string
  desc: string
  createdDate: string | null
  createdBy: string | null
  modDate: string | null
  modBy: string | null
}

export function filterCodeDescItems(items: CodeDescItem[], keyword: string) {
  if (!keyword.trim()) return items
  const kw = keyword.trim().toLowerCase()
  return items.filter(
    (i) =>
      i.code.toLowerCase().includes(kw) ||
      i.desc.toLowerCase().includes(kw)
  )
}

export function paginateCodeDescItems(
  items: CodeDescItem[],
  currentPage: number,
  perPage: number
) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    currentPage: safePage,
    totalPages,
    perPage,
  }
}

function nullSafe(val: string | null | undefined) {
  if (!val || val === "null" || val === "NULL") return ""
  return val
}

export function toDisplayItem(item: CodeDescItem) {
  return {
    ...item,
    createdDate: nullSafe(item.createdDate),
    createdBy: nullSafe(item.createdBy),
    modDate: nullSafe(item.modDate),
    modBy: nullSafe(item.modBy),
  }
}