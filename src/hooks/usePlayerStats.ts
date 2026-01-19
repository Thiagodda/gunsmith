"use client"

import { useState } from "react"
import type { PlayerResponse } from "@/types/player"
import { fetchPlayerStats } from "@/services/bf6"

export function usePlayerStats() {
    const [data, setData] = useState<PlayerResponse | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function getPlayerStats(playerName: string) {
        try {
            setLoading(true)
            setError(null)
            setData(null)

            const result = await fetchPlayerStats(playerName)

            if (!result.hasResults) {
                throw new Error("No results found for this player")
            }

            setData(result)
        } catch (err) {
            setData(null)
            setError(err instanceof Error ? err.message : "Unknown error")
        } finally {
            setLoading(false)
        }
    }

    return {
        data,
        loading,
        error,
        getPlayerStats,
    }
}
