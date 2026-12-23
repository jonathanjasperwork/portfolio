
import { useMemo } from 'react'
import Particles from '@tsparticles/react'

export default function ParticlesBackground() {

  const options = useMemo(() => ({
    fullScreen: {
      enable: false,
    },

    fpsLimit: 45,

    detectRetina: true,

    background: {
      color: {
        value: 'transparent',
      },
    },

    particles: {
      number: {
        value: 100,
        density: {
          enable: true,
          area: 800,
        },
      },

      color: {
        value: '#00ff99',
      },

      shape: {
        type: 'circle',
      },

      opacity: {
        value: 0.45,
      },

      size: {
        value: {
          min: 1.5,
          max: 3.5,
        },
      },

      links: {
        enable: true,
        distance: 130,
        color: '#00ff99',
        opacity: 0.25,
        width: 1,
      },

      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        random: false,
        straight: false,

        outModes: {
          default: 'out',
        },
      },
    },

    interactivity: {
      detectsOn: 'window',

      events: {
        onHover: {
          enable: true,
          mode: 'grab',
        },
      },

      modes: {
        grab: {
          distance: 160,

          links: {
            opacity: 0.65,
          },
        },
      },
    },

  }), [])

  return (
    <Particles
      id="hero-particles"
      className="hero-particles"
      options={options}
    />
  )
}
