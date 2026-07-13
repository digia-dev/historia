import type { RasaPhase } from '@shared/types'

export class RasaMessage {
  constructor(
    public readonly role: 'user' | 'rasa',
    public readonly content: string,
    public readonly phase: RasaPhase,
    public readonly timestamp: Date = new Date()
  ) {}
}

export class RasaSession {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public currentPhase: RasaPhase,
    public messages: RasaMessage[],
    public moodboardUrls: string[],
    public storyKeywords: string[],
    public emotionTags: string[],
    public topNotes: string[],
    public middleNotes: string[],
    public baseNotes: string[],
    public generatedFormula: string | null,
    public perfumeName: string | null,
    public isComplete: boolean = false,
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}
}
