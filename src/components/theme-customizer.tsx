"use client"

import * as React from "react"
import {
  CheckIcon,
  MoonIcon,
  PaletteIcon,
  RepeatIcon,
  SunIcon,
} from "lucide-react"
import { useTheme } from "next-themes"

import { baseColors } from "@/config/colors"
import { cn } from "@/lib/utils"
import { useMetaColor } from "@/hooks/use-meta-color"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Skeleton } from "@/components/ui/skeleton"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const { metaColor, setMetaColor } = useMetaColor()
  React.useEffect(() => setMetaColor(metaColor), [metaColor, setMetaColor])

  function toggle() {
    const theme = resolvedTheme ?? "light"
    if (theme === "light" || theme === "dark") {
      setTheme(theme === "dark" ? "light" : "dark")
    } else {
      setTheme(theme.startsWith("dark-") ? theme.slice(5) : `dark-${theme}`)
    }
  }

  return (
    <Button
      aria-label="Toggle theme"
      variant="ghost"
      size="icon-sm"
      onClick={toggle}
    >
      <SunIcon className="dark:hidden" />
      <MoonIcon className="hidden dark:block" />
    </Button>
  )
}

export function ThemeCustomizer() {
  return (
    <>
      <Drawer>
        <DrawerTrigger asChild>
          <Button
            aria-label="Customize theme"
            variant="ghost"
            className="md:hidden"
            size="icon-sm"
          >
            <PaletteIcon />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="p-6">
          <DrawerTitle className="sr-only">Theme Customizer</DrawerTitle>
          <Customizer />
        </DrawerContent>
      </Drawer>
      <div className="hidden items-center md:flex">
        <Popover>
          <PopoverTrigger asChild>
            <Button aria-label="Customize theme" variant="ghost" size="icon-sm">
              <PaletteIcon />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-[340px] rounded-[12px] p-6"
            sideOffset={10}
          >
            <Customizer />
          </PopoverContent>
        </Popover>
      </div>
    </>
  )
}

export function Customizer() {
  const { setTheme, resolvedTheme: theme } = useTheme()

  return (
    <div className="w-full">
      <div className="flex items-start py-4 md:pt-0">
        <div className="space-y-1 pr-2">
          <p className="leading-none font-semibold tracking-tight">Customize</p>
          <p className="text-xs text-muted-foreground">
            Pick a style and color for the website.
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          className="ml-auto rounded-[0.5rem]"
          onClick={() => setTheme("system")}
        >
          <RepeatIcon />
          <span className="sr-only">Reset</span>
        </Button>
      </div>
      <div className="flex flex-1 flex-col space-y-4 md:space-y-6">
        <div className="space-y-1.5">
          <Label className="text-xs">Color</Label>
          <div className="grid grid-cols-3 gap-2">
            {baseColors.map((color) => {
              const isActive = theme?.includes(color.name)

              return theme ? (
                <Button
                  variant="outline"
                  size="sm"
                  key={color.name}
                  onClick={() => {
                    setTheme(
                      theme?.includes("dark")
                        ? `dark-${color.name}`
                        : color.name
                    )
                  }}
                  className={cn(
                    "justify-center text-xs",
                    isActive && "border border-primary"
                  )}
                  style={
                    {
                      "--theme-primary": `hsl(${
                        color?.activeColor[
                          theme.includes("dark") ? "dark" : "light"
                        ]
                      })`,
                    } as React.CSSProperties
                  }
                >
                  <span
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center rounded-full bg-(--theme-primary)"
                    )}
                  >
                    {isActive && <CheckIcon className="text-white" />}
                  </span>
                  {color.label}
                </Button>
              ) : (
                <Skeleton className="h-8 w-full" key={color.name} />
              )
            })}
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Mode</Label>
          <div className="grid grid-cols-3 gap-2">
            {theme ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setTheme(
                      theme === "dark"
                        ? "light"
                        : theme?.includes("dark")
                          ? theme?.replace("dark-", "")
                          : `${theme}`
                    )
                  }
                  className={cn(!theme?.includes("dark") && "border-primary")}
                >
                  <SunIcon />
                  Light
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setTheme(
                      theme === "light"
                        ? "dark"
                        : theme?.includes("dark")
                          ? theme
                          : `dark-${theme}`
                    )
                  }
                  className={cn(theme?.includes("dark") && "border-primary")}
                >
                  <MoonIcon />
                  Dark
                </Button>
              </>
            ) : (
              <>
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
