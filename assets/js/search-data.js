// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-violin",
          title: "violin",
          description: "Interactive violin practice, scale theory, and ear training",
          section: "Navigation",
          handler: () => {
            window.location.href = "/violin/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "A quick overview of my CV. The full version is available as a PDF from the button on the right.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Soon will be hosted here academic papers and course study",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "projects-a3-shelf",
          title: 'A3 Shelf',
          description: "Custom shelf with load-bearing beams to free A3 paper stack",
          section: "Projects",handler: () => {
              window.location.href = "/projects/A3%20shelf/";
            },},{id: "projects-adding-pid-amp-pressure-control-to-espresso-machine",
          title: 'Adding PID &amp;amp; Pressure Control to Espresso Machine',
          description: "Upgrade a DeLonghi ECP 35.31 with PID temperature and pressure control for repeatable extractions.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/adding_pid_and_pressure_control_to_espresso_machine/";
            },},{id: "projects-bambu-mouse-print",
          title: 'Bambu Mouse Print',
          description: "Step-by-step build of a 3D printed mouse using the Bambu printer, including shell, electronics, and assembly.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/bambu_mouse_print/";
            },},{id: "projects-cat-solar-fan",
          title: 'Cat Solar Fan',
          description: "Building and revising a solar-powered fan for a cat, from first prototype to improved version with a more powerful panel and better placement.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cat_solar_fan/";
            },},{id: "projects-desktop-cnc-mill-beginnings",
          title: 'Desktop CNC Mill Beginnings',
          description: "The start of the desktop CNC mill project, adding wheels to the electrical cabinet, and a final inspection by the cat.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/desktop_cnc_mill_beginnings/";
            },},{id: "projects-drawers-assembly-solidworks-to-finished-build",
          title: 'Drawers Assembly — SolidWorks to Finished Build',
          description: "Modeled and built a custom drawers assembly using SolidWorks and commonly available industrial parts; sourced components, accounted for tolerances, and assembled the final unit.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/drawers/";
            },},{id: "projects-ender3-v2-bltouch-amp-direct-drive",
          title: 'Ender3 v2 (BLTouch &amp;amp; Direct Drive)',
          description: "Upgraded a stock Ender 3 v2 with a BLTouch auto-level sensor, custom firmware via PlatformIO (Merlin-derived), and a direct-drive hotend assembly. Documenting firmware edits, wiring changes, calibration and print results.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ender3_v2/";
            },},{id: "projects-knife-head-printed-replacement-body",
          title: 'Knife Head — Printed Replacement Body',
          description: "Repaired a broken knife by printing a new handle/body and sharpening the separated blade to create a useful tool again.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/knife_head/";
            },},{id: "projects-light-pulse",
          title: 'Light Pulse',
          description: "Learning basic electronics by building a 555 timer light blinker in astable mode, with demo videos.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/light_pulse/";
            },},{id: "projects-manual-automatic-coffee-grinder",
          title: 'Manual → Automatic Coffee Grinder',
          description: "Converted a manual coffee grinder to an electric grinder using a stepper motor, custom gears, an HTD3 belt, Arduino Uno, a switch, and a dedicated power supply with a step-down board for the Arduino.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/manual_to_automatic_coffee_grinder/";
            },},{id: "projects-personal-portfolio-website",
          title: 'Personal Portfolio Website',
          description: "Building my personal academic portfolio using Jekyll and al-folio theme",
          section: "Projects",handler: () => {
              window.location.href = "/projects/portfolio_site/";
            },},{id: "projects-unikot58-mokaexpress-3-cup",
          title: 'Unikot58 → MokaExpress (3‑cup)',
          description: "Adapted the Unikot 58mm planetary gear wdt tool (original by Brian Quan) to work as a distribution/mixing tool for a 3‑cup MokaExpress moka pot. Show CAD challenges and the final adaptation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/unikot58_to_mokaexpress/";
            },},{id: "projects-work-table-from-wood-frame-to-folding-30x30-metal",
          title: 'Work Table — From Wood Frame to Folding 30x30 Metal',
          description: "Built a sturdy work table from scratch using wood beams, dowels, and hardware; later redesigned using 30x30 square metal tube with cut channels and hinges for fold-flat storage.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/work_table/";
            },},{id: "projects-using-an-xbox-controller-to-control-stepper-motors",
          title: 'Using an Xbox Controller to Control Stepper Motors',
          description: "Integrating a wireless Xbox controller, Arduino Uno, USB Host Shield, and CNC motor controller to drive stepper motors with real-time motion commands.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/xbox_remote_to_stepper/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%69%74%61%79%6D%61%74%79%61@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/itay-matya-996149218/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
