"use client"

import { useState, useSyncExternalStore } from "react"
import { ChevronDown, Download } from "lucide-react"
import type { Selection } from "react-aria-components"

import { Button, LinkButton } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { DownloadLinks, PlatformId } from "@/lib/releases"

type Channel = "stable" | "preview"

type HeaderDownloadProps = {
  downloads: DownloadLinks
  previewDownloads: DownloadLinks
  stableVersion: string | null
  previewVersion: string | null
}

const platformLabels: Record<PlatformId, string> = {
  windows: "Windows",
  macos: "macOS",
  linux: "Linux",
}

type UserAgentNavigator = Navigator & {
  userAgentData?: { platform?: string }
}

function getOperatingSystem(): PlatformId | null {
  const navigatorWithData = navigator as UserAgentNavigator
  const platform = (
    navigatorWithData.userAgentData?.platform ??
    navigator.platform ??
    navigator.userAgent
  ).toLowerCase()
  const userAgent = navigator.userAgent.toLowerCase()

  if (/android|iphone|ipad|ipod/.test(userAgent)) return null
  if (platform.includes("win")) return "windows"
  if (platform.includes("mac")) {
    return navigator.maxTouchPoints > 1 ? null : "macos"
  }
  if (platform.includes("linux") || platform.includes("x11")) return "linux"

  return null
}

function getServerOperatingSystem(): PlatformId | null {
  return null
}

function subscribeToOperatingSystem() {
  return () => {}
}

export function HeaderDownload({
  downloads,
  previewDownloads,
  stableVersion,
  previewVersion,
}: HeaderDownloadProps) {
  const operatingSystem = useSyncExternalStore(
    subscribeToOperatingSystem,
    getOperatingSystem,
    getServerOperatingSystem
  )
  const [channel, setChannel] = useState<Channel>("stable")
  const hasPreview = previewVersion !== null
  const activeChannel =
    channel === "preview" && hasPreview ? "preview" : "stable"
  const activeLinks = activeChannel === "preview" ? previewDownloads : downloads
  const download = operatingSystem ? activeLinks[operatingSystem] : null
  const operatingSystemLabel = operatingSystem
    ? platformLabels[operatingSystem]
    : null
  const channelLabel = activeChannel === "preview" ? "Preview" : "Stable"
  const channelHref = download?.href ?? "/download"

  function handleChannelChange(keys: Selection) {
    if (keys === "all") return

    const [nextChannel] = [...keys]

    if (nextChannel === "stable" || nextChannel === "preview") {
      setChannel(nextChannel)
    }
  }

  return (
    <ButtonGroup aria-label="Download OpenQL">
      <LinkButton
        href={channelHref}
        size="lg"
        className="h-10 px-2! text-xs sm:pr-4! sm:pl-3! sm:text-sm"
        aria-label={
          operatingSystemLabel
            ? `Download ${activeChannel === "preview" ? "preview" : "stable"} build for ${operatingSystemLabel}`
            : "Download OpenQL"
        }
      >
        <Download
          data-icon="inline-start"
          aria-hidden="true"
          className="hidden sm:block"
        />
        <span>
          Download
          {operatingSystemLabel ? (
            <span> for {operatingSystemLabel}</span>
          ) : null}
        </span>
      </LinkButton>

      <DropdownMenuTrigger>
        <Button
          variant="default"
          size="icon-lg"
          className="h-10 gap-1.5 px-0 sm:w-auto sm:px-3"
          aria-label={`Build channel: ${channelLabel}. Change build channel`}
        >
          <span className="hidden text-sm font-medium sm:inline">
            {channelLabel}
          </span>
          <ChevronDown aria-hidden="true" />
        </Button>

        <DropdownMenu placement="bottom end" className="min-w-56">
          <DropdownMenuGroup
            selectionMode="single"
            selectedKeys={[activeChannel]}
            onSelectionChange={handleChannelChange}
          >
            <DropdownMenuLabel>Build channel</DropdownMenuLabel>

            <DropdownMenuItem id="stable" textValue="Stable build">
              <span className="flex flex-col">
                <span className="font-medium">Stable build</span>
                <span className="text-xs text-muted-foreground">
                  {stableVersion ?? "Latest stable release"}
                </span>
              </span>
            </DropdownMenuItem>

            <DropdownMenuItem
              id="preview"
              textValue="Preview (beta)"
              isDisabled={!hasPreview}
            >
              <span className="flex flex-col">
                <span className="font-medium">Preview (beta)</span>
                <span className="text-xs text-muted-foreground">
                  {previewVersion ?? "No active preview"}
                </span>
              </span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </ButtonGroup>
  )
}
