export type PlayerResponse = {
    userId: string
    userName: string
    platform: string
    hasResults: boolean
    weapons: Weapon[]
}

export type Weapon = {
    id: string
    weaponName: string
    type: string
    image: string
    kills: number
    accuracy: string
}

