const watchChapters = [
  ['setup', 'Sign-in'],
  ['home', 'Watch home'],
  ['status', 'Vehicle status'],
  ['actions', 'Quick actions'],
  ['find', 'Find My Vehicle'],
  ['launch', 'Go-to-market']
];

const watchSteps = [
  {
    id: 'phone',
    chapter: 'setup',
    title: 'Install with the iPhone app',
    text: 'The watch app comes with the Mercedes-Benz iPhone app. It can install automatically on the paired watch and uses the owner’s existing Mercedes me account.',
    type: 'phone',
    src: 'assets/phone-home.jpg',
    alt: 'The Mercedes-Benz iPhone app shows the owner’s vehicle, range, and service options.'
  },
  {
    id: 'qr',
    chapter: 'setup',
    title: 'Sign in from the watch',
    text: 'Opening the watch app normally triggers a sign-in prompt in the iPhone app. If the prompt doesn’t appear, scan the QR code with the iPhone camera. The deep link opens the app and starts the same sign-in flow.',
    type: 'watch',
    src: 'assets/watch-sign-in-qr.png',
    alt: 'Illustration of the Apple Watch sign-in screen with a QR code.',
    screenText: 'Scan QR code to login',
    caption: 'Reconstructed sign-in screen'
  },
  {
    id: 'prompt',
    chapter: 'setup',
    title: 'Approve watch sign-in',
    text: 'Both routes bring the owner to this prompt. The iPhone app uses its existing Mercedes me single sign-on.',
    type: 'phone',
    src: 'assets/phone-prompt.jpg',
    alt: 'The iPhone displays a prompt to log in to the Mercedes-Benz app on Apple Watch.',
    hotspots: [{ label: 'OK', x: 69, y: 56, width: 35, height: 7 }]
  },
  {
    id: 'authorise',
    chapter: 'setup',
    title: 'Connect the owner’s profile',
    text: 'The owner verifies the code and authorises the watch from the phone.',
    type: 'phone',
    src: 'assets/phone-authorise.jpg',
    alt: 'Authorisation screen with the verification code covered.',
    hotspots: [{ label: 'Authorise', x: 25, y: 91, width: 47, height: 7 }]
  },
  {
    id: 'complete',
    chapter: 'setup',
    title: 'Finish setup',
    text: 'After approval, the SDK securely hands off the session token so the owner can access their car on the watch.',
    type: 'phone',
    src: 'assets/phone-complete.jpg',
    alt: 'The authorisation successful screen and its Complete button.',
    hotspots: [{ label: 'Complete', x: 50, y: 91, width: 95, height: 7 }]
  },
  {
    id: 'home',
    chapter: 'home',
    title: 'See the car at a glance',
    text: 'The watch home screen shows the car, remaining range, and when the data last updated.',
    type: 'watch',
    src: 'assets/watch-home.jpg',
    alt: 'The watch home screen shows a silver A-Class with 407 kilometres of range.'
  },
  {
    id: 'status',
    chapter: 'status',
    title: 'Check the doors and hood',
    text: 'Vehicle status shows whether the car is locked and whether the doors, hood, and luggage compartment are closed.',
    type: 'watch',
    src: 'assets/watch-status.jpg',
    alt: 'The watch lists the vehicle, door, bonnet, and luggage compartment status.'
  },
  {
    id: 'actions',
    chapter: 'actions',
    title: 'Control the car from the watch',
    text: 'Lock, unlock, or locate the car. A later update added cabin preconditioning.',
    type: 'watch',
    src: 'assets/watch-actions.jpg',
    alt: 'Three actions on the watch: lock or unlock, find the car, and precondition the cabin.',
    hotspots: [
      { label: 'Lock or unlock', x: 30, y: 35, width: 34, height: 29, note: 'Remote locking and unlocking shipped in the first release.' },
      { label: 'Find My Vehicle', x: 70, y: 35, width: 34, height: 29, target: 'map' },
      { label: 'Cabin preconditioning', x: 50, y: 69, width: 34, height: 29, note: 'A later update added remote ventilation, heating, and cooling.' }
    ]
  },
  {
    id: 'map',
    chapter: 'find',
    title: 'Get walking directions',
    text: 'Use the car’s location to get an estimated walking time and distance. Open Apple Maps for directions.',
    type: 'watch',
    src: 'assets/watch-map.jpg',
    alt: 'The watch map shows the location of the car, 621 metres away, and a 7-minute walk.'
  },
  {
    id: 'compass',
    chapter: 'find',
    title: 'Follow the compass',
    text: 'The compass shows the direction and distance to the car directly on the watch.',
    type: 'watch',
    src: 'assets/watch-compass.jpg',
    alt: 'Compass guidance on the watch shows the car 621 metres away.'
  },
  {
    id: 'launch',
    chapter: 'launch',
    title: 'How we launched',
    text: [
      'I proposed an App Store In-App Event so owners could discover the watch app on the Mercedes-Benz App listing. We published “Now on Apple Watch” as a Major Update.',
      'I worked with marketing to coordinate LinkedIn posts from Mercedes-Benz executives, including Chief Software Officer Magnus Östberg. I also shared the launch in my own post.'
    ],
    type: 'phone',
    src: 'assets/app_store_event_2.PNG',
    alt: 'The Mercedes-Benz App Store Major Update event, titled Now on Apple Watch.'
  }
];
