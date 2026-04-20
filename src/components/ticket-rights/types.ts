export interface TicketRightsModel {
  familyName: string
  interGrant: number | string
  interUsed: number | string
  interRemaining: number | string
  domGrant?: number | string
  domUsed?: number | string
  domRemaining?: number | string
  expireDate?: string
  yearOfRights?: string
}