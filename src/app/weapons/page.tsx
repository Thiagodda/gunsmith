"use client"

import WeaponsList from "@/components/ui/WeaponsList"

export default async function Page() {
    return (
        <div>
            <h1 className="text-xl font-semibold">All Weapons</h1>
            <WeaponsList />
        </div>
    )
}

