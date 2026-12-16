"use client"

import { createContext } from "react"

import type { Doc } from "@/lib/docs"

export type HookSummary = Pick<
  Doc,
  "_id" | "title" | "description" | "slugAsParams"
> & { returns?: string }

export const HookCatalog = createContext<HookSummary[]>([])
