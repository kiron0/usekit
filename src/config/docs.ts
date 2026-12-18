import { env } from "@/env"

import type { MainNavItem, SidebarNavItem } from "@/types/nav"

export interface DocsConfig {
  mainNav: MainNavItem[]
  sidebarNav: SidebarNavItem[]
}

export const docsConfig: DocsConfig = {
  mainNav: [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Docs",
      href: "/docs",
    },
    {
      title: "Hooks",
      href: "/docs/hooks",
    },
    {
      title: "CLI",
      href: "/docs/cli",
    },
    {
      title: "Changelog",
      href: "/docs/changelog",
    },
  ],
  sidebarNav: [
    {
      title: "Getting Started",
      items: [
        {
          title: "Introduction",
          href: "/docs",
          items: [],
        },
        {
          title: "Installation",
          href: "/docs/installation",
          items: [],
        },
        {
          title: "CLI",
          href: "/docs/cli",
          items: [],
        },
        {
          title: "Changelog",
          href: "/docs/changelog",
          items: [],
        },
        {
          title: "Hooks",
          href: "/docs/hooks",
          items: [],
        },
        ...(env.NEXT_PUBLIC_NODE_ENV === "development"
          ? [
              {
                title: "Development",
                href: "/docs/development",
                items: [],
                label: "alpha",
              },
            ]
          : []),
      ],
    },
    {
      title: "Hooks",
      items: [
        {
          title: "useBoolean",
          href: "/docs/hooks/use-boolean",
          items: [],
        },
        {
          title: "useDebounceCallback",
          href: "/docs/hooks/use-debounce-callback",
          items: [],
        },
        {
          title: "useDependencyGraph",
          href: "/docs/hooks/use-dependency-graph",
          items: [],
        },
        {
          title: "useConsoleCapture",
          href: "/docs/hooks/use-console-capture",
          items: [],
        },
        {
          title: "useFetch",
          href: "/docs/hooks/use-fetch",
          items: [],
        },
        {
          title: "useCopyToClipboard",
          href: "/docs/hooks/use-copy-to-clipboard",
          items: [],
        },
        {
          title: "useA11yAnnouncer",
          href: "/docs/hooks/use-a11y-announcer",
          items: [],
        },
        {
          title: "useCsvImport",
          href: "/docs/hooks/use-csv-import",
          items: [],
        },
        {
          title: "useAccessibleLabels",
          href: "/docs/hooks/use-accessible-labels",
          items: [],
        },
        {
          title: "useConsentGate",
          href: "/docs/hooks/use-consent-gate",
          items: [],
        },
        {
          title: "useMounted",
          href: "/docs/hooks/use-mounted",
          items: [],
        },
        {
          title: "useUnmount",
          href: "/docs/hooks/use-unmount",
          items: [],
        },
        {
          title: "useToggle",
          href: "/docs/hooks/use-toggle",
          items: [],
        },
        {
          title: "useIsomorphicLayoutEffect",
          href: "/docs/hooks/use-isomorphic-layout-effect",
          items: [],
        },
        {
          title: "useInterval",
          href: "/docs/hooks/use-interval",
          items: [],
        },
        {
          title: "useBattery",
          href: "/docs/hooks/use-battery",
          items: [],
        },
        {
          title: "useTimeout",
          href: "/docs/hooks/use-timeout",
          items: [],
        },
        {
          title: "useFavicon",
          href: "/docs/hooks/use-favicon",
          items: [],
        },
        {
          title: "useDocumentTitle",
          href: "/docs/hooks/use-document-title",
          items: [],
        },
        {
          title: "useLocalStorage",
          href: "/docs/hooks/use-local-storage",
          items: [],
        },
        {
          title: "useCounter",
          href: "/docs/hooks/use-counter",
          items: [],
        },
        {
          title: "useMousePosition",
          href: "/docs/hooks/use-mouse-position",
          items: [],
        },
        {
          title: "useIndexedDBState",
          href: "/docs/hooks/use-indexed-db-state",
          items: [],
          label: "New",
        },
        {
          title: "useSessionStorage",
          href: "/docs/hooks/use-session-storage",
          items: [],
        },
        {
          title: "useSubmitLock",
          href: "/docs/hooks/use-submit-lock",
          items: [],
        },
        {
          title: "useOnEnterSubmit",
          href: "/docs/hooks/use-on-enter-submit",
          items: [],
        },
        {
          title: "useOptimisticQueue",
          href: "/docs/hooks/use-optimistic-queue",
          items: [],
        },
        {
          title: "useScrollBlocker",
          href: "/docs/hooks/use-scroll-blocker",
          items: [],
        },
        {
          title: "useAnchorScroll",
          href: "/docs/hooks/use-anchor-scroll",
          items: [],
        },
        {
          title: "useScript",
          href: "/docs/hooks/use-script",
          items: [],
        },
        {
          title: "useScramble",
          href: "/docs/hooks/use-scramble",
          items: [],
        },
        {
          title: "useIntersectionObserver",
          href: "/docs/hooks/use-intersection-observer",
          items: [],
        },
        {
          title: "useRenderCount",
          href: "/docs/hooks/use-render-count",
          items: [],
        },
        {
          title: "useOrientation",
          href: "/docs/hooks/use-orientation",
          items: [],
        },
        {
          title: "useVisualViewport",
          href: "/docs/hooks/use-visual-viewport",
          items: [],
          label: "New",
        },
        {
          title: "useWindowSize",
          href: "/docs/hooks/use-window-size",
          items: [],
        },
        {
          title: "useHover",
          href: "/docs/hooks/use-hover",
          items: [],
        },
        {
          title: "useMediaQuery",
          href: "/docs/hooks/use-media-query",
          items: [],
        },
        {
          title: "useIntervalWhen",
          href: "/docs/hooks/use-interval-when",
          items: [],
        },
        {
          title: "useCountdown",
          href: "/docs/hooks/use-countdown",
          items: [],
        },
        {
          title: "useVisibilityChange",
          href: "/docs/hooks/use-visibility-change",
          items: [],
        },
        {
          title: "useKeyPress",
          href: "/docs/hooks/use-key-press",
          items: [],
        },
        {
          title: "useCookieStorage",
          href: "/docs/hooks/use-cookie-storage",
          items: [],
        },
        {
          title: "useIsClient",
          href: "/docs/hooks/use-is-client",
          items: [],
        },
        {
          title: "useGeolocation",
          href: "/docs/hooks/use-geolocation",
          items: [],
        },
        {
          title: "useIsMobile",
          href: "/docs/hooks/use-is-mobile",
          items: [],
        },
        {
          title: "usePageLeave",
          href: "/docs/hooks/use-page-leave",
          items: [],
        },
        {
          title: "useLockBodyScroll",
          href: "/docs/hooks/use-lock-body-scroll",
          items: [],
        },
        {
          title: "useIsFirstRender",
          href: "/docs/hooks/use-is-first-render",
          items: [],
        },
        {
          title: "useWindowScroll",
          href: "/docs/hooks/use-window-scroll",
          items: [],
        },
        {
          title: "useIdle",
          href: "/docs/hooks/use-idle",
          items: [],
        },
        {
          title: "useLongPress",
          href: "/docs/hooks/use-long-press",
          items: [],
        },
        {
          title: "useDefault",
          href: "/docs/hooks/use-default",
          items: [],
        },
        {
          title: "useMeasure",
          href: "/docs/hooks/use-measure",
          items: [],
        },
        {
          title: "useClickAway",
          href: "/docs/hooks/use-click-away",
          items: [],
        },
        {
          title: "useObjectState",
          href: "/docs/hooks/use-object-state",
          items: [],
        },
        {
          title: "useLogger",
          href: "/docs/hooks/use-logger",
          items: [],
        },
        {
          title: "useSpeakup",
          href: "/docs/hooks/use-speakup",
          items: [],
        },
        {
          title: "useMeasureAny",
          href: "/docs/hooks/use-measure-any",
          items: [],
        },
        {
          title: "useMutationObserver",
          href: "/docs/hooks/use-mutation-observer",
          items: [],
        },
        {
          title: "usePrevious",
          href: "/docs/hooks/use-previous",
          items: [],
        },
        {
          title: "useAsyncStatus",
          href: "/docs/hooks/use-async-status",
          items: [],
        },
        {
          title: "useHistoryState",
          href: "/docs/hooks/use-history-state",
          items: [],
        },
        {
          title: "useList",
          href: "/docs/hooks/use-list",
          items: [],
        },
        {
          title: "useMap",
          href: "/docs/hooks/use-map",
          items: [],
        },
        {
          title: "useQueue",
          href: "/docs/hooks/use-queue",
          items: [],
        },
        {
          title: "useSet",
          href: "/docs/hooks/use-set",
          items: [],
        },
        {
          title: "useThrottle",
          href: "/docs/hooks/use-throttle",
          items: [],
        },
        {
          title: "useContinuousRetry",
          href: "/docs/hooks/use-continuous-retry",
          items: [],
        },
        {
          title: "useEventListener",
          href: "/docs/hooks/use-event-listener",
          items: [],
        },
        {
          title: "useRandomInterval",
          href: "/docs/hooks/use-random-interval",
          items: [],
        },
        {
          title: "useAutoScroll",
          href: "/docs/hooks/use-auto-scroll",
          items: [],
        },
        {
          title: "useBluetooth",
          href: "/docs/hooks/use-bluetooth",
          items: [],
        },
        {
          title: "useDraggable",
          href: "/docs/hooks/use-draggable",
          items: [],
        },
        {
          title: "useDropzone",
          href: "/docs/hooks/use-dropzone",
          items: [],
        },
        {
          title: "useInView",
          href: "/docs/hooks/use-in-view",
          items: [],
        },
        {
          title: "useTextSelection",
          href: "/docs/hooks/use-text-selection",
          items: [],
          label: "New",
        },
        {
          title: "useInputValue",
          href: "/docs/hooks/use-input-value",
          items: [],
        },
        {
          title: "useMaskedInput",
          href: "/docs/hooks/use-masked-input",
          items: [],
        },
        {
          title: "useTaskQueue",
          href: "/docs/hooks/use-task-queue",
          items: [],
        },
        {
          title: "useTableExportCSV",
          href: "/docs/hooks/use-table-export-csv",
          items: [],
        },
        {
          title: "useAdaptiveLanguage",
          href: "/docs/hooks/use-adaptive-language",
          items: [],
        },
        {
          title: "useProgressiveUpload",
          href: "/docs/hooks/use-progressive-upload",
          items: [],
        },
        {
          title: "useNetworkQuality",
          href: "/docs/hooks/use-network-quality",
          items: [],
        },
        {
          title: "useSecureStorage",
          href: "/docs/hooks/use-secure-storage",
          items: [],
        },
        {
          title: "useResponsiveGrid",
          href: "/docs/hooks/use-responsive-grid",
          items: [],
        },
        {
          title: "useFormAutosave",
          href: "/docs/hooks/use-form-autosave",
          items: [],
        },
        {
          title: "useMemoryLeakGuard",
          href: "/docs/hooks/use-memory-leak-guard",
          items: [],
        },
        {
          title: "useClipboardHistory",
          href: "/docs/hooks/use-clipboard-history",
          items: [],
        },
        {
          title: "useClipboardGuard",
          href: "/docs/hooks/use-clipboard-guard",
          items: [],
        },
        {
          title: "usePWAInstall",
          href: "/docs/hooks/use-pwa-install",
          items: [],
        },
        {
          title: "useSmartPlaceholder",
          href: "/docs/hooks/use-smart-placeholder",
          items: [],
        },
        {
          title: "useTimeTravel",
          href: "/docs/hooks/use-time-travel",
          items: [],
        },
        {
          title: "useDiffEditor",
          href: "/docs/hooks/use-diff-editor",
          items: [],
        },
        {
          title: "usePayloadDiffGuard",
          href: "/docs/hooks/use-payload-diff-guard",
          items: [],
        },
        {
          title: "useNativeShare",
          href: "/docs/hooks/use-native-share",
          items: [],
        },
        {
          title: "usePageTransition",
          href: "/docs/hooks/use-page-transition",
          items: [],
        },
        {
          title: "useViewTime",
          href: "/docs/hooks/use-view-time",
          items: [],
        },
        {
          title: "useSectionTracker",
          href: "/docs/hooks/use-section-tracker",
          items: [],
        },
        {
          title: "useTinyRedux",
          href: "/docs/hooks/use-tiny-redux",
          items: [],
        },
        {
          title: "useLocation",
          href: "/docs/hooks/use-location",
          items: [],
        },
        {
          title: "useMemory",
          href: "/docs/hooks/use-memory",
          items: [],
        },
        {
          title: "useStep",
          href: "/docs/hooks/use-step",
          items: [],
        },
        {
          title: "useRerender",
          href: "/docs/hooks/use-rerender",
          items: [],
        },
        {
          title: "useOnlineStatus",
          href: "/docs/hooks/use-online-status",
          items: [],
        },
        {
          title: "useOverflowDetector",
          href: "/docs/hooks/use-overflow-detector",
          items: [],
        },
        {
          title: "useStopwatch",
          href: "/docs/hooks/use-stopwatch",
          items: [],
        },
        {
          title: "useAutosizeTextarea",
          href: "/docs/hooks/use-autosize-textarea",
          items: [],
        },
        {
          title: "useCallbackRef",
          href: "/docs/hooks/use-callback-ref",
          items: [],
        },
        {
          title: "useControlledState",
          href: "/docs/hooks/use-controlled-state",
          items: [],
        },
        {
          title: "useUncontrolledState",
          href: "/docs/hooks/use-uncontrolled-state",
          items: [],
        },
        {
          title: "useEncryption",
          href: "/docs/hooks/use-encryption",
          items: [],
        },
        {
          title: "useQueryState",
          href: "/docs/hooks/use-query-state",
          items: [],
        },
        {
          title: "useVibration",
          href: "/docs/hooks/use-vibration",
          items: [],
        },
        {
          title: "useSwipe",
          href: "/docs/hooks/use-swipe",
          items: [],
        },
        {
          title: "useFullscreen",
          href: "/docs/hooks/use-fullscreen",
          items: [],
        },
        {
          title: "usePreventZoom",
          href: "/docs/hooks/use-prevent-zoom",
          items: [],
        },
        {
          title: "usePinchZoom",
          href: "/docs/hooks/use-pinch-zoom",
          items: [],
        },
        {
          title: "useSocket",
          href: "/docs/hooks/use-socket",
          items: [],
        },
        {
          title: "usePortal",
          href: "/docs/hooks/use-portal",
          items: [],
        },
        {
          title: "useRovingFocus",
          href: "/docs/hooks/use-roving-focus",
          items: [],
          label: "New",
        },
        {
          title: "useFocusTrap",
          href: "/docs/hooks/use-focus-trap",
          items: [],
        },
        {
          title: "useRenderDebugger",
          href: "/docs/hooks/use-render-debugger",
          items: [],
        },
        {
          title: "useMergeRefs",
          href: "/docs/hooks/use-merge-refs",
          items: [],
        },
        {
          title: "useTimeAgo",
          href: "/docs/hooks/use-time-ago",
          items: [],
        },
        {
          title: "useClock",
          href: "/docs/hooks/use-clock",
          items: [],
        },
        {
          title: "useMultiStepForm",
          href: "/docs/hooks/use-multi-step-form",
          items: [],
        },
        {
          title: "useKeyedArray",
          href: "/docs/hooks/use-keyed-array",
          items: [],
        },
        {
          title: "useForm",
          href: "/docs/hooks/use-form",
          items: [],
        },
        {
          title: "useFormDisable",
          href: "/docs/hooks/use-form-disable",
          items: [],
        },
        {
          title: "useInfiniteScroll",
          href: "/docs/hooks/use-infinite-scroll",
          items: [],
        },
        {
          title: "useBreakpoint",
          href: "/docs/hooks/use-breakpoint",
          items: [],
        },
        {
          title: "usePagination",
          href: "/docs/hooks/use-pagination",
          items: [],
        },
        {
          title: "useScrollDirection",
          href: "/docs/hooks/use-scroll-direction",
          items: [],
        },
        {
          title: "useScrollToTop",
          href: "/docs/hooks/use-scroll-to-top",
          items: [],
        },
        {
          title: "useExecutionTime",
          href: "/docs/hooks/use-execution-time",
          items: [],
        },
        {
          title: "useSafeState",
          href: "/docs/hooks/use-safe-state",
          items: [],
        },
        {
          title: "useStateValidator",
          href: "/docs/hooks/use-state-validator",
          items: [],
        },
        {
          title: "useMemoizedFn",
          href: "/docs/hooks/use-memoized-fn",
          items: [],
        },
        {
          title: "useTextDirection",
          href: "/docs/hooks/use-text-direction",
          items: [],
        },
        {
          title: "usePageLoadTime",
          href: "/docs/hooks/use-page-load-time",
          items: [],
        },
        {
          title: "useTimeOfDay",
          href: "/docs/hooks/use-time-of-day",
          items: [],
        },
        {
          title: "useDarkModeSchedule",
          href: "/docs/hooks/use-dark-mode-schedule",
          items: [],
        },
        {
          title: "useBreadcrumbs",
          href: "/docs/hooks/use-breadcrumbs",
          items: [],
        },
        {
          title: "useEnvCheck",
          href: "/docs/hooks/use-env-check",
          items: [],
        },
        {
          title: "useDevFlag",
          href: "/docs/hooks/use-dev-flag",
          items: [],
        },
        {
          title: "useDevMenu",
          href: "/docs/hooks/use-dev-menu",
          items: [],
        },
        {
          title: "useErrorBoundary",
          href: "/docs/hooks/use-error-boundary",
          items: [],
        },
        {
          title: "useDomReady",
          href: "/docs/hooks/use-dom-ready",
          items: [],
        },
        {
          title: "useWorker",
          href: "/docs/hooks/use-worker",
          items: [],
        },
        {
          title: "useDeviceDetect",
          href: "/docs/hooks/use-device-detect",
          items: [],
        },
        {
          title: "useUpdateEffect",
          href: "/docs/hooks/use-update-effect",
          items: [],
        },
        {
          title: "useEventSource",
          href: "/docs/hooks/use-event-source",
          items: [],
          label: "New",
        },
        {
          title: "useNetworkStatus",
          href: "/docs/hooks/use-network-status",
          items: [],
        },
        {
          title: "useWakeLock",
          href: "/docs/hooks/use-wake-lock",
          items: [],
        },
        {
          title: "useBroadcastChannel",
          href: "/docs/hooks/use-broadcast-channel",
          items: [],
        },
        {
          title: "useIdleCallback",
          href: "/docs/hooks/use-idle-callback",
          items: [],
        },
        {
          title: "useWebLock",
          href: "/docs/hooks/use-web-lock",
          items: [],
        },
        {
          title: "useReducedMotion",
          href: "/docs/hooks/use-reduced-motion",
          items: [],
        },
        {
          title: "useDebouncedValue",
          href: "/docs/hooks/use-debounced-value",
          items: [],
          label: "New",
        },
        {
          title: "useObjectURL",
          href: "/docs/hooks/use-object-url",
          items: [],
          label: "New",
        },
        {
          title: "useBeforeUnload",
          href: "/docs/hooks/use-before-unload",
          items: [],
          label: "New",
        },
        {
          title: "usePolling",
          href: "/docs/hooks/use-polling",
          items: [],
          label: "New",
        },
        {
          title: "useScrollIntoView",
          href: "/docs/hooks/use-scroll-into-view",
          items: [],
          label: "New",
        },
        {
          title: "usePermission",
          href: "/docs/hooks/use-permission",
          items: [],
        },
      ],
    },
    {
      title: "Game Hooks",
      items: [
        {
          title: "useReactionTimer",
          href: "/docs/hooks/use-reaction-timer",
          items: [],
          label: "New",
        },
        {
          title: "useNumberGame",
          href: "/docs/hooks/use-number-game",
          items: [],
        },
        {
          title: "useTicTacToe",
          href: "/docs/hooks/use-tic-tac-toe",
          items: [],
        },
        {
          title: "useSnakeGame",
          href: "/docs/hooks/use-snake-game",
          items: [],
        },
        {
          title: "useLightsOut",
          href: "/docs/hooks/use-lights-out",
          items: [],
          label: "New",
        },
        {
          title: "useMemoryGame",
          href: "/docs/hooks/use-memory-game",
          items: [],
        },
        {
          title: "useRockPaperScissors",
          href: "/docs/hooks/use-rock-paper-scissors",
          items: [],
        },
      ],
    },
  ],
}
