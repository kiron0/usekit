"use client"

import { createContext } from "react"

import type { Doc } from "@/lib/docs"

export type HookSummary = Pick<
  Doc,
  "_id" | "title" | "description" | "slugAsParams"
>

export const HookCatalog = createContext<HookSummary[]>([])
