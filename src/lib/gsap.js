// Satu pintu untuk GSAP: plugin cukup didaftarkan di sini.
// Di file lain, import dari '@/lib/gsap', bukan langsung dari 'gsap'.
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Draggable, InertiaPlugin)

export { gsap, useGSAP, ScrollTrigger, SplitText, Draggable }
