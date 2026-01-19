import type { PlayerResponse, Weapon } from "@/types/player"

const BASE_URL = "https://api.gametools.network/bf6/stats"
const WEAPONS_URL =
    "https://api.gametools.network/bf6/stats/?categories=multiplayer&raw=false&format_values=true&name=iiTzArcur"


export async function fetchPlayerStats(
    playerName: string,
    platform: "pc" | "ps" | "xbox" = "pc"
): Promise<PlayerResponse> {
    if (!playerName) {
        throw new Error("Player name is required")
    }

    const url = `${BASE_URL}/?categories=multiplayer&raw=false&format_values=true&name=${encodeURIComponent(
        playerName
    )}&platform=xboxone&skip_battlelog=true`

    const res = await fetch(url)

    if (!res.ok) {
        throw new Error("Failed to fetch player stats")
    }

    return res.json()
}


export async function fetchWeapons(): Promise<Weapon[]> {
    const res = await fetch(WEAPONS_URL)

    if (!res.ok) {
        throw new Error("Failed to fetch weapons")
    }

    const data = await res.json()

    return data.weapons
}