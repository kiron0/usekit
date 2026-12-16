"use client"

import { createContext } from "react"

import type { Doc } from "@/contentlayer/generated"

export type HookSummary = Pick<Doc, "_id" | "title" | "description" | "slugAsParams">

export const HookCatalog = createContext<HookSummary[]>([])
