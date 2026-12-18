import { type Registry } from "./schema"

export const hooks: Registry["items"] = [
  {
    name: "use-reaction-timer",
    title: "Use Reaction Timer",
    description:
      "Measure how quickly a player responds to a cue after a random delay.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-reaction-timer.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-lights-out",
    title: "Use Lights Out",
    description: "Toggle tiles and their neighbors to solve a 3 by 3 puzzle.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-lights-out.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-event-source",
    title: "Use Event Source",
    description:
      "Subscribe to native server-sent events and track the connection.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-event-source.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-visual-viewport",
    title: "Use Visual Viewport",
    description:
      "Track the visible viewport dimensions, offsets, and zoom scale.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-visual-viewport.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-text-selection",
    title: "Use Text Selection",
    description:
      "Read selected page text and its bounds, optionally inside an element.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-text-selection.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-indexed-db-state",
    title: "Use IndexedDB State",
    description:
      "Read and persist structured React state asynchronously with IndexedDB.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-indexed-db-state.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-roving-focus",
    title: "Use Roving Focus",
    description:
      "Move keyboard focus within a toolbar or tab list while keeping one Tab stop.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-roving-focus.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-boolean",
    title: "Use Boolean",
    description:
      "Manage a boolean state with the useBoolean hook, providing methods to set it to true, false, or toggle between them",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-boolean.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-toggle",
    title: "Use Toggle",
    description: "Easily manage a boolean state with useToggle.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-toggle.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-copy-to-clipboard",
    title: "Use Copy To Clipboard",
    description:
      "Use the useCopyToClipboard hook to copy text to the clipboard and track whether the copy action was successful, with an optional delay to reset the copied state.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-copy-to-clipboard.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-accessible-labels",
    title: "Use Accessible Labels",
    description:
      "Auto-generate resilient aria-label props, wire up fallbacks, and warn in development when required labels are missing.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-accessible-labels.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-unmount",
    title: "Use Unmount",
    description:
      "Run a function when a component unmounts, ensuring cleanups or final actions are handled effectively.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-unmount.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-debounce-callback",
    title: "Use Debounce Callback",
    description:
      "Delay function execution with useDebounceCallback, providing options for canceling, flushing, and checking if a call is pending.",
    type: "registry:hook",
    dependencies: ["lodash.debounce@4.0.8"],
    devDependencies: ["@types/lodash.debounce@4.0.9"],
    files: [
      {
        path: "registry/hooks/use-debounce-callback.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-isomorphic-layout-effect",
    title: "Use Isomorphic Layout Effect",
    description:
      "Custom hook that uses either useLayoutEffect or useEffect based on the environment (client-side or server-side).",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-isomorphic-layout-effect.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-interval",
    title: "Use Interval",
    description:
      "Execute a callback function at specified intervals with useInterval, supporting dynamic delays and cleanup on unmount.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-interval.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-timeout",
    title: "Use Timeout",
    description:
      "Run a callback function after a specified delay with useTimeout.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-timeout.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-time-travel",
    title: "Use Time Travel",
    description:
      "Snapshot and restore component state trees to replay tricky UI bugs or compare interim states.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-time-travel.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-document-title",
    title: "Use Document Title",
    description:
      "Dynamically update the document title. Pass a string, and the document title updates whenever the value changes.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-document-title.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-counter",
    title: "Use Counter",
    description:
      "Manage a numeric state with useCounter, offering functions to increment, decrement, reset, and set a custom value.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-counter.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-mouse-position",
    title: "Use Mouse Position",
    description:
      "Track the mouse position on the page with useMousePosition, providing both page coordinates and element-relative coordinates.",
    type: "registry:hook",
    registryDependencies: ["use-is-mobile"],
    files: [
      {
        path: "registry/hooks/use-mouse-position.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-battery",
    title: "Use Battery",
    description: "Track the battery status of a user's device with useBattery.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-battery.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-local-storage",
    title: "Use Local Storage",
    description:
      "Store, retrieve, and synchronize data from the browser's localStorage API with useLocalStorage.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-local-storage.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-session-storage",
    title: "Use Session Storage",
    description:
      "Store, retrieve, and synchronize data from the browser's sessionStorage API with useSessionStorage.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-session-storage.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-fetch",
    title: "Use Fetch",
    description:
      "Fetch data with accurate states, caching, and no stale responses using useFetch.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-fetch.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-script",
    title: "Use Script",
    description: "Load and manage external JavaScript scripts with useScript.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-script.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-scramble",
    title: "Use Scramble",
    description:
      "Scramble text with the useScramble hook, providing methods to scramble, unscramble, and toggle between them.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-scramble.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-intersection-observer",
    title: "Use Intersection Observer",
    description:
      "A hook that provides a way to detect when an element enters or leaves the viewport using the Intersection Observer API.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-intersection-observer.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-render-count",
    title: "Use Render Count",
    description:
      "Identify unnecessary re-renders and monitor update frequency with useRenderCount.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-render-count.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-orientation",
    title: "Use Orientation",
    description:
      "Manage and respond to changes in device orientation with useOrientation.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-orientation.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-window-size",
    title: "Use Window Size",
    description:
      "Track the dimensions of the browser window with useWindowSize.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-window-size.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-hover",
    title: "Use Hover",
    description:
      "Track whether an element is being hovered over with useHover.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-hover.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-media-query",
    title: "Use Media Query",
    description:
      "Subscribe and respond to media query changes with useMediaQuery.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-media-query.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-interval-when",
    title: "Use Interval When",
    description:
      "Create dynamic timers that can be started, paused, or resumed with useIntervalWhen.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-interval-when.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-countdown",
    title: "Use Countdown",
    description: "Create countdown timers using useCountdown.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-countdown.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-visibility-change",
    title: "Use Visibility Change",
    description:
      "Track document visibility and respond to changes with useVisibilityChange.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-visibility-change.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-key-press",
    title: "Use Key Press",
    description:
      "Detect and perform actions on key press events with useKeyPress.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-key-press.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-cookie-storage",
    title: "Use Cookie Storage",
    description:
      "Store, retrieve, and synchronize data from the browser's Cookie Store API with useCookieStorage.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-cookie-storage.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-consent-gate",
    title: "Use Consent Gate",
    description:
      "Manage user consent for analytics or other third-party features before enabling them.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-consent-gate.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-is-client",
    title: "Use Is Client",
    description:
      "Determine whether the code is running on the client-side or server-side with useIsClient.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-is-client.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-geolocation",
    title: "Use Geolocation",
    description:
      "Access and monitor a user's geolocation (after they give permission) with useGeolocation.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-geolocation.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-page-leave",
    title: "Use Page Leave",
    description:
      "Track when a user navigates away from a webpage with usePageLeave.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-page-leave.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-is-first-render",
    title: "Use Is First Render",
    description:
      "Differentiate between the first and subsequent renders with useIsFirstRender.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-is-first-render.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-window-scroll",
    title: "Use Window Scroll",
    description:
      "Track and manipulate the scroll position of a web page with useWindowScroll.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-window-scroll.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-idle",
    title: "Use Idle",
    description: "Detect user inactivity with useIdle.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-idle.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-long-press",
    title: "Use Long Press",
    description:
      "Enable precise control of long-press interactions for both touch and mouse events with useLongPress.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-long-press.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-default",
    title: "Use Default",
    description: "Manage state with default values using useDefault.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-default.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-click-away",
    title: "Use Click Away",
    description:
      "Detect clicks outside of specific component with useClickAway.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-click-away.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-object-state",
    title: "Use Object State",
    description: "Manage complex state objects with useObjectState.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-object-state.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-logger",
    title: "Use Logger",
    description: "Debug lifecycle events with useLogger.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-logger.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-speakup",
    title: "Use Speakup",
    description:
      "Use the useSpeakup hook to convert text to speech, with options to control pitch, rate, volume, and voice selection.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-speakup.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-measure-any",
    title: "Use Any Measure",
    description:
      "Measure the dimensions of any element with useMeasureAny, providing options to track changes and observe the element.",
    type: "registry:hook",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/hooks/use-measure-any.tsx",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-measure",
    title: "Use Measure",
    description:
      "Measure the dimensions of an element with useMeasure, providing options to track changes and observe the element.",
    type: "registry:hook",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/hooks/use-measure.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-is-mobile",
    title: "Use Is Mobile",
    description:
      "Determine if the current device is a mobile device with the useIsMobile hook.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-is-mobile.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-lock-body-scroll",
    title: "Use Lock Body Scroll",
    description:
      "Disable body scrolling with the useLockBodyScroll hook. Useful for modals and other components that require a fixed body.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-lock-body-scroll.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-mounted",
    title: "Use Mounted",
    description:
      "Determine if a component is mounted with the useMounted hook.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-mounted.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-mutation-observer",
    title: "Use Mutation Observer",
    description:
      "Observe mutations on a DOM element with the useMutationObserver hook.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-mutation-observer.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-previous",
    title: "Use Previous",
    description: "Track the previous value of a variable with usePrevious.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-previous.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-history-state",
    title: "Use History State",
    description: "Add undo / redo functionality with useHistoryState.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-history-state.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-async-status",
    title: "Use Async Status",
    description:
      "Track the status of asynchronous operations with useAsyncStatus.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-async-status.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-favicon",
    title: "Use Favicon",
    description: "Dynamically update the favicon of a webpage with useFavicon.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-favicon.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-list",
    title: "Use List",
    description: "Manage and manipulate lists with useList.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-list.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-map",
    title: "Use Map",
    description:
      "Synchronize and update state based on the Map data structure with useMap.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-map.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-queue",
    title: "Use Queue",
    description:
      "Add, remove, and clear element from a queue data structure with useQueue.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-queue.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-set",
    title: "Use Set",
    description:
      "Synchronize and update state based on the Set data structure with useSet.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-set.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-throttle",
    title: "Use Throttle",
    description:
      "Throttle computationally expensive operations with useThrottle.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-throttle.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-continuous-retry",
    title: "Use Continuous Retry",
    description:
      "Automates retries of a callback function until it succeeds with useContinuousRetry.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-continuous-retry.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-event-listener",
    title: "Use Event Listener",
    description: "Listen for events on a target element with useEventListener.",
    type: "registry:hook",
    registryDependencies: ["use-isomorphic-layout-effect"],
    files: [
      {
        path: "registry/hooks/use-event-listener.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-random-interval",
    title: "Use Random Interval",
    description:
      "Execute a callback function at a random interval with useRandomInterval.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-random-interval.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-dropzone",
    title: "Use Dropzone",
    description:
      "Drag and drop files into a dropzone with useDropzone, providing options to customize the dropzone.",
    type: "registry:hook",
    registryDependencies: ["use-event-listener"],
    files: [
      {
        path: "registry/hooks/use-dropzone.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-input-value",
    title: "Use Input Value",
    description: "A hook to manage input values with useInputValue.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-input-value.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-masked-input",
    title: "Use Masked Input",
    description:
      "Declarative input masking supporting complex international patterns, caret control, and paste handling.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-masked-input.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-step",
    title: "Use Step",
    description: "A hook to manage step values with useStep.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-step.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-draggable",
    title: "Use Draggable",
    description:
      "Create draggable elements with useDraggable, providing options to customize the drag behavior.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-draggable.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-stopwatch",
    title: "Use Stopwatch",
    description:
      "Create a stopwatch with useStopwatch, providing options to pause, play, reset, and toggle the stopwatch.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-stopwatch.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-location",
    title: "Use Location",
    description:
      "A hook that allows you to access and manage the current location in your application.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-location.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-auto-scroll",
    title: "Use Auto Scroll",
    description:
      "Use the useAutoScroll hook to automatically scroll an element into view when it is focused, with optional parameters for behavior and block alignment.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-auto-scroll.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-callback-ref",
    title: "Use Callback Ref",
    description:
      "A custom hook that converts a callback to a ref to avoid triggering re-renders when passed as a prop, or avoid re-executing effects when passed as a dependency.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-callback-ref.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-controlled-state",
    title: "Use Controlled State",
    description:
      "Manage a controlled state with the useControlledState hook, supporting both controlled and uncontrolled modes with automatic switching.",
    type: "registry:hook",
    registryDependencies: ["use-callback-ref", "use-uncontrolled-state"],
    files: [
      {
        path: "registry/hooks/use-controlled-state.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-uncontrolled-state",
    title: "Use Uncontrolled State",
    description:
      "Manage an uncontrolled state with the useUncontrolledState hook, providing optimized state updates with change callbacks.",
    type: "registry:hook",
    registryDependencies: ["use-callback-ref"],
    files: [
      {
        path: "registry/hooks/use-uncontrolled-state.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-bluetooth",
    title: "Use Bluetooth",
    description:
      "Connect to Bluetooth devices and manage their state with useBluetooth.",
    type: "registry:hook",
    devDependencies: ["@types/web-bluetooth@0.0.22"],
    files: [
      {
        path: "registry/hooks/use-bluetooth.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-autosize-textarea",
    title: "Use Autosize Textarea",
    description:
      "Automatically resize a textarea to fit its content with useAutosizeTextarea.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-autosize-textarea.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-in-view",
    title: "Use In View",
    description:
      "Detect when an element is in the viewport with useInView, providing options for threshold and root margin.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-in-view.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-online-status",
    title: "Use Online Status",
    description:
      "Detect when the user is online or offline with useOnlineStatus, providing a boolean value.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-online-status.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-overflow-detector",
    title: "Use Overflow Detector",
    description:
      "Detect horizontal/vertical overflow of any container with real-time updates using ResizeObserver.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-overflow-detector.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-rerender",
    title: "Use Rerender",
    description:
      "Force a component to rerender with useRerender, providing a method to trigger the rerender.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-rerender.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-memory",
    title: "Use Memory",
    description:
      "Monitor the memory usage of a web page with useMemory, providing information about the JavaScript heap size.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-memory.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-encryption",
    title: "Use Encryption",
    description:
      "Encrypt and decrypt data with the useEncryption hook, using AES-GCM and PBKDF2 from the Web Crypto API.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-encryption.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-query-state",
    title: "Use Query State",
    description:
      "Manage query parameters in the URL with the useQueryState hook, providing methods to get, set, and remove query parameters.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-query-state.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-vibration",
    title: "Use Vibration",
    description:
      "Use the useVibration hook to control the vibration of a device, with options for duration and pattern.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-vibration.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-swipe",
    title: "Use Swipe",
    description:
      "Detect swipe gestures on touch devices with useSwipe, providing options for direction and threshold.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-swipe.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-fullscreen",
    title: "Use Fullscreen",
    description:
      "Manage fullscreen mode for a specific element or the entire document with useFullscreen.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-fullscreen.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-pinch-zoom",
    title: "Use Pinch Zoom",
    description:
      "Enable pinch-to-zoom functionality on touch devices with usePinchZoom, providing options for min and max scale.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-pinch-zoom.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-prevent-zoom",
    title: "Use Prevent Zoom",
    description:
      "Prevent zooming on touch devices with usePreventZoom, providing global and element-specific zoom control with advanced features.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-prevent-zoom.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-portal",
    title: "Use Portal",
    description:
      "Create and manage portals for rendering content outside the component hierarchy.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-portal.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-render-debugger",
    title: "Use Render Debugger",
    description:
      "Logs prop/state changes between renders to help debug unnecessary re-renders.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-render-debugger.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-focus-trap",
    title: "Use Focus Trap",
    description:
      "Trap focus within a specific element, useful for modals and accessibility.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-focus-trap.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-socket",
    title: "Use Socket",
    description:
      "Manage Socket connections, handling messages, errors, and connection states.",
    type: "registry:hook",
    dependencies: ["socket.io-client@4.8.4"],
    files: [
      {
        path: "registry/hooks/use-socket.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-merge-refs",
    title: "Use Merge Refs",
    description: "Merge multiple refs into a single ref callback.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-merge-refs.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-time-ago",
    title: "Use Time Ago",
    description: "Format a date into a human-readable 'time ago' format.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-time-ago.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-clock",
    title: "Use Clock",
    description: "Display the current time and update it every second.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-clock.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-multi-step-form",
    title: "Use Multi Step Form",
    description: "Manage multi-step forms with the useMultiStepForm hook.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-multi-step-form.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-keyed-array",
    title: "Use Keyed Array",
    description:
      "Manage an array of objects with unique keys using the useKeyedArray hook.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-keyed-array.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-form",
    title: "Use Form",
    description:
      "Manage form state and validation with the useForm hook, providing methods to handle input changes, validation, and submission.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-form.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-form-disable",
    title: "Use Form Disable",
    description:
      "Disable all form controls during submit with support for react-hook-form and zod.",
    type: "registry:hook",
    dependencies: ["react-hook-form"],
    files: [
      {
        path: "registry/hooks/use-form-disable.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-infinite-scroll",
    title: "Use Infinite Scroll",
    description:
      "Implement infinite scrolling functionality with the useInfiniteScroll hook, allowing for dynamic loading of content as the user scrolls.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-infinite-scroll.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-breakpoint",
    title: "Use Breakpoint",
    description:
      "Detect and respond to changes in viewport size with the useBreakpoint hook, allowing for responsive design adjustments.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-breakpoint.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-pagination",
    title: "Use Pagination",
    description:
      "Manage pagination state and logic with the usePagination hook, providing methods to navigate through pages and track current page state.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-pagination.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-scroll-direction",
    title: "Use Scroll Direction",
    description:
      "Detect the direction of scrolling (up or down) with the useScrollDirection hook, allowing for dynamic UI adjustments based on scroll behavior.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-scroll-direction.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-scroll-to-top",
    title: "Use Scroll To Top",
    description:
      "Scroll the window or a specific element to the top with the useScrollToTop hook, providing options for smooth scrolling and custom behavior.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-scroll-to-top.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-execution-time",
    title: "Use Execution Time",
    description:
      "Measure the execution time of a function with the useExecutionTime hook, providing methods to start, stop, and get the elapsed time.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-execution-time.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-safe-state",
    title: "Use Safe State",
    description:
      "Safely manage state updates in React components with the useSafeState hook, preventing memory leaks and ensuring state consistency.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-safe-state.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-state-validator",
    title: "Use State Validator",
    description:
      "Validate state updates in React components with the useStateValidator hook, providing a way to ensure state changes meet specific criteria before being applied.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-state-validator.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-memoized-fn",
    title: "Use Memoized Function",
    description:
      "Memoize functions to prevent unnecessary re-computations with the useMemoizedFn hook, providing a way to optimize performance in React components.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-memoized-fn.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-text-direction",
    title: "Use Text Direction",
    description:
      "Detect and manage text direction (LTR or RTL) in React components with the useTextDirection hook, providing a way to adapt UI based on language directionality.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-text-direction.tsx",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-page-load-time",
    title: "Use Page Load Time",
    description:
      "Measure the time it takes for a page to load with the usePageLoadTime hook, providing insights into performance and user experience.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-page-load-time.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-time-of-day",
    title: "Use Time Of Day",
    description:
      "Determine the current time of day (morning, afternoon, evening, night) with the useTimeOfDay hook, allowing for dynamic UI adjustments based on the time.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-time-of-day.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-env-check",
    title: "Use Env Check",
    description:
      "Check the environment (development, production, test) in which the application is running with the useEnvCheck hook, allowing for environment-specific logic.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-env-check.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-dev-flag",
    title: "Use Dev Flag",
    description: "Enable behaviors ONLY in dev mode.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-dev-flag.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-dev-menu",
    title: "Use Dev Menu",
    description:
      "Debug menu triggered by keyboard shortcut with open and close controls.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-dev-menu.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-error-boundary",
    title: "Use Error Boundary",
    description:
      "Handle errors in React components gracefully with the useErrorBoundary hook, providing a way to catch and display errors without crashing the application.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-error-boundary.tsx",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-dom-ready",
    title: "Use DOM Ready",
    description:
      "Detect when the DOM is fully loaded and ready for manipulation with the useDomReady hook, providing a way to execute code after the DOM is ready.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-dom-ready.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-device-detect",
    title: "Use Device Detect",
    description:
      "Detect the type of device (mobile, tablet, desktop) and its characteristics with the useDeviceDetect hook, providing a way to adapt UI and functionality based on the device type.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-device-detect.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-network-status",
    title: "Use Network Status",
    description:
      "Monitor the network status (online/offline) and connection type (WiFi, cellular) with the useNetworkStatus hook, providing a way to adapt functionality based on network conditions.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-network-status.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-update-effect",
    title: "Use Update Effect",
    description:
      "Run effects only when the component updates, not on the initial render, with the useUpdateEffect hook, providing a way to execute code after updates without affecting the initial render.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-update-effect.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-worker",
    title: "Use Worker",
    description:
      "Manage web workers in React components with the useWorker hook, providing a way to offload computationally expensive tasks to a separate thread.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-worker.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-number-game",
    title: "Use Number Game",
    description:
      "A simple number guessing game implemented as a React hook, allowing users to guess a randomly generated number within a specified range.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-number-game.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-tic-tac-toe",
    title: "Use Tic Tac Toe",
    description:
      "A simple Tic Tac Toe game implemented as a React hook, allowing users to play the game with a friend or against the computer.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-tic-tac-toe.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-snake-game",
    title: "Use Snake Game",
    description:
      "A simple Snake game implemented as a React hook, allowing users to play the game with customizable settings.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-snake-game.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-memory-game",
    title: "Use Memory Game",
    description:
      "A simple Memory game implemented as a React hook, allowing users to match pairs of cards.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-memory-game.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-rock-paper-scissors",
    title: "Use Rock Paper Scissors",
    description:
      "A simple Rock Paper Scissors game implemented as a React hook, allowing users to play against the computer.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-rock-paper-scissors.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-task-queue",
    title: "Use Task Queue",
    description:
      "Serializes async tasks with concurrency limit and priority support for rate-limiting uploads/downloads and sequencing animations.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-task-queue.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-adaptive-language",
    title: "Use Adaptive Language",
    description:
      "Switch UI text & formatting based on user preference, locale, and context for multi-lingual apps with runtime language switching.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-adaptive-language.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-progressive-upload",
    title: "Use Progressive Upload",
    description:
      "Upload large files in chunks with retries, pause controls and resumable progress.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-progressive-upload.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-network-quality",
    title: "Use Network Quality",
    description:
      "Measure RTT, throughput and categorize connection quality for adaptive behaviors like adjusting video quality or deferring sync on poor networks.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-network-quality.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-secure-storage",
    title: "Use Secure Storage",
    description:
      "Transparent encryption layer for local/session storage with key rotation and optional server-backed key retrieval for tokens and sensitive settings.",
    type: "registry:hook",
    registryDependencies: ["use-encryption"],
    files: [
      {
        path: "registry/hooks/use-secure-storage.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-responsive-grid",
    title: "Use Responsive Grid",
    description:
      "Layout helper that returns responsive column counts and item sizing for masonry-like grids.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-responsive-grid.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-form-autosave",
    title: "Use Form Autosave",
    description:
      "Auto-save form drafts with debounce control, conflict detection, and restore helpers for long forms and editors.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-form-autosave.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-memory-leak-guard",
    title: "Use Memory Leak Guard",
    description:
      "Detects runaway timers and detached DOM refs in development, warning with helpful stack traces.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-memory-leak-guard.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-clipboard-history",
    title: "Use Clipboard History",
    description:
      "Maintain a local clipboard history with dedupe, optional secure clear, and helpers to push items programmatically.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-clipboard-history.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-pwa-install",
    title: "Use PWA Install",
    description:
      "Detect installability, track prompt attempts, and provide a safe helper to trigger the PWA install flow.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-pwa-install.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-smart-placeholder",
    title: "Use Smart Placeholder",
    description:
      "Generate context-aware skeleton placeholders for text, cards, lists, or avatars without hand-writing markup.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-smart-placeholder.tsx",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-diff-editor",
    title: "Use Diff Editor",
    description:
      "Side-by-side diff state and merge helpers for text and JSON, ideal for admin tools and CMS review screens.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-diff-editor.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-payload-diff-guard",
    title: "Use Payload Diff Guard",
    description:
      "Deep-diff two JSON payloads (DB vs input) and expose helpers to prevent unnecessary submissions when nothing changed.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-payload-diff-guard.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-native-share",
    title: "Use Native Share",
    description:
      "Wrapper around the Web Share API that exposes a simple share(data) helper with optional fallbacks when navigator.share is unavailable.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-native-share.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-page-transition",
    title: "Use Page Transition",
    description:
      "Tracks navigation transitions in SPAs and browser-driven navigations so you can show optimistic loaders and skeletons.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-page-transition.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-view-time",
    title: "Use View Time",
    description:
      "Measure how long a component stays visible in the viewport so you can understand real engagement, not just impressions.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-view-time.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-section-tracker",
    title: "Use Section Tracker",
    description:
      "Track which scroll section is currently active in view, similar to docs websites with synchronized sidebar navigation.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-section-tracker.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-tiny-redux",
    title: "Use Tiny Redux",
    description:
      "Minimal global store with get, set, and subscribe that stays tiny but supports derived state and concurrent React.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-tiny-redux.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-dark-mode-schedule",
    title: "Use Dark Mode Schedule",
    description:
      "Automatically switches themes based on schedules with custom start/end times, system-preference fallback, and smooth transitions.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-dark-mode-schedule.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-breadcrumbs",
    title: "Use Breadcrumbs",
    description:
      "Manage breadcrumb navigation rules with push/pop/replace operations, auto-generation from URL, and customizable labels.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-breadcrumbs.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-dependency-graph",
    title: "Use Dependency Graph",
    description:
      "Build a runtime graph of which components depend on which stores/hooks to spot tight coupling and analyze architectural patterns.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-dependency-graph.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-console-capture",
    title: "Use Console Capture",
    description:
      "Capture browser console logs and display them in the UI. Filter by whole project, current component, specific path, or disable.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-console-capture.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-submit-lock",
    title: "Use Submit Lock",
    description:
      "Prevent double submissions by locking form submissions. Common solution for preventing duplicate form submissions.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-submit-lock.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-on-enter-submit",
    title: "Use On Enter Submit",
    description:
      "Submit form when pressing Enter — but only if valid. Automatically handles form validation before submission.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-on-enter-submit.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-scroll-blocker",
    title: "Use Scroll Blocker",
    description:
      "Block background scrolling when popup/modals are open. Useful every day!",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-scroll-blocker.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-anchor-scroll",
    title: "Use Anchor Scroll",
    description: "Scroll smoothly to any anchor ID without changing the URL.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-anchor-scroll.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-optimistic-queue",
    title: "Use Optimistic Queue",
    description: "Queue optimistic updates and handle confirmations/rollbacks.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-optimistic-queue.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-table-export-csv",
    title: "Use Table Export CSV",
    description: "Export table data to CSV/XLSX with customizable columns.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-table-export-csv.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-csv-import",
    title: "Use CSV Import",
    description: "Parse CSV uploads into typed rows with preview & error map.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-csv-import.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-clipboard-guard",
    title: "Use Clipboard Guard",
    description:
      "Sanitize and control clipboard reads/writes in high-security UIs.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-clipboard-guard.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-a11y-announcer",
    title: "Use A11y Announcer",
    description: "Central ARIA live announcer for accessibility messages.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-a11y-announcer.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-wake-lock",
    title: "Use Wake Lock",
    description:
      "Manage the Screen Wake Lock API with visibility-aware reacquisition and simple request/release helpers.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-wake-lock.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-broadcast-channel",
    title: "Use Broadcast Channel",
    description:
      "Send ephemeral messages across same-origin tabs with a small BroadcastChannel wrapper.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-broadcast-channel.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-idle-callback",
    title: "Use Idle Callback",
    description:
      "Schedule low-priority work with requestIdleCallback and explicit start/cancel controls.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-idle-callback.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-web-lock",
    title: "Use Web Lock",
    description:
      "Coordinate exclusive browser work across tabs with a small Web Locks API wrapper.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-web-lock.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-reduced-motion",
    title: "Use Reduced Motion",
    description:
      "Track the user's reduced-motion preference for accessibility-aware UI behavior.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-reduced-motion.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-permission",
    title: "Use Permission",
    description:
      "Query and react to browser permission state changes with a small Permissions API wrapper.",
    type: "registry:hook",
    files: [
      {
        path: "registry/hooks/use-permission.ts",
        type: "registry:hook",
      },
    ],
  },
  {
    name: "use-debounced-value",
    title: "Use Debounced Value",
    description:
      "Wait for typing to pause before filtering a list or sending a search request.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-debounced-value.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-object-url",
    title: "Use Object URL",
    description:
      "Preview a local file and automatically release its object URL when the file changes or the component unmounts.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-object-url.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-before-unload",
    title: "Use Before Unload",
    description:
      "Ask the browser to warn users before they close or reload a tab with unsaved edits.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-before-unload.ts", type: "registry:hook" },
    ],
  },
  {
    name: "use-polling",
    title: "Use Polling",
    description:
      "Refresh async data on a schedule without overlapping requests, and cancel pending work when the resource changes.",
    type: "registry:hook",
    files: [{ path: "registry/hooks/use-polling.ts", type: "registry:hook" }],
  },
  {
    name: "use-scroll-into-view",
    title: "Use Scroll Into View",
    description:
      "Scroll a target element into view on demand or when it mounts.",
    type: "registry:hook",
    files: [
      { path: "registry/hooks/use-scroll-into-view.ts", type: "registry:hook" },
    ],
  },
]

export default hooks
