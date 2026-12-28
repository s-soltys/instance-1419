import Phaser from 'phaser'

// Hand-drawn letterforms. The break in the A and the orbit of the 9 repeat the aperture's outline.
const lettering = new Path2D(
  'M4 3V56 M44 56V4L100 55V3 M194 5H155 C133 5 133 29 155 29H177 C200 29 200 54 177 54H138 M224 5H290 M257 5V56 M300 56L332 3L364 56 M400 56V4L456 55V3 M550 9A29 26 0 1 0 550 50 M590 5H649 M590 29H641 M590 54H649',
)
const numerals = new Path2D(
  'M95 143L141 106V263 M293 104L194 223H328 M295 157V264 M369 143L415 106V263 M477 165A60 60 0 1 0 597 165A60 60 0 1 0 477 165 M583 204L530 266',
)
const arc = (c, x, y, r, s = 0, e = 2 * Math.PI) => {
  c.beginPath()
  c.arc(x, y, r, s, e)
  c.stroke()
}
function engraving(c) {
  c.save()
  c.translate(-326, -135)
  const gold = c.createLinearGradient(0, 0, 0, 272)
  gold.addColorStop(0, '#fff8dd')
  gold.addColorStop(0.52, '#ffdea2')
  gold.addColorStop(0.82, '#e1ac69')
  gold.addColorStop(1, '#ffe9c2')
  c.shadowColor = '#ffbf5e4d'
  c.shadowBlur = 15
  c.strokeStyle = gold
  c.lineWidth = 5.8
  c.stroke(lettering)
  c.fillStyle = '#ffcd89'
  c.beginPath()
  c.arc(332, 47, 3.8, 0, 7)
  c.fill()
  c.translate(-20, 0)
  c.lineWidth = 7.1
  c.stroke(numerals)
  c.lineWidth = 1.1
  arc(c, 537, 165, 48, 0.09, Math.PI * 1.72)
  c.fillStyle = '#ffdf9f'
  c.beginPath()
  c.arc(537, 165, 5, 0, 7)
  c.fill()
  c.restore()
}
export function opening({ active, activate, reduced, resume }) {
  let game,
    focus = 0,
    scene
  const labels = () => [
    resume()==='crossing' ? 'Enter dream' : resume() ? 'Continue' : 'Begin shift',
    'Chapters',
    'Options',
  ]
  function choose(i) {
    focus = i
    scene?.highlight()
  }
  class Afterlight extends Phaser.Scene {
    create() {
      scene = this
      this.events.once('postupdate', () =>
        document.getElementById('acquire')?.remove(),
      )
      const c = this.textures.createCanvas('seal', 1580, 760)
      const g = c.context
      g.translate(790, 380)
      g.scale(2.2, 2.2)
      engraving(g)
      c.refresh()
      this.seal = this.add.image(0, 0, 'seal')
      this.star = this.add.graphics()
      this.dust = Array.from({ length: 145 }, () => [
        Math.random(),
        Math.random(),
        Math.random(),
      ])
      this.rows = labels().map((name, i) => {
        const text = this.add
          .text(0, 0, name.toUpperCase(), {
            fontFamily: 'Manrope, sans-serif',
            color: '#f9e3bd',
            fontSize: '24px',
            resolution: 2,
          })
          .setOrigin(0.5)
          .setLetterSpacing(6)
        const area = this.add
          .zone(0, 0, 1, 1)
          .setInteractive({ useHandCursor: true })
        area.on('pointerover', () => {
          if (active()) choose(i)
        })
        area.on('pointerdown', () => {
          if (active()) activate(i)
        })
        return { text, area }
      })
      this.mark = this.add.graphics()
      this.layout()
      if (!reduced()) {
        this.tweens.add({
          targets: this.seal,
          alpha: { from: 0, to: 1 },
          duration: 880,
          ease: 'Sine.easeOut',
        })
        this.tweens.add({
          targets: this.rows.map((r) => r.text),
          alpha: { from: 0, to: 1 },
          duration: 680,
          delay: 180,
        })
      }
      this.scale.on('resize', () => this.layout())
      document.fonts.load('500 24px Manrope').then(() => {
        this.rows.forEach((r) => r.text.updateText())
        this.layout()
      })
    }
    layout() {
      const { width: w, height: h } = this.scale
      const portrait = w / h < 1.1,
        cx = w * (portrait ? 0.5 : 0.248),
        cy = h * (portrait ? 0.59 : 0.355)
      const scale = Math.min(
        (w * (portrait ? 0.73 : 0.366)) / 650,
        (h * (portrait ? 0.19 : 0.33)) / 270,
      )
      this.seal.setPosition(cx, cy).setScale(scale / 2.2)
      const step = Math.max(35, Math.min(70, h * (portrait ? 0.067 : 0.072)))
      const first = portrait
        ? Math.max(cy + 155 * scale + step, h * 0.735)
        : h * 0.618
      this.rows.forEach(({ text, area }, i) => {
        const y = first + step * i
        text
          .setPosition(cx, y)
          .setScale(Math.max(0.49, Math.min(0.95, step * 0.0126)))
        area
          .setPosition(cx, y)
          .setSize(Math.max(text.displayWidth + 70, 180), step * 0.97)
        area.input.hitArea.setTo(0, 0, area.width, area.height)
      })
      this.highlight()
    }
    highlight() {
      this.rows.forEach(({ text }, i) =>
        text.setColor(i === focus ? '#fff3d4' : '#c4b498'),
      )
    }
    update(ms) {
      if (!active()) return
      if (this.rows[0].text.text !== labels()[0].toUpperCase()) {
        this.rows[0].text.setText(labels()[0].toUpperCase())
        this.layout()
      }
      const t = reduced() ? 0 : ms * 0.001,
        g = this.star.clear(),
        { width: w, height: h } = this.scale
      for (const [a, b, z] of this.dust) {
        const x = ((a + t * 0.004 * z) % 1) * w,
          y = ((b + t * 0.009 * z) % 1) * h
        g.fillStyle(0xffda98, (0.23 + 0.18 * Math.sin(t * 1.6 + a * 92)) * z)
        g.fillCircle(x, h - y, 0.6 + z * 1.2)
      }
      const m = this.mark.clear(),
        { x, y, displayWidth: width } = this.rows[focus].text
      const pulse = 1 + Math.sin(2 * t) * 0.08
      for (const sign of [-1, 1]) {
        let s = x + sign * (width * 0.5 + 22 * pulse)
        m.lineStyle(1, 0xefbf76, 0.76)
        m.lineBetween(s, y, s + sign * w * 0.043, y)
        m.fillStyle(0xffdd9b)
        m.fillTriangle(s - sign * 6, y, s, y - 3.5, s, y + 3.5)
      }
      const top = this.seal.y - this.seal.displayHeight * 0.59,
        unit = Math.min(19, h * 0.018)
      m.lineStyle(1, 0xf5c587, 0.92)
      m.strokeCircle(x, top, unit * 0.85)
      m.strokeCircle(x, top, unit * 0.62)
      m.fillStyle(0xffda99)
      m.fillCircle(x, top, unit * 0.23)
      m.lineBetween(x - unit * 3.6, top, x - unit * 1.2, top)
      m.lineBetween(x + unit * 1.2, top, x + unit * 3.6, top)
      m.fillCircle(
        x + Math.cos(t * 0.32) * unit * 0.85,
        top + Math.sin(t * 0.32) * unit * 0.85,
        2.2,
      )
    }
  }
  game = new Phaser.Game({
    type: Phaser.CANVAS,
    transparent: true,
    banner: false,
    parent: 'cinema',
    audio: { noAudio: true },
    scene: Afterlight,
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: innerWidth,
      height: innerHeight,
    },
    input: { keyboard: false },
    fps: { target: 60 },
  })
  return {
    key(k) {
      if (k === 'ArrowDown' || k === 'ArrowUp')
        choose((focus + (k === 'ArrowDown' ? 1 : 2)) % 3)
      if (k === ' ' || k === 'Enter') activate(focus)
    },
    visible(value) {
      if (value) {
        choose(0)
        game.loop.wake()
      } else game.loop.sleep()
    },
  }
}
