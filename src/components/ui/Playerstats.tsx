"use client"

import { useState } from "react"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { usePlayerStats } from "@/hooks/usePlayerStats"
import { DropdownMenu, DropdownMenuItem, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuTrigger } from "./dropdown-menu"


export default function PlayerStats() {

    const [playerName, setPlayerName] = useState("")
    const { data, loading, error, getPlayerStats } = usePlayerStats()

    return (
        <div className="flex flex-col gap-6">
            {/* Input */}
            <div className="flex gap-2">
                <Input
                    placeholder="Gamer ID"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                />
                <DropdownMenu>
                    <DropdownMenuTrigger><Button variant="outline">Open</Button></DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuCheckboxItem>Xbox</DropdownMenuCheckboxItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button
                    onClick={() => getPlayerStats(playerName)}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Go"}
                </Button>
            </div>

            {error && (
                <p className="text-sm text-red-500">
                    {error}
                </p>
            )}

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