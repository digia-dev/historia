import type { RasaSession } from '@domain/entities/RasaSession'

export interface IRasaSessionRepository {
  findById(id: string): Promise<RasaSession | null>
  findByUserId(userId: string): Promise<RasaSession[]>
  create(session: RasaSession): Promise<RasaSession>
  update(session: RasaSession): Promise<RasaSession>
}
