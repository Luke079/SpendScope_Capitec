export class UpstreamError extends Error {
  readonly status: 400 | 404

  constructor(status: 400 | 404, message: string) {
    super(message)
    this.name = 'UpstreamError'
    this.status = status
  }
}
