"use client"

import { useWeapons } from "@/hooks/useWeapons"
import { Item, ItemHeader, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemFooter } from "@/components/ui/item"

export default function WeaponsList() {

    const { weapons, loading, error } = useWeapons()

    return (
        <div className="flex flex-col gap-6">
            <Item>
                <ItemHeader>Machhine guns</ItemHeader>
                <ItemContent>
                    <ItemTitle>SG</ItemTitle>
                    <ItemDescription>LMG</ItemDescription>
                </ItemContent>
                <ItemActions />
            </Item>
        </div>
    )
}