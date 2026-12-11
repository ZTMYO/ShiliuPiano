/**
 * 舞台页入口 — 全屏动图 + 钢琴，无顶栏、无可视化、无弹幕
 */
import './style.css'
import './stage.css'
import { renderPiano, connectMIDI, setAudioOutputEnabled } from './piano.js'
// 发声交给外部音源（如 DAW），本页只展示琴键，不占用音频输出设备
setAudioOutputEnabled(false)

renderPiano('piano-container')
// MIDI 权限可能需要用户手势，首次交互时补一次连接
connectMIDI()
document.addEventListener('pointerdown', () => connectMIDI(), { once: true })
