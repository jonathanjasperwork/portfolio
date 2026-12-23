import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react'
import { projects } from '../data/projects.js'
import { site } from '../data/site.js'
import { technologies } from '../data/technologies.js'

const bootLines = [
  'INITIALIZING PORTFOLIO INTERFACE...',
  'LOADING PROFILE DATA .............. OK',
  'ESTABLISHING CREATIVE CONNECTION .. OK',
  'WELCOME. TYPE `help` TO EXPLORE.',
]

const commandList = 'whoami  help  ls  pwd  cat  clear  date  skills  projects  contact'

function responseFor(command) {
  const [first, ...rest] = command.trim().split(/\s+/)
  const target = rest.join(' ')
  switch ((first || '').toLowerCase()) {
    case '': return []
    case 'help': return [
      'AVAILABLE COMMANDS',
      '  whoami              display profile summary',
      '  ls                  list portfolio directories',
      '  pwd                 show current virtual path',
      '  cat about           read the profile overview',
      '  cat contact         show contact channels',
      '  skills              list technologies',
      '  projects            list selected builds',
      '  contact             show contact information',
      '  date                show the current date',
      '  clear               clear terminal output',
    ]
    case 'whoami': return [site.name, site.role, '', site.intro]
    case 'ls': return ['about.txt   skills/   projects/   contact.txt   README.md']
    case 'pwd': return ['/home/visitor/portfolio']
    case 'cat':
      if (target === 'about' || target === 'about.txt' || target === 'README.md') return [site.name, site.role, '', site.intro, '', `LOCATION: ${site.location}`]
      if (target === 'contact' || target === 'contact.txt') return [`EMAIL: ${site.email}`, `GITHUB: ${site.github}`, `LINKEDIN: ${site.linkedin}`]
      return [`cat: ${target || '[file]'}: file not found`, 'Try: cat about or cat contact']
    case 'skills': return ['TECH STACK', ...technologies.map((item) => `  > ${item}`)]
    case 'projects': return ['SELECTED PROJECTS', ...projects.map((project, index) => `  0${index + 1}  ${project.name} — ${project.category}`)]
    case 'contact': return ['LET’S CONNECT', `  EMAIL     ${site.email}`, `  GITHUB    ${site.github}`, `  LINKEDIN  ${site.linkedin}`]
    case 'date': return [new Date().toLocaleString()]
    case 'clear': return ['__CLEAR__']
    default: return [`command not found: ${first}`, 'Type `help` to see the available commands.']
  }
}

