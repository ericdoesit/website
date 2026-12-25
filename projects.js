var PROJECTS = {
  'kinetic-quotes': {
    year: 2026,
    tags: ['design', 'motion'],
    categoryLabel: 'Design / Animation',
    title: 'Kinetic Quotes',
    shortDescription: 'An experimental kinetic typography piece driven by code — built from a custom layout, motion, and easing system and rendered live in the browser.',
    deliverable: 'Code-driven kinetic typography study, playable live in the browser.',
    challenge: 'Explore whether expressive, music-synced kinetic typography — with the weight, pacing, and tactile timing of traditional motion design — can live natively as lightweight web code.',
    solution: 'Designed a modular typographic language paired with reusable motion behaviors, custom easing curves, and real-time physics, then choreographed each cut to the beat.',
    logic: 'Treating layout, animation primitives, and easing curves as a shared design system turns a sequence of distinct visual worlds into one cohesive piece that plays crisply at any resolution.',
    sections: [
      {
        label: 'Interactive Piece',
        blocks: [
          { type: 'iframe', src: 'embeds/kinetic-quotes/index.html', ratio: '16/9', title: 'Kinetic Quotes — Live Web Player' },
          { type: 'caption', body: 'Rendered live as pure vector typography, SVG geometry, and real-time 2D physics directly in the browser — scales to any screen size or resolution with zero quality loss. Press Play to watch with audio.' },
          { type: 'credits', lines: ['Music: Bacao Rhythm &amp; Steel Band — “Love For The Sake Of Dub”'] }
        ]
      },
      {
        label: 'System & Craft',
        blocks: [
          { type: 'lede', body: 'An experimental study bridging editorial graphic design and programmatic animation — built as resolution-independent vector graphics that stay razor-sharp at any scale.' },
          { type: 'facts', items: [
            ['Format', '0:30 · 16:9 · 30 fps · Live Vector'],
            ['Resolution', 'Infinite — scales with zero quality loss'],
            ['Payload', '~1.5 MB self-contained web bundle']
          ] },
          { type: 'cards', items: [
            ['Frame-first layout', 'Each sequence starts as a graphic composition — color palette, scale contrast, and typographic hierarchy locked before motion begins.'],
            ['Reusable motion vocabulary', 'A curated library of distinct typographic behaviors — sliding pills, gravity-driven collisions, perspective tunnels, stacked slices, and rotating grids.'],
            ['Authored easing curves', 'Every move pulls from a personal library of named curves and damped bounce behaviors, keeping landings smooth and consistent across styles.'],
            ['Music-locked pacing', 'Cuts, reveals, and camera pushes are timed directly to the rhythm of the track so the typography feels choreographed rather than procedural.']
          ] }
        ]
      },
      {
        label: 'Styleframes',
        blocks: [
          { type: 'images', columns: 2, items: [
            'images/kinetic-quotes/frame-01-bubbles.webp',
            'images/kinetic-quotes/frame-02-ballfall.webp',
            'images/kinetic-quotes/frame-03-boxtunnel.webp',
            'images/kinetic-quotes/frame-04-boxes.webp',
            'images/kinetic-quotes/frame-05-lanes.webp',
            'images/kinetic-quotes/frame-06-credit.webp'
          ] }
        ]
      }
    ]
  },
  'agentic-motion': {
    year: 2026,
    tags: ['motion', '3d'],
    categoryLabel: 'Agentic Process',
    title: 'Agentic Motion Workflow',
    shortDescription: 'Eric Zunkley directs AI agents inside After Effects and Blender to speed up motion production, shown on an award-submission campaign recap.',
    deliverable: 'AI agents working inside After Effects and Blender to speed up production.',
    challenge: 'Motion production is slow: hundreds of keyframes, format versions and late changes, all on tight deadlines.',
    solution: 'I connected Claude Code to live After Effects and Blender, then taught it my tools, my easing and my QC standards.',
    logic: 'The agent handles the mechanical work fast, so my time goes to concept and craft. It works in my style, so the speed costs nothing in quality.',
    sections: [
      {
        label: 'Case Study: Who Should Pay',
        blocks: [
          { type: 'lede', body: "A three-minute campaign recap for an awards submission, built with an agent working live in After Effects. I art directed. The agent built, timed and checked." },
          { type: 'facts', items: [
            ['Format', '3:00 · 16:9 · 30 fps'],
            ['Build', '147 comps · 1,400+ layers'],
            ['Captions', '40 timed to VO']
          ] },
          { type: 'cards', items: [
            ['Subtitles', 'Transcribed locally, built as caption layers and retimed automatically whenever the VO changed.'],
            ['Three results comps', 'Count-up data cards that stayed locked to the VO through every re-cut.'],
            ['Text animation', 'Titles and labels built to my direction, word by word.'],
            ['Directed through my tools', 'Every ease came by name from my Ease Library, so a note became an exact edit.']
          ] },
          { type: 'figures', items: [
            { src: 'images/effies/ease-library-cubicin.webp', ratio: 1.048,
              alt: 'Easy Does It Ease Library panel in After Effects: a curve editor beside a grid of named easing presets',
              caption: 'Ease Library: every move came from one of these named curves, so motion stays consistent across all 147 comps.' },
            { src: 'images/effies/power-layers-geometric.webp', ratio: 0.668,
              alt: 'Easy Does It Power Layers panel in After Effects: layer start times staggered on a shrinking geometric curve',
              caption: 'Power Layers: staggers on a set curve, so every cascade keeps the same rhythm.' }
          ] }
        ]
      },
      {
        label: 'Faster Production',
        blocks: [
          { type: 'concepts', items: [
            ['Versions without the wait', 'Format variants, frame-rate conforms and captions run while I keep designing.'],
            ['Notes applied on the spot', 'Review feedback becomes exact keyframe changes right away, each one undoable.'],
            ['Cleaner first cuts', 'An automated QC pass catches pops, overlaps and unreadable type before review.'],
            ['Speed without losing style', 'The agent animates with my measured curves and timing, so fast still looks like my work.']
          ] }
        ]
      },
      {
        label: 'The Craft Behind The Prompt',
        blocks: [
          { type: 'quote', text: 'The prompt is only as good as the designer writing it.' },
          { type: 'concepts', items: [
            ['Design and motion vocabulary', 'Knowing the right terms turns a vague ask into exact direction. “Ease in hard, settle slowly, stagger each word by three frames” gets the move I mean.'],
            ['References that fit the brief', 'I source references that match the project’s goals and theme, then point the agent at the technique. The “Open Letters” title came from a breakdown of reference titles I chose.']
          ] }
        ]
      },
      {
        label: 'Storyboards',
        blocks: [
          { type: 'lede', body: 'Click a frame or thumbnail to step through.' },
          { type: 'storyboards', items: [
            { title: 'Influencer Wall · 2D in After Effects', src: 'images/effies/storyboards/influencer-2d', count: 8 },
            { title: 'Influencer Wall · 3D in Blender', src: 'images/effies/storyboards/influencer-layout', count: 8 },
            { title: 'Influencer Wall · Final', src: 'images/effies/storyboards/influencer', count: 8 }
          ] },
          { type: 'caption', body: 'I animated the wall in 2D in After Effects first. Claude then rebuilt it in 3D in Blender from that animation, and scripts baked the camera and every screen back into After Effects. All three boards show the same moments.' },
          { type: 'storyboards', items: [
            { title: 'Propaganda Open', src: 'images/effies/storyboards/propaganda', count: 8 },
            { title: 'Earned Media', src: 'images/effies/storyboards/headlines', count: 8 }
          ] }
        ]
      },
      {
        label: 'The System',
        blocks: [
          { type: 'pipeline',
            label: 'Pipeline: I direct Claude Code, which uses my tools, connects through MCP to After Effects and Blender, renders and proofs the result, and returns it to me for notes.',
            loop: 'Review notes → next pass',
            nodes: [
              { kicker: 'Direction', title: 'Me', body: 'Brief and notes in plain language' },
              { kicker: 'Agent', title: 'Claude Code', body: 'Works with my tools:', accent: true,
                kit: ['Ease Library', 'Power Layers', 'What The FPS', 'Style profile', 'Craft skills'] },
              { kicker: 'Bridge', title: 'MCP', body: 'Live link into the apps' },
              { stack: [{ kicker: '2D', title: 'After Effects' }, { kicker: '3D', title: 'Blender' }] },
              { kicker: 'Check', title: 'Render &amp; Proof', body: 'Frames and a 41-point QC pass' }
            ] }
        ]
      },
      {
        label: 'Stack',
        blocks: [
          { type: 'pills', items: ['Claude Code', 'Model Context Protocol', 'After Effects', 'Blender', 'ExtendScript', 'Python', 'whisper.cpp', 'ffmpeg'] },
          { type: 'credits', lines: ['After Effects connection built on the open-source <a href="https://github.com/solomondivyananth/aftereffects-mcp" target="_blank" rel="noopener">AE MCP Bridge</a> by Solomon Divyananth (MIT), configured and extended with my own tools.'] }
        ]
      }
    ]
  },
  'sharon-zunkley': {
      "year": 2025,
      "tags": [
          "design",
          "product"
      ],
      "categoryLabel": "Design & Development",
      "title": "Branding and Website",
      "deliverable": "Custom Real Estate Website",
      "challenge": "Sharon was running her real estate site on a GoDaddy template that didn't represent her experience and didn't align with her brand.",
      "solution": "Built a custom site around her brand: a luxury editorial aesthetic uncommon in the category, Sanity CMS she can operate herself, and a full integration stack — Vercel CI/CD, Typebot lead capture, SendGrid contact routing, and webhook-triggered page revalidation.",
      "logic": "Real estate sites all look the same. The design borrows from editorial fashion and luxury property — and every integration was chosen to solve a specific operational need, not pad a feature list.",
      "shortDescription": "Custom real estate website for Sharon Zunkley — luxury editorial design, Sanity CMS, and a full integration stack built on Next.js.",
      "sections": [
          {
              "label": "Process",
              "blocks": [
                  {
                      "type": "text",
                      "body": "This project was exploratory from the start. My mother had two sites, one on GoDaddy and another with her brokerage, neither reflected her personality. I was also curious what it would look like to build something real through the Claude CLI. I can read and reason through code, but not at the complexity this site ended up reaching."
                  },
                  {
                      "type": "text",
                      "body": "The process began with a scraper I wrote through Claude CLI to pull content from both existing sites — consolidating scattered copy, listings, and structure into something workable. From there, design happened in Figma first: a luxury editorial direction built out with reference imagery. That spec became the blueprint for code — writing, iterating, and solving problems in real time through conversation."
                  },
                  {
                      "type": "text",
                      "body": "Next.js, React, TypeScript, Tailwind CSS. No component library — everything custom-built to the Figma spec. Sanity CMS lets Sharon manage listings, posts, and reviews herself — content goes live instantly via webhook. Typebot handles lead capture. SendGrid routes contact form emails. Deployed on Vercel."
                  }
              ]
          },
          {
              "label": "Design",
              "blocks": [
                  {
                      "type": "images",
                      "columns": 3,
                      "items": [
                          "images/sharon-zunkley/frame-0.webp",
                          "images/sharon-zunkley/frame-1.webp",
                          "images/sharon-zunkley/frame-2.webp",
                          "images/sharon-zunkley/frame-3.webp",
                          "images/sharon-zunkley/frame-4.webp",
                          "images/sharon-zunkley/frame-5.webp"
                      ]
                  }
              ]
          }
      ],
      "credits": [
          {
              "role": "Design & Development",
              "name": "Eric Zunkley"
          },
          {
              "role": "Live Site",
              "name": "sharonzunkley.com",
              "url": "https://sharonzunkley.com"
          }
      ]
  },
  'ethos': {
      "year": 2025,
      "tags": [
          "design",
          "motion"
      ],
      "categoryLabel": "Design",
      "title": "Ethos",
      "deliverable": "Performance Marketing Concepts",
      "challenge": "Create performance marketing assets for life insurance on social — a category most people actively avoid thinking about — that stop the scroll and drive action.",
      "solution": "Three static concepts targeting different buyer objections: Price Over Time (cost urgency), Fixed Cost Q&A (rate certainty), and Seamless Online Access (frictionless sign-up).",
      "logic": "Each concept anchors to a distinct reason-to-buy without overlapping. Together they give media buyers options to test against different audience segments.",
      "imageNote": "* Images are for reference only and used as a proof of concept. Photos sourced from <a href=\"https://jakestangel.com\" target=\"_blank\" rel=\"noopener\">jakestangel.com</a>",
      "motionSection": {
          "intro": "I designed and animated two motion concepts for Ethos' performance marketing efforts.",
          "concepts": [
              {
                  "title": "Bouncing Coins — Affordability Message",
                  "body": "This concept uses dynamic motion to engage viewers with real-world physics. Four quarters bounce around the screen, reinforcing the affordability of Ethos term life insurance, which costs less than $1 a day. The movement builds curiosity and keeps attention on the message."
              },
              {
                  "title": "UGC Story — Breaking the Taboo",
                  "body": "This piece repurposes user-generated content to create a narrative around overcoming discomfort in discussing life insurance. The animation enhances the creator's message, making the topic more approachable and encouraging open conversations."
              }
          ]
      },
      "shortDescription": "Performance marketing concepts for Ethos life insurance — static design and motion.",
      "images": [
          "images/ethos/frame-1.webp",
          "images/ethos/frame-2.webp",
          "images/ethos/frame-3.webp",
          "images/ethos/frame-4.webp"
      ],
      "videos": [
          {
              "id": "1069408293",
              "title": "Ethos — Bouncing Coins",
              "ratio": "4/5"
          },
          {
              "id": "1069408320",
              "title": "UGC — Taboo Topic",
              "ratio": "4/5"
          },
          {
              "id": "1069408280",
              "title": "Ethos — Concept",
              "ratio": "9/16"
          },
          {
              "id": "1069408307",
              "title": "UGC — Taboo Topic (Alt)",
              "ratio": "9/16"
          }
      ]
  },
  'noom': {
      "year": 2024,
      "tags": [
          "motion"
      ],
      "categoryLabel": "Motion",
      "title": "Noom",
      "deliverable": "Broadcast, Performance Marketing & Product Animation",
      "challenge": "Over two years, produce hundreds of video assets across broadcast campaigns, performance marketing, and product animation — all under one consistent brand voice.",
      "solution": "Led motion design across six broadcast segments (YOUnique), hundreds of Facebook/Instagram performance variants, Lottie animations for web and app, and chatbot motion systems.",
      "logic": "At Noom's scale, every asset needs to work independently and feel part of the same system. A shared motion language across formats kept the brand coherent without slowing production.",
      "sections": [
          {
              "label": "Broadcast",
              "blocks": [
                  {
                      "type": "video",
                      "id": "916007265",
                      "ratio": "16/9"
                  },
                  {
                      "type": "text",
                      "body": "YOUnique — At Noom, I played a key role in the \"YOUnique\" broadcast campaign, designed to spotlight the distinct challenges and needs of individuals. This campaign comprised six distinct segments, each focusing on a different person, with commercials produced in both 15-second and 30-second formats. As a motion designer, my responsibility was to develop and implement a visual strategy that presented a diverse array of individuals, weaving together a tapestry of testimonials. This strategy aimed to highlight Noom's dedication to offering personalized support and solutions tailored to the unique journey of each user."
                  },
                  {
                      "type": "video",
                      "id": "1056911606",
                      "ratio": "16/9"
                  },
                  {
                      "type": "text",
                      "body": "As part of the YOUnique broadcast campaign at Noom, I developed motion tests to explore a visual language that emphasized individuality and personal journeys. Using rounded-corner squares as a foundational element, I experimented with different animation styles—some moving horizontally, others transitioning through Z-space—to create a dynamic and engaging motion system. These tests played a key role in communicating ideas with stakeholders, helping to refine the campaign's visual direction and ensure alignment before full production."
                  }
              ]
          },
          {
              "label": "Performance",
              "blocks": [
                  {
                      "type": "text",
                      "body": "During my time on the Noom marketing team, I led animation and collaborated on design for Facebook and Instagram performance videos. Over two years I developed hundreds of concepts — each tailored to specific strategy goals and crafted into 4–6 unique variants to find the top performer."
                  },
                  {
                      "type": "videos",
                      "items": [
                          {
                              "id": "995510989",
                              "ratio": "4/5"
                          },
                          {
                              "id": "995518821",
                              "ratio": "4/5"
                          }
                      ],
                      "columns": 2
                  },
                  {
                      "type": "images",
                      "columns": 5,
                      "items": [
                          "images/noom/1- Thm_Other Con_StoplightWithFoodMotion Style_Functional Form_Video Vis_RibsSalad Copy_NoomIsntAbout (00153).webp",
                          "images/noom/1- Thm_Other Con_ThisOrThat Style_Analytical Form_Video Vis_ChipsPopcorn Copy_ChangingTheWay (00056).webp",
                          "images/noom/1_CA-HQ_CT-4x5Vid_AI-NA_IT-Vid15s_IM-People-WomanExercise_LP-Exsf01_Category-Branded_VP-Flexibility_MT-Convenience of Noom_String-WeightEC_PollCopy-NA_TextOverlay-WithNoomExerciseLooks_CTA-GetThePlanThatGetsYou_Freeform-HardExercise-2 (00080).webp",
                          "images/noom/1_CA-HQ_CT-4x5Vid_AI-NA_IT-Vid30s_IM-slot-machine_LP-Exsf01_Category-Branded_VP-Psychology (Baseline)_MT-Broad_String-CompassV4NoTest_PollCopy-na_TextOverlay-ChangingTheWay_CTA-na_Freeform-na (00050).webp",
                          "images/noom/1_CA-HQ_CT-Video_AI-NA_IT-Vid30s_IM-EducationalTimeline_LP-Exsf01_Category-Branded_VP-Other_MT-Other_String-MedProductStringV1_PollCopy-NA_TextOverlay-WhyIsEveryoneTalking_CTA-SeeIfYouQualify_Freeform-SET1 (00070).webp",
                          "images/noom/1_Thm_BeforeAfter_Style_Other_Form_Video_Vis_Food_Copy_HealthyYou- (00203).webp",
                          "images/noom/1_Thm_NoomIsnt_Style_Other_Form_Video_Vis_Hand_Copy_StartToday (00071).webp",
                          "images/noom/1_Thm_Other Con_JoyfulEating Style_Other Form_Video Vis_BurgerVideo Copy_YouCanHaveFriesWithThat (00078).webp",
                          "images/noom/1_Thm_Other Con_ProblemSolutionIteration Style_Other Form_Video Vis_V1 Copy_WeightBoomerangsBack (00094).webp",
                          "images/noom/1_Thm_Pandemic_ConFogEating_Style_Other_Form_Video_Vis_It (00062).webp",
                          "images/noom/psychology.webp",
                          "images/noom/1_Thm_WeightGraph Con_WeightGraph Style_Other Form_Video Vis_WeightGraph Copy_NotFadDieting (00244).webp",
                          "images/noom/2022_Q2_YT_UK_FogEating- 01 4x5 Final (00075).webp",
                          "images/noom/4_CA-HQ_CT-1x1Vid_AI-NA_IT-Vid-10s_IM-food-egg_LP-Exsf01_Category-Branded_VP-Sustainability_MT-LongTerm_String-CompassV4_PollCopy-na_TextOverlay-WeightLossThatSticks_CTA-TakeTheQuiz_Freeform-na (00118).webp",
                          "images/noom/Waffle_01 (00090).webp"
                      ]
                  }
              ]
          }
      ]
  },
  'animated-logos': {
      "year": 2024,
      "tags": [
          "motion"
      ],
      "categoryLabel": "Motion",
      "title": "Beacon Capital",
      "deliverable": "Logo Animation",
      "challenge": "Translate two distinct brand identities into logo animations — one kinetic and abstract, one architectural and precise — each with its own motion logic.",
      "solution": "Dynamic uses a helix animation to convey energy and transformation. Beacon Capital uses a scripted dotted-to-solid stroke effect that mimics architectural drafting.",
      "logic": "Logo animation should feel like a natural extension of the brand — not just a reveal. Both concepts were designed to feel inevitable for their respective identities.",
      "videos": [
          {
              "id": "1056590766",
              "ratio": "16/9"
          },
          {
              "id": "1056591037",
              "ratio": "16/9"
          }
      ],
      "credits": [
          {
              "role": "Design & Art Direction",
              "name": "workof.club",
              "url": "https://workof.club/"
          },
          {
              "role": "Animation",
              "name": "Eric Zunkley"
          }
      ]
  },
  'athletic-greens': {
      "year": 2021,
      "tags": [
          "design",
          "motion"
      ],
      "categoryLabel": "Motion",
      "title": "Athletic Greens",
      "deliverable": "Internal Sizzle Reel",
      "challenge": "Produce a compelling internal sizzle reel in one week combining voiceover, action photography, product shots, and tabletop footage.",
      "solution": "Worked with an editor and audio engineer to cut a fast-paced brand video using the owner's script as the narrative backbone.",
      "logic": "Tight deadline meant every decision had to serve the cut. The reel needed to communicate product quality and brand energy without wasting a frame.",
      "videos": [
          {
              "id": "1001825990",
              "ratio": "16/9"
          }
      ]
  },
  'walkman': {
      "year": 2021,
      "tags": [
          "design"
      ],
      "categoryLabel": "Design",
      "title": "Walkman",
      "deliverable": "Nonprofit Design & Social Rebrand",
      "challenge": "Two projects for the National MS Society: design a benefit t-shirt for the Walk MS event, and rebrand the Emerging Leaders Board Instagram presence.",
      "solution": "Collaborated with illustrator Corey Jennings to translate artwork into a wearable vector design for Walk MS. For the IG rebrand, developed multiple template layouts exploring color, type, and visual direction.",
      "logic": "Nonprofit design has to work on a budget and at scale. The shirt design needed to hold up in production; the IG templates needed to be easy for the team to execute without a designer.",
      "sections": [
          {
              "label": "Concept Art",
              "blocks": [
                  {
                      "type": "images",
                      "items": [
                          "images/walkman/frame-1.webp"
                      ],
                      "columns": 1
                  }
              ]
          },
          {
              "label": "Final Design",
              "blocks": [
                  {
                      "type": "images",
                      "items": [
                          "images/walkman/frame-2.webp",
                          "images/walkman/frame-3.webp",
                          "images/walkman/frame-4.webp",
                          "images/walkman/frame-5.webp"
                      ],
                      "columns": 2
                  }
              ]
          },
          {
              "label": "Social Presence",
              "blocks": [
                  {
                      "type": "images",
                      "items": [
                          "images/walkman/frame-6.webp",
                          "images/walkman/frame-7.webp"
                      ],
                      "columns": 2
                  }
              ]
          }
      ]
  },
  'taco-bell-broadcast': {
      "year": 2019,
      "tags": [
          "design"
      ],
      "categoryLabel": "Design",
      "title": "Taco Bell\nBroadcast",
      "deliverable": "Nine Broadcast Spots",
      "challenge": "As Design Director of Food at Deutsch LA, lead the visual language for nine national broadcast spots — each with its own creative concept but needing to feel unified as a campaign.",
      "solution": "Developed a consistent food-forward motion system that could stretch from surreal (Beyond Imagination) to grounded (Undivided Attention) across all nine spots.",
      "logic": "Food design at broadcast scale means every frame has to make the product look irresistible. Lighting, motion, and pacing all serve that single goal.",
      "videos": [
          {
              "id": "433650503",
              "ratio": "16/9"
          },
          {
              "id": "433660304",
              "ratio": "16/9"
          },
          {
              "id": "433697527",
              "ratio": "16/9"
          },
          {
              "id": "433702569",
              "ratio": "16/9"
          },
          {
              "id": "433705718",
              "ratio": "16/9"
          },
          {
              "id": "433707053",
              "ratio": "16/9"
          },
          {
              "id": "433740125",
              "ratio": "16/9"
          },
          {
              "id": "433741665",
              "ratio": "16/9"
          },
          {
              "id": "433746272",
              "ratio": "16/9"
          }
      ]
  },
  'taco-bell-organic-social': {
      "year": 2019,
      "tags": [
          "design"
      ],
      "categoryLabel": "Design",
      "title": "Taco Bell\nSocial",
      "deliverable": "Three Social Campaigns",
      "challenge": "Design scroll-stopping social content across three distinct campaigns — Party Packs, Vegetarian, and Delivery — each with its own visual identity and platform requirements.",
      "solution": "Party Packs used flash photography and instant film aesthetics. Vegetarian used vibrant plating with kaleidoscope effects. Delivery placed Taco Bell in grounded everyday scenes. Each campaign produced assets for 1:1, 16:9, and 9:16 formats.",
      "logic": "Social content at this scale requires a system, not a series of one-offs. Each campaign had defined visual rules that let the team produce variants without losing coherence.",
      "sections": [
          {
              "label": "Party Packs",
              "blocks": [
                  {
                      "type": "text",
                      "body": "As the Design Director of Food at Deutsch LA, I led the direction for Taco Bell's \"Party Packs\" broadcast spots. The concept was centered around capturing the essence of a party at its most authentic, utilizing flash photography and instant film to convey the feeling of being immersed in the moment. The visuals were a mix of candid and posed shots, featuring subjects engaging with the camera, enjoying tacos, or involved in various playful activities. This project marked our first social media initiative, faced with a very tight budget, which required us to adopt a resourceful approach. We managed to successfully execute the shoot at Steelhead, demonstrating our team's ability to deliver high-impact creative work under significant constraints."
                  },
                  {
                      "type": "images",
                      "columns": 4,
                      "items": [
                          "images/taco-bell-organic-social/EverydayDinner_9x16_sm2.webp",
                          "images/taco-bell-organic-social/Friendsgiving_9x16_sm2.webp",
                          "images/taco-bell-organic-social/GameDay_9x16_sm2.webp",
                          "images/taco-bell-organic-social/Holidays_9x16_sm2.webp"
                      ]
                  },
                  {
                      "type": "images",
                      "columns": 2,
                      "items": [
                          "images/taco-bell-organic-social/frame-1.webp",
                          "images/taco-bell-organic-social/frame-2.webp",
                          "images/taco-bell-organic-social/frame-3.webp",
                          "images/taco-bell-organic-social/frame-4.webp"
                      ]
                  },
                  {
                      "type": "images",
                      "columns": 4,
                      "items": [
                          "images/taco-bell-organic-social/1X1_TB_PP_GameDay_Grubhub.gif",
                          "images/taco-bell-organic-social/1X1_TB_PP_GeneralNight_Grubhub.gif",
                          "images/taco-bell-organic-social/1X1_TB_PP_Thanksgiving_Grubhub.gif",
                          "images/taco-bell-organic-social/1X1_TB_PP_Winter_Grubhub.gif"
                      ]
                  },
                  {
                      "type": "images",
                      "columns": 4,
                      "items": [
                          "images/taco-bell-organic-social/9x16_TB_PP_GameDay_Grubhub.gif",
                          "images/taco-bell-organic-social/9x16_TB_PP_GeneralNight_Grubhub.gif",
                          "images/taco-bell-organic-social/9x16_TB_PP_Thanksgiving_Grubhub.gif",
                          "images/taco-bell-organic-social/9x16_TB_PP_Winter_Grubhub.gif"
                      ]
                  },
                  {
                      "type": "credits",
                      "lines": [
                          "Client — Taco Bell",
                          "Agency — Deutsch",
                          "Design Director of Food — Eric Zunkley",
                          "AD/CW — Bryan Abbott, Beau Abbott",
                          "Production — Steelhead",
                          "Director/Photographer — Eric Kaufman, Ben Morris"
                      ]
                  }
              ]
          },
          {
              "label": "Vegetarian",
              "blocks": [
                  {
                      "type": "text",
                      "body": "In our Taco Bell campaign, we focused on transforming the perception of the brand's vegetarian options, presenting them in such a vibrant and engaging way that they became unmissable. Our creative approach involved crafting seductive and visually compelling posts, spotlighting the brand's standout vegetarian dishes to capture the audience's attention. We aimed to highlight the attractiveness and appeal of these options, producing content that not only stopped viewers in their tracks but also made these choices appear irresistibly appealing. The process involved meticulously photographing beautifully arranged plates of food, followed by enhancing these images with a kaleidoscope effect in post-production, adding an extra layer of intrigue and allure to our presentation."
                  },
                  {
                      "type": "images",
                      "columns": 2,
                      "items": [
                          "images/taco-bell-organic-social/frame-5.webp",
                          "images/taco-bell-organic-social/frame-7.webp",
                          "images/taco-bell-organic-social/frame-8.webp",
                          "images/taco-bell-organic-social/frame-9.webp"
                      ]
                  },
                  {
                      "type": "text",
                      "body": "Utilizing Cinema 4D, we meticulously crafted a kaleidoscope effect, which was then synergistically combined with footage of rotating plates of food. This approach not only elevated the realism of the effect but also augmented the allure of the showcased items. The meticulously designed artful plates of food were initially captured in high-resolution video, ensuring that the base footage was of the highest quality. Subsequently, in post-production, we created the kaleidoscope effect created in Cinema 4D, leveraging its capabilities to produce a mesmerizing, dynamic visual experience."
                  },
                  {
                      "type": "videos",
                      "columns": 3,
                      "items": [
                          {
                              "id": "378049810",
                              "ratio": "1/1"
                          },
                          {
                              "id": "378049827",
                              "ratio": "1/1"
                          },
                          {
                              "id": "378049794",
                              "ratio": "1/1"
                          }
                      ]
                  },
                  {
                      "type": "videos",
                      "columns": 2,
                      "items": [
                          {
                              "id": "378049779",
                              "ratio": "1/1"
                          },
                          {
                              "id": "378049766",
                              "ratio": "1/1"
                          }
                      ]
                  }
              ]
          },
          {
              "label": "Lifestyle Press Images",
              "blocks": [
                  {
                      "type": "images",
                      "columns": 2,
                      "items": [
                          "images/taco-bell-organic-social/frame-11.webp",
                          "images/taco-bell-organic-social/frame-13.webp",
                          "images/taco-bell-organic-social/frame-14.webp",
                          "images/taco-bell-organic-social/frame-15.webp"
                      ]
                  }
              ]
          }
      ]
  },
  'beats-buddy': {
      "year": 2018,
      "tags": [
          "motion"
      ],
      "categoryLabel": "Motion",
      "title": "Beats by Dre\nSocial",
      "deliverable": "Instagram Story",
      "challenge": "Design a motion piece for Instagram Story format promoting Harlan & Alondra's album Buddy for the Beats by Dre social team.",
      "solution": "Created a vertical motion design at Laundry Service that matched the album's energy and the constraints of the Story format — looping, immediate, and built for sound-off viewing.",
      "logic": "Portrait format social video demands a different motion logic than broadcast. Every element had to read clearly in the first second.",
      "imageColumns": 3,
      "imageMaxHeight": 600,
      "images": [
          "images/beats-buddy/frame-1.webp",
          "images/beats-buddy/frame-2.webp",
          "images/beats-buddy/frame-3.webp",
          "images/beats-buddy/frame-4.webp",
          "images/beats-buddy/frame-5.webp",
          "images/beats-buddy/frame-6.webp"
      ],
      "videoMaxHeight": 960,
      "videos": [
          {
              "id": "432656095",
              "ratio": "9/16"
          }
      ]
  },
  'beats-by-dre-disney': {
      "year": 2018,
      "tags": [
          "motion",
          "3d"
      ],
      "categoryLabel": "Motion",
      "title": "Beats by Dre\nDisney",
      "deliverable": "Internal Proof of Concept",
      "challenge": "Build an internal sizzle reel merging Beats' signature design language with Disney's iconic brand — enough to sell the concept to stakeholders.",
      "solution": "Designed and animated a concept piece that found the intersection between the two brands: bold, premium, and unmistakably fun.",
      "logic": "Proof-of-concept work lives or dies on how clearly it communicates potential. The reel needed to make the partnership feel inevitable.",
      "videos": [
          {
              "id": "432654184",
              "ratio": "16/9"
          }
      ]
  },
  'skycoin': {
      "year": 2018,
      "tags": [
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "Skywire\nMesh Internet",
      "deliverable": "Art Direction & 3D Design",
      "challenge": "Visualize a decentralized mesh internet network in a way that feels credible, technical, and aspirational.",
      "solution": "Art direction by Michael Malowanczyk. 3D design and rendering by Eric Zunkley and Michael Malowanczyk — building abstract network visualizations that communicated scale and connectivity.",
      "logic": "Technology visualization has to balance accuracy with accessibility. The work needed to feel like infrastructure, not decoration.",
      "images": [
          "images/skycoin/frame-1.webp",
          "images/skycoin/frame-2.webp"
      ]
  },
  'black-ops-4-anthem': {
      "year": 2018,
      "tags": [
          "motion"
      ],
      "categoryLabel": "Motion",
      "title": "Black Ops 4\nAnthem",
      "deliverable": "Anthem Spot — Animation & Compositing",
      "challenge": "Design and animate sequences for the Call of Duty: Black Ops 4 anthem spot featuring music by Diplo and French Montana feat. Lil Pump.",
      "solution": "Handled animation, design, and compositing at Space 150 in collaboration with The Mill LA — working within a fast-moving production to deliver broadcast-ready motion.",
      "logic": "Anthem spots for major game releases demand precision under pressure. Every frame is scrutinized. The Mill's production standards set the bar; the job was to meet it.",
      "videos": [
          {
              "id": "1185026554",
              "ratio": "16/9"
          }
      ],
      "credits": [
          {
              "role": "Agency",
              "name": "Space 150"
          },
          {
              "role": "CD",
              "name": "Ned Lampert"
          },
          {
              "role": "AD/CW",
              "name": "Jacob Anderson, Eric Beard"
          },
          {
              "role": "Production",
              "name": "The Mill Los Angeles"
          },
          {
              "role": "Animation, Design & Compositing",
              "name": "Eric Zunkley"
          }
      ]
  },
  'spectrum-sportsnet': {
      "year": 2017,
      "tags": [
          "motion",
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "Spectrum Sportsnet",
      "deliverable": "Show Packages & Broadcast Design",
      "challenge": "Build a cohesive visual identity system across multiple LA sports teams — Lakers, Dodgers, Galaxy, and Sparks — that works live on air and adapts to every format.",
      "solution": "Designed show packages, broadcast elements, in-studio visuals, and promotional spots over two years. Key work includes the Inside Access opening sequence built in Cinema 4D.",
      "logic": "Consistent motion language and type system across teams let editors pull from a shared toolkit without losing team-specific identity.",
      "images": [
          "images/spectrum-sportsnet/frame-1.webp",
          "images/spectrum-sportsnet/frame-2.webp",
          "images/spectrum-sportsnet/frame-3.webp",
          "images/spectrum-sportsnet/frame-4.webp"
      ],
      "videos": [
          {
              "id": "114083982",
              "ratio": "16/9"
          },
          {
              "id": "215752741",
              "ratio": "16/9"
          },
          {
              "id": "122374693",
              "ratio": "16/9"
          }
      ]
  },
  'high-and-tight': {
      "year": 2017,
      "tags": [
          "design",
          "motion"
      ],
      "categoryLabel": "Design",
      "title": "High and Tight",
      "deliverable": "Segment Visual Identity",
      "challenge": "Create a visual identity for a Dodgers baseball analysis segment that captures the precision and energy of the sport.",
      "solution": "Designed a bold, kinetic look pulling from baseball's graphic tradition — clean lines, sharp cuts, and a color palette anchored in Dodger blue.",
      "logic": "The segment needed to feel distinct within the Spectrum Sportsnet system while clearly belonging to it. Strong typography and motion cues carry the brand.",
      "images": [
          "images/high-and-tight/frame-1.webp",
          "images/high-and-tight/frame-2.webp"
      ],
      "videos": [
          {
              "id": "212961179",
              "ratio": "16/9"
          }
      ]
  },
  'hometowncall': {
      "year": 2017,
      "tags": [
          "design",
          "motion"
      ],
      "categoryLabel": "Design",
      "title": "Hometown Call",
      "deliverable": "Segment Open",
      "challenge": "Design an opening sequence for a Dodgers coverage segment that feels local and personal — rooted in LA.",
      "solution": "Built a motion package with a warm, editorial feel using found photography and bold typography to ground the segment in the city.",
      "logic": "Spectrum Sportsnet needed segments that could stand on their own tonally. Hometown Call leans warmer and more nostalgic than the harder-edged game coverage.",
      "imageColumns": 1,
      "images": [
          "images/hometowncall/frame-1.webp"
      ],
      "videos": [
          {
              "id": "212959149",
              "ratio": "16/9"
          }
      ]
  },
  'beats-by-dre-pop': {
      "year": 2017,
      "tags": [
          "motion",
          "design",
          "3d"
      ],
      "categoryLabel": "Motion",
      "title": "Beats by Dre\nPop",
      "deliverable": "Global Campaign — Animation & Design",
      "challenge": "Create animation and design for a global Beats campaign celebrating colorful headphones. The brief: life's more fun in color.",
      "solution": "Developed a vibrant motion system using illustration, abstract animation, and color theory. Music by MNEK feat. Hailee Steinfeld drove the pacing and energy.",
      "logic": "The campaign needed to feel joyful and unapologetically bold — motion that matched the product's personality rather than just showcasing it.",
      "sections": [
          {
              "label": "Motion",
              "blocks": [
                  {
                      "type": "quote",
                      "text": "“Life’s more fun in color. Make it pop everywhere you go with your favorite color of Beats Solo3 Wireless and Powerbeats3 Wireless.”"
                  },
                  {
                      "type": "video",
                      "id": "273924404",
                      "ratio": "16/9"
                  },
                  {
                      "type": "credits",
                      "lines": [
                          "Beats by Dre — Global Marketing",
                          "Creative Direction — Casey Ryder",
                          "Animation and Design — Eric Zunkley and Carlo Flores",
                          "Producer — Tara Moncure",
                          "Illustration and Conceptual Elements — Okuda San Miguel",
                          "Music — MNEK “Colour” Feat. Hailee Steinfeld"
                      ]
                  },
                  {
                      "type": "images",
                      "items": [
                          "images/beats-by-dre-pop/frame-3.webp"
                      ],
                      "columns": 1
                  },
                  {
                      "type": "text",
                      "body": "This video was distributed globally and translated to languages around the world, and played in-device at Apple Stores as well as online."
                  }
              ]
          },
          {
              "label": "Design",
              "blocks": [
                  {
                      "type": "images",
                      "items": [
                          "images/beats-by-dre-pop/frame-1.webp",
                          "images/beats-by-dre-pop/frame-2.webp"
                      ],
                      "columns": 2
                  },
                  {
                      "type": "caption",
                      "body": "Social assets were produced by our vendor partner at Laundry."
                  }
              ]
          },
          {
              "label": "3D",
              "blocks": [
                  {
                      "type": "images",
                      "items": [
                          "images/beats-by-dre-pop/frame-4.webp",
                          "images/beats-by-dre-pop/frame-5.webp"
                      ],
                      "columns": 2
                  },
                  {
                      "type": "caption",
                      "body": "Concept for a display unit in Australia. Concept frames for an Optus retail store installation."
                  }
              ]
          }
      ]
  },
  'afterearth': {
      "year": 2014,
      "tags": [
          "motion",
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "After Earth",
      "deliverable": "End Title Sequence",
      "challenge": "Design an end title sequence for a major feature film that sustains visual engagement across the full credits roll while matching the film's dramatic, atmospheric tone.",
      "solution": "Created an organic motion system using particle simulations and environmental textures — echoing the film's themes of nature and survival without replicating the film's footage.",
      "logic": "End titles are often treated as an afterthought. The goal was to create something that felt like a natural extension of the film rather than a corporate card.",
      "images": [
          "images/afterearth/frame-1.webp",
          "images/afterearth/frame-2.webp",
          "images/afterearth/frame-3.webp",
          "images/afterearth/frame-4.webp"
      ],
      "videos": [
          {
              "id": "98816848",
              "ratio": "16/9"
          }
      ]
  },
  'anchorman-2': {
      "year": 2014,
      "tags": [
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "Anchorman 2",
      "deliverable": "Opening Sequence Pitch",
      "challenge": "Pitch an opening sequence concept for Anchorman 2 that blended retro aesthetics with the film's comedic sensibility and classic news broadcasting references.",
      "solution": "Developed 15 style frames using a posterized, graphic treatment in Photoshop, Illustrator, C4D, and After Effects — capturing the satirical tone through bold typography and period-appropriate design.",
      "logic": "The concept was never produced, but the process of translating a film's comedic voice into a visual system is the same whether it ships or not.",
      "images": [
          "images/anchorman-2/frame-1.webp",
          "images/anchorman-2/frame-2.webp",
          "images/anchorman-2/frame-3.webp",
          "images/anchorman-2/frame-4.webp",
          "images/anchorman-2/frame-5.webp",
          "images/anchorman-2/frame-6.webp",
          "images/anchorman-2/frame-7.webp",
          "images/anchorman-2/frame-8.webp",
          "images/anchorman-2/frame-9.webp",
          "images/anchorman-2/frame-10.webp",
          "images/anchorman-2/frame-11.webp",
          "images/anchorman-2/frame-12.webp",
          "images/anchorman-2/frame-13.webp",
          "images/anchorman-2/frame-14.webp"
      ]
  },
  'barbie': {
      "year": 2014,
      "tags": [
          "design",
          "motion",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "Barbie",
      "deliverable": "Online Lyric Video",
      "challenge": "Create an online lyric video for Barbie's \"Anything is Possible\" with a stop-motion photography aesthetic and photo-realistic look.",
      "solution": "At Picture Mill, built C4D animation, lighting, and rendering to achieve the tactile, hand-crafted feel. Compositing by Nelson Yu.",
      "logic": "The challenge with photo-realistic CG is making it feel intentionally handmade — the stop-motion reference gave the project a warmth that pure CG rarely achieves.",
      "images": [
          "images/barbie/frame-1.webp",
          "images/barbie/frame-2.webp"
      ],
      "videos": [
          {
              "id": "114088198",
              "ratio": "16/9"
          }
      ]
  },
  'blackbox': {
      "year": 2014,
      "tags": [
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "Black Box",
      "deliverable": "Main Title Sequence Pitch",
      "challenge": "Design a main title sequence for a TV show about a respected doctor treating patients with mental illness — capturing the complexity of a multifaceted personality.",
      "solution": "Used reflective faceted panels as the core design motif, creating a visual metaphor for fragmented identity. Pitch was not produced. Studio: Picture Mill.",
      "logic": "Rejected pitches are still full design problems. The reflective panel system solved the brief — the production decision had nothing to do with the concept.",
      "images": [
          "images/blackbox/frame-1.webp",
          "images/blackbox/frame-2.webp",
          "images/blackbox/frame-3.webp",
          "images/blackbox/frame-5.webp",
          "images/blackbox/frame-6.webp",
          "images/blackbox/frame-7.webp"
      ]
  },
  'san-francisco-49ers': {
      "year": 2014,
      "tags": [
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "San Francisco 49ers",
      "deliverable": "Proof of Concept",
      "challenge": "Create a visual starting point for client discussions — something concrete enough to spark a conversation about what a full design engagement could look like.",
      "solution": "Developed a proof of concept at Picture Mill that established tone, motion language, and visual direction without overcommitting to a finished system.",
      "logic": "Proof-of-concept work is about demonstrating possibility, not delivering a product. The goal is to make a client see something they didn't know they wanted.",
      "imageColumns": 1,
      "images": [
          "images/san-francisco-49ers/frame-1.webp"
      ]
  },
  'mom': {
      "year": 2014,
      "tags": [
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "Mom",
      "deliverable": "Main Title Sequence Pitch",
      "challenge": "Pitch a main title sequence for the TV show Mom — a comedy about addiction and family. Two distinct concept series: Wall and Fall.",
      "solution": "Wall explored found objects and domestic textures arranged as typographic elements. Fall used kinetic dropping motion to convey both comedy and consequence. Developed at Picture Mill.",
      "logic": "Comedy title sequences have to establish tone without undercutting the show's emotional honesty. Both concepts worked in opposite directions — one grounded, one kinetic.",
      "images": [
          "images/mom/frame-1.webp",
          "images/mom/frame-3.webp",
          "images/mom/frame-4.webp",
          "images/mom/frame-5.webp",
          "images/mom/frame-6.webp",
          "images/mom/frame-7.webp",
          "images/mom/frame-8.webp",
          "images/mom/frame-9.webp",
          "images/mom/frame-10.webp",
          "images/mom/frame-11.webp"
      ]
  },
  'teenage-mutant-ninja-turtles': {
      "year": 2014,
      "tags": [
          "design"
      ],
      "categoryLabel": "Design",
      "title": "Teenage Mutant\nNinja Turtles",
      "deliverable": "Opening Sequence Pitch",
      "challenge": "Pitch an opening sequence concept for the TMNT film that captured the franchise's iconic energy while feeling modern enough for a feature film audience.",
      "solution": "Developed 18 style frames building a graphic, high-contrast visual system. Designed and animated at Picture Mill.",
      "logic": "Franchise IP comes with deep audience expectations. The design had to honor the source material while pushing it somewhere new — familiar but not nostalgic.",
      "images": [
          "images/teenage-mutant-ninja-turtles/frame-1.webp",
          "images/teenage-mutant-ninja-turtles/frame-2.webp",
          "images/teenage-mutant-ninja-turtles/frame-3.webp",
          "images/teenage-mutant-ninja-turtles/frame-4.webp",
          "images/teenage-mutant-ninja-turtles/frame-5.webp",
          "images/teenage-mutant-ninja-turtles/frame-6.webp",
          "images/teenage-mutant-ninja-turtles/frame-7.webp",
          "images/teenage-mutant-ninja-turtles/frame-8.webp",
          "images/teenage-mutant-ninja-turtles/frame-9.webp",
          "images/teenage-mutant-ninja-turtles/frame-10.webp",
          "images/teenage-mutant-ninja-turtles/frame-11.webp",
          "images/teenage-mutant-ninja-turtles/frame-12.webp",
          "images/teenage-mutant-ninja-turtles/frame-13.webp",
          "images/teenage-mutant-ninja-turtles/frame-14.webp",
          "images/teenage-mutant-ninja-turtles/frame-15.webp",
          "images/teenage-mutant-ninja-turtles/frame-16.webp",
          "images/teenage-mutant-ninja-turtles/frame-17.webp",
          "images/teenage-mutant-ninja-turtles/frame-18.webp"
      ]
  },
  'ratpac': {
      "year": 2014,
      "tags": [
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "Ratpac\nEntertainment",
      "deliverable": "Logo Animation Concepts",
      "challenge": "Develop multiple logo animation concepts for Ratpac Entertainment — each with a distinct visual approach across three concept series: Chip, Dice, and Marquee.",
      "solution": "Created 16 style frames across the three series, each exploring different motion logic and visual texture to show range before committing to a direction.",
      "logic": "Logo animation pitches work best when they show a spread of directions rather than one polished answer. Three distinct concepts let the client find their instinct.",
      "sections": [
          {
              "label": "Concept 1",
              "blocks": [
                  {
                      "type": "images",
                      "items": [
                          "images/ratpac/frame-1.webp",
                          "images/ratpac/frame-3.webp",
                          "images/ratpac/frame-4.webp",
                          "images/ratpac/frame-5.webp"
                      ],
                      "columns": 2
                  }
              ]
          },
          {
              "label": "Concept 2",
              "blocks": [
                  {
                      "type": "images",
                      "items": [
                          "images/ratpac/frame-6.webp",
                          "images/ratpac/frame-7.webp",
                          "images/ratpac/frame-8.webp",
                          "images/ratpac/frame-9.webp",
                          "images/ratpac/frame-10.webp",
                          "images/ratpac/frame-11.webp"
                      ],
                      "columns": 2
                  }
              ]
          },
          {
              "label": "Concept 3",
              "blocks": [
                  {
                      "type": "images",
                      "items": [
                          "images/ratpac/frame-13.webp",
                          "images/ratpac/frame-14.webp",
                          "images/ratpac/frame-15.webp",
                          "images/ratpac/frame-16.webp"
                      ],
                      "columns": 2
                  }
              ]
          }
      ]
  },
  'audi-imagination': {
      "year": 2011,
      "tags": [
          "design",
          "3d"
      ],
      "categoryLabel": "Design",
      "title": "Audi\nImagination",
      "deliverable": "Broadcast Style Frames",
      "challenge": "Create style frames for an Audi A7 Sportback broadcast commercial for BBH London — a stylized journey through the mind of an automotive designer.",
      "solution": "Developed organic and mechanical imagery that blended the natural world with precision engineering. The designer's horse artwork was selected for the final version. Directed by Vanessa Marzaroli.",
      "logic": "Automotive design inspiration lives at the intersection of nature and engineering. The brief asked for that tension to be visualized — the horse became the answer.",
      "images": [
          "images/audi-imagination/frame-1.webp",
          "images/audi-imagination/frame-2.webp"
      ]
  },
  'parkway-drive-boneyards': {
      "year": 2008,
      "tags": [
          "design",
          "motion"
      ],
      "categoryLabel": "Motion",
      "title": "Parkway Drive\nBoneyards",
      "deliverable": "Music Video",
      "challenge": "Capture the raw intensity of Parkway Drive's live performance energy in a music video that matches the relentless pace of the song.",
      "solution": "Dynamic camera work and frenetic editing synced to the song's rhythm. Thematic references to the lyrics layered with stock footage for atmospheric depth.",
      "logic": "Metal music video direction is about energy management — building and releasing tension in sync with the music. The cut has to feel inevitable.",
      "credits": [
          {
              "role": "Client",
              "name": "Epitaph Records"
          },
          {
              "role": "Director",
              "name": "Eric Zunkley"
          },
          {
              "role": "Director of Photography",
              "name": "Alex Gvojic"
          },
          {
              "role": "Editor",
              "name": "Dan Dobi"
          }
      ],
      "videos": [
          {
              "id": "9212257",
              "ratio": "16/9"
          }
      ]
  },
};
