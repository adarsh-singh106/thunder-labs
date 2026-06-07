import type { Topic } from './types'
import introduction from './topics/introduction'
import variables from './topics/variables'
import datatypes from './topics/datatypes'
import operators from './topics/operators'
import controlFlow from './topics/control-flow'
import numbersStrings from './topics/numbers-strings'

export const curriculum: Topic[] = [
  introduction,
  variables,
  datatypes,
  operators,
  controlFlow,
  numbersStrings,
  {
    id: 'functions-scope',
    title: 'Functions & Scope',
    description: 'Deep dive into closures, IIFEs, and execution contexts.',
    icon: 'Code2',
    subtopics: [],
    comingSoon: true,
  },
  {
    id: 'arrays-methods',
    title: 'Arrays & Methods',
    description: 'Master map, filter, reduce and array mutations.',
    icon: 'ListTree',
    subtopics: [],
    comingSoon: true,
  },
  {
    id: 'objects-deep-dive',
    title: 'Objects Deep Dive',
    description: 'Prototypes, this keyword, and object methods.',
    icon: 'Box',
    subtopics: [],
    comingSoon: true,
  },
  {
    id: 'promises-async',
    title: 'Promises & Async',
    description: 'Tame the callback hell with modern async patterns.',
    icon: 'Clock',
    subtopics: [],
    comingSoon: true,
  },
  {
    id: 'event-loop',
    title: 'The Event Loop',
    description: 'Understand the micro and macro task queues.',
    icon: 'RefreshCw',
    subtopics: [],
    comingSoon: true,
  },
]
