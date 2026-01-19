"use client"

import { useEffect, useState } from "react"
import type { Weapon } from "@/types/player"
import { fetchWeapons } from "@/services/bf6"

export function useWeapons() {
    const [weapons, setWeapons] = useState<Weapon[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function loadWeapons() {
            try {
                setLoading(true)
                const result = await fetchWeapons()
                setWeapons(result)
            } catch (err) {
                setError("Could not load weapons list")
            } finally {
                setLoading(false)
            }
        }
        loadWeapons()
    }, [])

    return { weapons, loading, error }
}