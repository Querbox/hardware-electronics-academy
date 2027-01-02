import type { ReactNode } from 'react'

type Props = { text: string; className?: string }

const importantTerms = /\b(Elektronen|elektrischer Strom|Stromstärke|Ampere|Coulomb|technische Stromrichtung|Spannung|Volt|Widerstand|Ohm|Ohmsches Gesetz|Leistung|Watt|LED|Anode|Kathode|Durchlassrichtung|Sperrrichtung|Kondensator|Kapazität|Multimeter|Mikrocontroller|GPIO|INPUT|OUTPUT|ADC|Sensor|Bluetooth Low Energy|BLE|UART|I²C|SPI|TX|RX|SDA|SCL|MOSI|MISO|PDM|LiPo|Akku|Kurzschluss|Reihenschaltung|Parallelschaltung)\b/gi

function highlight(text: string): ReactNode[] {
  return text.split(importantTerms).map((part, index) => {
    importantTerms.lastIndex = 0
    return importantTerms.test(part) ? <strong key={index}>{part}</strong> : part
  })
}

function splitIntoReadableParagraphs(text: string): string[] {
  return text.split(/\n\s*\n+/).flatMap(block => {
    const sentences = block.trim().match(/[^.!?]+[.!?]+(?:[”»])?|[^.!?]+$/g) ?? [block]
    const groups: string[] = []
    for (let i = 0; i < sentences.length; i += 2) groups.push(sentences.slice(i, i + 2).join(' ').trim())
    return groups.filter(Boolean)
  })
}

export default function LessonText({ text, className = '' }: Props) {
  const paragraphs = splitIntoReadableParagraphs(text)
  return <div className={`lesson-text ${className}`.trim()}>
    {paragraphs.map((paragraph, index) => <p key={index}>{highlight(paragraph)}</p>)}
  </div>
}
