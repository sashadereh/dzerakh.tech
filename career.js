const companies = [
  {
    id: 'jetbrains',
    name: 'JetBrains',
    period: '2026–present',
    role: 'Senior Applied AI Product Manager, AI Developer Tooling',
    theme: 'lilac',
    cases: [
      {
        id: 'riderkit',
        title: 'RiderKit',
        summary: 'AI chat in Unreal Editor backed by Rider’s code intelligence and debugger.',
        caseSummary: 'I saw an opportunity to give game developers access to Rider’s code intelligence and debugger from Unreal Editor, where they spend much of their time. I led discovery and scoped the AI chat MVP. I chose a private preview for the first release and shipped it to studios.',
        illustration: {
          src: 'assets/riderkit-workflow.png',
          alt: 'RiderKit connects Unreal Editor’s scene, Blueprints, logs, and editor state with Rider’s code navigation, inspections, and debugger.',
          width: 2007,
          height: 1389,
          showOnCard: true
        },
        highlight: 'X studios',
        label: 'in one wave of the private preview*',
        metricNote: '* Exact figures are confidential.',
        feature: true
      },
      {
        id: 'unreal-agents',
        aliases: ['engine-support'],
        title: 'Rider for coding agents',
        summary: 'Shipped Unreal Engine agent skills and integrated Unity CLI with Rider.',
        caseSummary: 'As game developers adopted coding agents, I focused on giving those agents access to Rider’s code intelligence and the game editor. I led public releases for Unreal Engine and Unity so developers could use Rider’s tools with their preferred agents.',
        highlight: 'XX pp',
        label: 'increase in four-week retention among activated Unreal Engine users*',
        metricNote: '* The exact figure is confidential.',
        details: [
          [
            'Unreal Engine for Agents',
            'I shipped JetBrains-authored skills for Unreal C++ code authoring, live debugging, and testing. Rider MCP gave agents access to code and project context, and hooks helped check agent-generated changes.',
            ['Rider 2026.2 release notes', 'https://www.jetbrains.com/rider/whatsnew/2026-2/']
          ],
          [
            'Unity for Agents',
            'I launched Unity for Agents. Rider pairs its MCP server with Unity CLI, the Pipeline package, and Unity’s agent skills. Developers can set up these tools from Rider so their agent can edit C# and check the result in the running Unity Editor.',
            ['Unity for Agents integration', 'https://youtrack.jetbrains.com/projects/RIDER/issues/RIDER-143253/Unity-for-Agents-Unity-MCP-Pipeline-Package-Integration']
          ],
          ['Agent evaluations', 'I co-designed coding-agent evaluations with the ML team and ran them in an evaluation harness to compare task outcomes and how many iterations agents needed with the Rider MCP integration.']
        ]
      },
      {
        id: 'gamedev-strategy',
        title: 'Game development strategy',
        summary: 'Set 2026–2027 portfolio priorities for Unreal Engine, Unity, and Godot.',
        caseSummary: 'I wrote the 2026 and 2027 strategies for Rider across Unreal Engine, Unity, and Godot. I used usage data, market research, and customer feedback to set priorities and turn them into release plans.',
        highlight: '2 strategies',
        label: 'approved by senior leadership'
      },
      {
        id: 'rider-releases',
        title: 'Rider GameDev portfolio',
        summary: 'Led product delivery from planning to launch for Rider 2026.2 and 2026.3.',
        caseSummary: 'I lead product for Rider’s game development portfolio across Unreal Engine, Unity, and Godot.',
        highlight: 'X people',
        label: 'on the GameDev team*',
        metricNote: '* The exact team size is confidential.',
        detailsTitle: 'GameDev features I shipped',
        details: [
          [
            'Unity Profiler',
            'I led the Unity Profiler integration so developers could investigate CPU hotspots in Rider. They could inspect a Unity snapshot and jump from a profiler call to the corresponding source code.',
            ['Unity Profiler documentation', 'https://www.jetbrains.com/help/rider/Unity_Profiler_Assistance.html#navigate-to-source-code']
          ],
          [
            'Godot support',
            'I led Rider’s Godot work across GDScript formatting, project templates, and a live connection to the Godot Editor. We shipped C# and GDScript debugging that lets developers inspect the active scene tree and node properties at a breakpoint.',
            ['Rider 2026.3 release notes', 'https://www.jetbrains.com/rider/whatsnew/2026-3/']
          ],
          [
            'Command-line argument presets',
            'I worked with a studio partner and interviewed C++ developers to design reusable launch presets. Developers can switch between sets of arguments without editing their run configurations. We shipped a follow-up within two weeks based on user feedback.',
            ['Command-line argument presets', 'https://www.jetbrains.com/help/rider/Command_Line_Argument_Presets.html']
          ],
          [
            'Lua support',
            'I led product work on Rider’s Lua plugin, which we released in beta for developers using Lua, LuaJIT, and Luau.',
            ['JetBrains IDEs 2026.3 release notes', 'https://www.jetbrains.com/ides/whatsnew/2026-3/']
          ],
          [
            'Verse support',
            'I led product work on native Verse support for Unreal Engine 6 projects. The beta added code completion, navigation, and diagnostics in Rider.',
            ['Verse support in Rider', 'https://www.jetbrains.com/rider/whatsnew/2026-3/']
          ]
        ]
      }
    ]
  },
  {
    id: 'mbition',
    name: 'Mercedes-Benz',
    period: '2021–2026',
    role: 'Senior Technical Product Manager, Mercedes-Benz App & Bluetooth SDK',
    source: ['Featured on MBition’s product page', 'https://mbition.io/products/mercedes-benz-app/#:~:text=Alexander%20Dzerakh%2C%20Technical%20Product%20Manager'],
    theme: 'blue',
    cases: [
      {
        id: 'apple-watch',
        title: 'Mercedes-Benz on Apple Watch',
        summary: 'Launched the watch app so owners could check, lock, and find their car from their wrist.',
        caseSummary: 'I led the Mercedes-Benz Apple Watch companion from Figma concept to global rollout. Owners could check their car, lock or unlock it, and find it from their wrist.',
        highlight: '~100K',
        label: 'monthly active users',
        feature: true,
        visual: 'watch'
      },
      {
        id: 'google-maps',
        title: 'Google Maps migration',
        summary: 'Moved the Mercedes-Benz app from HERE to Google Maps across vehicle generations.',
        caseSummary: 'I led the switch from HERE to Google Maps across vehicle generations. The Mercedes-Benz App shipped the integration before the first MB.OS vehicles reached customers.',
        highlight: 'XX%',
        label: 'reduction in annual map-licensing costs*',
        metricNote: '* Exact savings are confidential.'
      },
      {
        id: 'bluetooth-sdk',
        title: 'Owned the Bluetooth SDK',
        summary: 'Shipped a new SDK for the E-Class and kept earlier vehicles supported.',
        caseSummary: 'I owned both Bluetooth SDK versions and led their integration into the Mercedes-Benz App. Send to Car had to work on the new E-Class and on earlier vehicles.',
        highlight: '3 teams',
        label: 'supported by the SDK',
        details: [
          ['Scope', 'We maintained the original SDK for earlier vehicle generations and built a second version for the new E-Class. Existing app features had to work across both.'],
          ['What I did', 'I managed the integration of both versions in the app and worked with security, head-unit engineers, and suppliers on the new SDK. I deferred new features to protect compatibility and the production date.'],
          ['Result', 'The new SDK passed security review and shipped in time for series production. Send to Car worked on the new E-Class and earlier vehicles. The new SDK became the baseline for later vehicle generations.']
        ]
      },
      {
        id: 'team-leadership',
        title: 'Product leadership',
        summary: 'Led product for two cross-functional teams and coached three colleagues into product roles.',
        highlight: '20 people',
        label: 'across two teams',
        details: [
          ['Scope', 'I led product for iOS, Android, QA, design, and backend across two teams. I worked with directors on roadmap and launch decisions for the app.'],
          ['Coaching', 'I conducted performance reviews for the team. I wrote an onboarding plan and coached an iOS engineer and two designers moving into product roles. We worked through product decisions, team relationships, and technical issues.'],
          ['Scale', 'The Mercedes-Benz app served more than five million monthly active users.']
        ]
      },
      {
        id: 'ev-routing',
        title: 'EV routing',
        summary: 'Redesigned route planning using map data and live vehicle attributes.',
        details: [
          ['Scope', 'I owned navigation, routing, positioning, and map data for over four years. The work spanned map providers, cloud services, vehicles, and the mobile app.'],
          ['What I did', 'I led the redesign to make charging stops and battery estimates easier to scan. I also worked with regional and global map providers to triage accuracy and freshness issues.'],
          ['Result', 'We launched globally. The redesign put total charging time in the route summary and grouped expected charge on arrival, charging time, and charge on departure for each stop. Usage increased after launch, and driver feedback was positive.']
        ]
      },
      {
        id: 'roadmap-tool',
        title: 'Built a Roadmap Tool for HQ',
        summary: 'Helped the business team at Mercedes-Benz HQ score roadmap proposals faster.',
        caseSummary: 'I helped the Mercedes-Benz business team score roadmap proposals faster. They started using the browser tool at the Stuttgart workshop where I built it.',
        highlight: 'MyStar',
        label: 'of the Month award · April 2025',
        details: [
          ['Interviewed the business team', 'During the workshop, I asked product, marketing, and sales colleagues where they lost time. For every epic or project, they copied an Excel template and entered the data again.'],
          ['Shipped during the workshop', 'I built a browser form during the breaks. It used the team’s scoring rules and showed the score as they filled it in. I shared a link that worked with their existing corporate login.'],
          ['Adopted on the spot', 'The team started using it at the workshop. They scored proposals faster, shared the tool with colleagues, and came back with requests for improvements.']
        ]
      }
    ]
  },
  {
    id: 'mapbox',
    name: 'Mapbox',
    period: '2020',
    role: 'Senior Software Engineer, Automotive Navigation SDK',
    theme: 'aqua',
    cases: [
      {
        id: 'electronic-horizon',
        title: 'Electronic Horizon for BMW',
        summary: 'Led a pilot from requirements to a validated SDK prototype for predictive road data.',
        highlight: '~20 attributes',
        label: 'exposed through the OEM API',
        feature: true,
        steps: ['Read vehicle position', 'Predict the likely road ahead', 'Expose road attributes to the vehicle'],
        details: [
          ['Problem', 'BMW needed road data ahead of the vehicle for driver-assistance use cases, with or without an active navigation route.'],
          ['What I built', 'I designed the predictive map architecture and built the Most Probable Path algorithm. It used speed, road class, and traffic to estimate likely turns, and I exposed curvature, speed limits, slope, and other road data through an Android SDK API.'],
          ['Result', 'BMW tested the pilot on real routes. The work helped secure BMW as a launch partner, and BMW later shipped Curve-Ahead View using Electronic Horizon data.']
        ]
      },
      {
        id: 'navigation-core',
        title: 'Navigation SDK core',
        summary: 'Worked on map matching and co-designed a way to combine GPS and gyroscope data.',
        details: [
          ['Scope', 'I worked on the shared C++ navigation core that mobile SDKs used for navigation and vehicle positioning.'],
          ['What I did', 'I worked on map-matching algorithms and co-designed an architecture that combined GPS and gyroscope signals to improve vehicle positioning for Electronic Horizon.']
        ]
      }
    ]
  },
  {
    id: 'solarwinds',
    name: 'SolarWinds',
    period: '2018–2019',
    role: 'Senior Software Engineer, Cloud-to-Cloud Backup SaaS Platform',
    theme: 'peach',
    cases: [
      {
        id: 'msqueryresolver',
        title: 'Production backup diagnostics',
        summary: 'Built a tool to replay backup failures with sanitized event data.',
        highlight: '10h → 2h',
        label: 'time to investigate a backup failure',
        feature: true,
        details: [
          ['Problem', 'Support and engineering struggled to reproduce backup failures that occurred on customer accounts.'],
          ['What I built', 'I built and deployed MsQueryResolver after prototyping it at a hackathon. Authorized users could replay sanitized backup events that preserved event types and stripped sensitive fields.'],
          ['Result', 'Three teams adopted it. Investigation time fell from ten hours to two, and the tool helped resolve two longstanding bugs.']
        ]
      },
      {
        id: 'cloud-backup',
        title: 'Cloud-to-cloud backup',
        summary: 'Shipped C++ backup and restore features that helped take the SaaS product from beta to production.',
        highlight: 'XX%',
        label: 'month-over-month revenue growth*',
        metricNote: '* The exact figure is confidential.',
        details: [
          ['Problem', 'The C++ backend reused code built for local files. Fetching items through cloud APIs took longer, especially for large accounts.'],
          ['What I built', 'I batched and parallelized reads for the initial full backup. Subsequent runs fetched only changes. I also added support for Microsoft calendar events.'],
          ['Result', 'We took the SaaS product from beta to production.']
        ]
      }
    ]
  },
  {
    id: 'wargaming',
    name: 'Wargaming',
    period: '2016–2018',
    role: 'Software Engineer, WoT Blitz Mobile Game & Tools',
    source: ['World of Tanks Blitz official site', 'https://wotblitz.com/en'],
    theme: 'olive',
    cases: [
      {
        id: 'tank-models',
        title: 'Tank model optimization',
        summary: 'Reused the live tank model with a damage texture when a tank was destroyed.',
        highlight: '−15%',
        label: 'overall game RAM use on average',
        feature: true,
        details: [
          ['Problem', 'Most intact and destroyed tank models shared the same geometry, but every battle loaded both into memory.'],
          ['What I built', 'After the Supertest, I changed the game client so a destroyed tank kept the live tank model and got a damage texture. Players could still hide behind the dead tank.'],
          ['Result', 'Tank-model RAM use fell about 50%, overall game RAM use fell 15% on average, and the production build was 6% smaller.']
        ]
      },
      {
        id: 'qa-builds',
        title: 'Faster dev builds',
        summary: 'Moved game assets out of dev builds so teams could reuse files on their devices.',
        highlight: '3 GB → 100 MB',
        label: 'dev build size',
        details: [
          ['What I built', 'I integrated SVN into dev builds so the game fetched matching assets at startup. Later builds reused local assets and downloaded only the changes.'],
          ['Result', 'With assets already on the device, a new dev build was ready to run in about five minutes, down from about 90 minutes.']
        ]
      },
      {
        id: 'release-automation',
        title: 'CI/CD automation',
        summary: 'Co-built a bot that moved changes from Jira to review, QA, and merge.',
        highlight: '10+ teams',
        label: 'adopted the workflow',
        details: [
          ['What we built', 'Another engineer and I built a Python bot that assigned reviewers, triggered builds, handed changes to QA, and merged code after the checks passed.'],
          ['Result', 'At least ten teams adopted it, and the release cycle shortened by several days. The work informed part of my master’s thesis.']
        ]
      }
    ]
  },
  {
    id: 'bittorrent',
    name: 'BitTorrent',
    period: '2014–2016',
    role: 'Software Engineer, BitTorrent Sync',
    theme: 'rose',
    cases: [
      {
        id: 'support-uploader',
        title: 'Sync Support Uploader',
        summary: 'Built a browser uploader so support could receive large logs and screen recordings.',
        highlight: '~1,000',
        label: 'monthly active users',
        feature: true,
        details: [
          ['Problem', 'Zendesk’s attachment limit kept customers from sending some of the files support needed to diagnose issues.'],
          ['What I built', 'I created a browser uploader that resumed interrupted transfers and an agent console to generate upload links and connect files to Zendesk tickets. I deployed the service to AWS.'],
          ['Result', 'The uploader reached about 1,000 monthly active users. It still works today.', ['Open Sync Support Uploader', 'https://upload.resilio.com/login/']]
        ]
      },
      {
        id: 'help-requests',
        title: 'Help request pipeline',
        summary: 'Gave app and web feedback a common route into Zendesk.',
        details: [
          ['Problem', 'The app could confirm submission even if the request never made it to Zendesk. Several services had to pass the request and its logs between them.'],
          ['What I built', 'I rewrote feedback collection in the C++ client and built one service to accept requests from both the app and web, store logs, and create tickets.'],
          ['What I observed', 'I saw no delivery failures from rollout until I left. Ticket volume increased while the user base stayed roughly the same.']
        ]
      },
      {
        id: 'health-monitor',
        title: 'Health Monitor',
        summary: 'Built an internal dashboard and automated checks for service failures.',
        highlight: '6 services',
        label: 'monitored',
        details: [
          ['What I built', 'I wrote the Python services that ran the checks and built a web console to configure checks, view status, and choose alert channels.'],
          ['Incident', 'An hourly check caught an overnight failure in the feedback pipeline. The alert gave us a starting point for the investigation the next morning.']
        ]
      },
      {
        id: 'sync-client',
        title: 'BitTorrent Sync client',
        summary: 'Built cross-platform C++ features for peer-to-peer file sync and investigated customer issues.',
        details: [
          ['Client work', 'I built features in the desktop sync client and tested changes on Linux, macOS, and Windows.'],
          ['Customer issues', 'I investigated escalated support tickets. To fix a port-forwarding bug, I recreated the failure using several connected routers.']
        ]
      }
    ]
  }
];
