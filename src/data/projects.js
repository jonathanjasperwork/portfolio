export const projects = [
  {
    name: 'Pedal Analytics Dashboard',
    description:
      'A Streamlit dashboard for analyzing padel courts in Indonesia using a dataset of approximately 1,400 courts.',
    image: `${import.meta.env.BASE_URL}padel.webp`,
    imageAlt: 'Pedal Analytics Dashboard showing padel court data visualizations',
    technologies: ['Python', 'Beautiful Soup', 'Pandas', 'NumPy', 'Streamlit'],
    github: 'https://github.com/jonathanjasperwork/pedal-data-dashboard',
    demo: 'https://pedal-data-dashboard.streamlit.app',
    category: 'Data Analytics',
  },
  {
    name: 'Honeypot Lab',
    description:
      'A Cowrie-based SSH/Telnet honeypot homelab that collects, stores, and analyzes attacker activity to identify common attack scenarios, authentication attempts, command execution, and malware delivery attempts.',
    image: `${import.meta.env.BASE_URL}honeypot.webp`,
    imageAlt: 'Cowrie honeypot lab showing captured SSH and Telnet activity',
    technologies: ['Cowrie'],
    github: 'https://github.com/jonathanjasperwork/honeypot-homelab',
    demo: '',
    category: 'Cybersecurity',
  },
  {
    name: 'Password Strength Lab',
    description:
      'A hands-on cybersecurity lab exploring how password length, character sets, and predictability affect password security using John the Ripper.',
    image: `${import.meta.env.BASE_URL}password.webp`,
    imageAlt: 'Password strength testing and security analysis lab',
    technologies: ['John the Ripper'],
    github: 'https://github.com/jonathanjasperwork/password-strength-lab',
    demo: '',
    category: 'Cybersecurity',
  },
  {
    name: 'Food Service Automation',
    description:
      'A small automation project for ordering lunch at Siloam Hospitals, built as an introduction to Bash scripting and cron.',
    image: `${import.meta.env.BASE_URL}food-automation.webp`,
    imageAlt: 'Food service ordering automation project',
    technologies: ['Python', 'Bash Scripting', 'cron', 'WSL'],
    github: 'https://github.com/jonathanjasperwork/food-service-automation',
    demo: '',
    category: 'Automation',
  },
];
