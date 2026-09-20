/**
 * 舞台页入口 — 仅全屏视频 + 钢琴，无顶栏、无可视化、无弹幕
 */
import './style.css'
import './stage.css'
import { renderPiano, connectMIDI } from './piano.js'

renderPiano('piano-container')
connectMIDI()
document.addEventListener('pointerdown', () => connectMIDI(), { once: true })
