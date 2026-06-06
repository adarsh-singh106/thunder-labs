export interface RunResult {
  output: string[]
  error: string | null
}

export function runUserCode(code: string): RunResult {
  const logs: string[] = []
  const originalLog = console.log
  const originalWarn = console.warn
  const originalError = console.error
  const originalAlert = window.alert

  // Override console methods to capture output
  console.log = (...args: unknown[]) => {
    logs.push(args.map(a => {
      if (typeof a === 'object') {
        try { return JSON.stringify(a, null, 2) } catch { return String(a) }
      }
      return String(a)
    }).join(' '))
  }
  console.warn = (...args: unknown[]) => {
    logs.push(`⚠ ${args.map(String).join(' ')}`)
  }
  console.error = (...args: unknown[]) => {
    logs.push(`✗ ${args.map(String).join(' ')}`)
  }
  // Suppress alert
  window.alert = (msg: string) => {
    logs.push(`[alert] ${msg}`)
  }

  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(code)
    
    // Execute with timeout protection
    const timeoutId = setTimeout(() => {
      throw new Error('Code execution timed out (3 seconds)')
    }, 3000)
    
    fn()
    clearTimeout(timeoutId)
    
    return { output: logs, error: null }
  } catch (e) {
    return { output: logs, error: (e as Error).message }
  } finally {
    console.log = originalLog
    console.warn = originalWarn
    console.error = originalError
    window.alert = originalAlert
  }
}
