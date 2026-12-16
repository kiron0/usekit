import * as React from "react"

interface CsvImportOptions {
  delimiter?: string
  skipEmptyLines?: boolean
}

interface CsvImportResult<T> {
  headers: string[]
  rows: T[]
  errors: Map<number, string>
}

export function useCsvImport<T extends object>(
  file: File | null,
  options: CsvImportOptions = {}
) {
  const { delimiter = ",", skipEmptyLines = true } = options
  const [result, setResult] = React.useState<{
    file: File
    delimiter: string
    skipEmptyLines: boolean
    data: CsvImportResult<T>
  } | null>(null)

  React.useEffect(() => {
    if (!file) return
    let cancelled = false

    const parseCSV = async () => {
      const errors = new Map<number, string>()
      let headers: string[] = []
      const rows: T[] = []

      try {
        const text = await file.text()
        const lines = text.split(/\r?\n/)
        headers = lines[0]
          .replace(/^\uFEFF/, "")
          .split(delimiter)
          .map((h) => h.trim().replace(/^"|"$/g, ""))

        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim()
          if (skipEmptyLines && !line) continue

          try {
            const values = line
              .split(delimiter)
              .map((v) => v.trim().replace(/^"|"$/g, ""))
            if (values.length !== headers.length) {
              errors.set(
                i + 1,
                `Column count mismatch: expected ${headers.length}, got ${values.length}`
              )
              continue
            }

            const row = {} as T
            headers.forEach((header, index) => {
              row[header as keyof T] = values[index] as T[keyof T]
            })
            rows.push(row)
          } catch (error) {
            errors.set(
              i + 1,
              error instanceof Error ? error.message : "Parse error"
            )
          }
        }
      } catch (error) {
        errors.set(
          0,
          error instanceof Error ? error.message : "File read error"
        )
      }

      if (!cancelled)
        setResult({
          file,
          delimiter,
          skipEmptyLines,
          data: { headers, rows, errors },
        })
    }

    void parseCSV()
    return () => {
      cancelled = true
    }
  }, [file, delimiter, skipEmptyLines])

  if (
    result &&
    result.file === file &&
    result.delimiter === delimiter &&
    result.skipEmptyLines === skipEmptyLines
  ) {
    return { ...result.data, loading: false }
  }
  return {
    headers: [] as string[],
    rows: [] as T[],
    errors: new Map<number, string>(),
    loading: !!file,
  }
}