export default function Terminal() {
  const [bootIndex, setBootIndex] = useState(0)
  const [bootText, setBootText] = useState('')
  const [bootDone, setBootDone] = useState(false)
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(0)
  const [input, setInput] = useState('')
  const [output, setOutput] = useState([])
  const inputRef = useRef(null)
  const bodyRef = useRef(null)
  const prompt = useMemo(() => 'visitor@portfolio:~$', [])

  const cursorMeasureRef = useRef(null)

  const [caretPosition, setCaretPosition] = useState(0)
  const [inputFocused, setInputFocused] = useState(false)
  const [cursorLeft, setCursorLeft] = useState(0)  

  useLayoutEffect(() => {
    const inputElement = inputRef.current
    const measureElement = cursorMeasureRef.current

    if (!inputElement || !measureElement) return

    const position = inputElement.selectionStart ?? caretPosition

    const textBeforeCursor = input.slice(0, position)

    measureElement.textContent = textBeforeCursor

    setCursorLeft(measureElement.getBoundingClientRect().width)
  }, [input, caretPosition])  

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setBootDone(true)
      setOutput(bootLines.map((line) => ({ type: 'system', text: line })))
      return undefined
    }
    if (bootDone) return undefined
    const line = bootLines[bootIndex]
    if (line === undefined) { setBootDone(true); return undefined }
    if (bootText.length >= line.length) {
      const pause = window.setTimeout(() => { setOutput((items) => [...items, { type: 'system', text: line }]); setBootText(''); setBootIndex((index) => index + 1) }, 260)
      return () => window.clearTimeout(pause)
    }
    const timer = window.setTimeout(() => setBootText(line.slice(0, bootText.length + 1)), 19)
    return () => window.clearTimeout(timer)
  }, [bootIndex, bootDone, bootText])

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [output, bootText])

  const interruptBoot = useCallback(() => {
    if (bootDone) return
    setBootDone(true)
    setBootText('')
    setOutput((items) => [...items, ...bootLines.slice(items.length).map((line) => ({ type: 'system', text: line }))])
  }, [bootDone])

  const runCommand = useCallback((raw) => {
    const value = raw.trim()
    if (!value) return
    interruptBoot()
    const result = responseFor(value)
    setHistory((items) => [...items, value])
    setHistoryIndex((items) => items.length + 1)
    setInput('')
    if (result[0] === '__CLEAR__') { setOutput([]); return }
    setOutput((items) => [...items, { type: 'command', text: `${prompt} ${value}` }, ...result.map((text) => ({ type: 'response', text }))])
  }, [interruptBoot, prompt])

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') { event.preventDefault(); runCommand(input) }
    if (event.key === 'ArrowUp') { event.preventDefault(); setInput(history[historyIndex - 1] || ''); setHistoryIndex((index) => Math.max(0, index - 1)) }
    if (event.key === 'ArrowDown') { event.preventDefault(); setHistoryIndex((index) => Math.min(history.length, index + 1)); setInput(history[historyIndex + 1] || '') }
    if (event.key === 'Escape') { setInput(''); interruptBoot() }
  }

  return (
    <section className="terminal-shell" aria-label="Interactive portfolio terminal">
      <div className="terminal-titlebar">
        <div className="terminal-lights" aria-hidden="true"><i /><i /><i /></div>
        {/* <span>PORTFOLIO_TERMINAL.EXE</span> */}
        <span className="terminal-live"><i /> LIVE SESSION</span>
      </div>
      <div className="terminal-screen" ref={bodyRef} onClick={() => inputRef.current?.focus()} role="log" aria-live="polite" aria-relevant="additions text" aria-label="Terminal output and command history">
        <div className="terminal-welcome"><span className="terminal-mark">N<span>.</span></span><span>SECURE CONNECTION ESTABLISHED</span></div>
        {output.map((line, index) => <div className={`terminal-line terminal-${line.type}`} key={`${index}-${line.text}`}>{line.text}</div>)}
        {!bootDone && <div className="terminal-line terminal-system">{bootText}<span className="terminal-cursor" /></div>}
        <form className="terminal-input-row" onSubmit={(event) => { event.preventDefault(); runCommand(input) }}>
          <label htmlFor="terminal-command">{prompt}</label>

          <div className="terminal-input-wrapper">
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => {
                interruptBoot()
                setInput(event.target.value)

                setCaretPosition(
                  event.target.selectionStart ?? event.target.value.length
                )
              }}
              onSelect={(event) => {
                setCaretPosition(
                  event.currentTarget.selectionStart ?? 0
                )
              }}
              onClick={(event) => {
                setCaretPosition(
                  event.currentTarget.selectionStart ?? 0
                )
              }}
              onKeyUp={(event) => {
                setCaretPosition(
                  event.currentTarget.selectionStart ?? 0
                )
              }}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              onKeyDown={handleKeyDown}
            />

            <span
              ref={cursorMeasureRef}
              className="terminal-cursor-measure"
              aria-hidden="true"
            />

            {inputFocused && (
              <span
                className="terminal-cursor"
                aria-hidden="true"
                style={{ left: `${cursorLeft}px` }}
              />
            )}            

            {/* <span className="terminal-cursor" aria-hidden="true" /> */}
          </div>
        </form>
      </div>
      <div className="terminal-toolbar">
        <span>TRY A COMMAND</span>
        <div className="terminal-shortcuts">
          {['help', 'whoami', 'skills', 'projects', 'contact'].map((command) => <button type="button" key={command} onClick={() => runCommand(command)}>{command}</button>)}
        </div>
      </div>
      {/* <p className="terminal-hint">SIMULATED ENVIRONMENT <span>·</span> NO SYSTEM COMMANDS EXECUTED</p> */}
    </section>
  )
}
