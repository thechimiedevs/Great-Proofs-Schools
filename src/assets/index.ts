import logo from './img/great-proof-logo.png'
import rabbitReading from './img/rabbit-reading.png'
import rabbitCheering from './img/rabbit-cheering.png'
import rabbitQuiz from './img/rabbit-quiz.png'
import rabbitDays from './img/rabbit-days.png'
import maths from './img/maths.svg'
import english from './img/english.svg'
import science from './img/science.svg'
import fun from './img/fun.svg'
import trophy from './img/trophy.svg'
import calendar from './img/calendar.svg'
import clock from './img/clock.svg'
import messages from './img/messages.svg'
import star from './img/star.svg'

export const img = {
  logo,
  rabbitReading,
  rabbitCheering,
  rabbitQuiz,
  rabbitDays,
  maths,
  english,
  science,
  fun,
  trophy,
  calendar,
  clock,
  messages,
  star,
}

export type Subject = 'maths' | 'english' | 'science' | 'fun'

/** Illustration + soft tint used wherever a subject appears. */
export const subjects: Record<Subject, { label: string; icon: string; tint: string }> = {
  maths: { label: 'Maths', icon: maths, tint: 'bg-tint-green' },
  english: { label: 'English', icon: english, tint: 'bg-tint-orange' },
  science: { label: 'Science', icon: science, tint: 'bg-tint-blue' },
  fun: { label: 'Just for fun', icon: fun, tint: 'bg-tint-yellow' },
}
