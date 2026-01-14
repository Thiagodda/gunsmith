"use client"

import { useState } from "react"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type Weapon = {
    id: string
    weaponName: string
    type: string
    image: string
    kills: number
    accuracy: string
}

type PlayerResponse = {
    userId: string
    userName: string
    platform: string
    hasResults: boolean
    weapons: Weapon[]
}

export default function PlayerStats() {
    const [playerName, setPlayerName] = useState("")
    const [data, setData] = useState<PlayerResponse | null>(null)
    const [loading, setLoading] = useState(false)

    async function handleSubmit() {
        if (!playerName) return

        setLoading(true)

        const res = await fetch(
            `https://api.gametools.network/bf6/stats/?categories=multiplayer&raw=false&format_values=true&name=${playerName}&platform=pc&skip_battlelog=true`
        )

        const json: PlayerResponse = await res.json()
        setData(json)
        setLoading(false)
    }

    return (
        <div className="flex flex-col gap-6">
            {/* Input */}
            <div className="flex gap-2">
                <Input
                    placeholder="Gamer ID"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                />
                <Button onClick={handleSubmit} disabled={loading} variant="outline">
                    {loading ? "Loading..." : "Go"}
                </Button>
            </div>

            {/* Player Info */}
            {data?.hasResults && (
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">
                        {data.userName} ({data.platform})
                    </h2>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {data.weapons.slice(0, 6).map((weapon) => (
                            <li
                                key={weapon.id}
                                className="flex items-center gap-4 rounded border p-3"
                            >
                                <Image
                                    src={weapon.image}
                                    alt={weapon.weaponName}
                                    width={64}
                                    height={64}
                                />
                                <div>
                                    <p className="font-medium">{weapon.weaponName}</p>
                                    <p className="text-sm text-zinc-500">
                                        Kills: {weapon.kills} • Accuracy: {weapon.accuracy}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}