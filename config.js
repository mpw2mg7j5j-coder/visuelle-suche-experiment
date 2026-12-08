window.config = {
  fullscreen: true,
  
  // These are some general settings of the patch display.
  patch: {
    size: [1920, 1080],
    indicate_points: "both",
    point_indicator_html: "<span style='color:black;'>%%</span>",
    points_display_html: "<span style='color:black;'>Points: %%</span>",
    next_patch_click_html: "Next",
  },
  
  // After reaching max_points, the experiment terminates.
  max_points: null,
  
  // Positions of the elements on the screen
  grid: {
    columns: 14,
    rows: 10,
    hspacing: 130,
    vspacing: 95,
    hjitter: 120,
    vjitter: 90,
    hoffset: 45,
    voffset: 45,
  },
  
  // How quick the stimuli move. Set to 0 for static
  movement_speed: 30,
  
  patch_types: [
    {
      id: "A",
      name: "ConditionA",
      movement_speed: 0,
      background_color: "#EAF6FF",
      travel_time: 1000,
      intro: "<h2>Aufgabeninstruktion</h2><ul><li><b>Rote Haie:</b>möglichst schnell und präszise anklicken(+1 Punkt).</li><li><b>Andersfarbige Haie:</b> nicht anklicken(-5 Punkte).</li><li><b> möglcihst viele Punkte sammeln.</li></ul>",
      elements: [
        {
          role: "target",
          amount: 50,
          points: 1,
          images: ["shark_b_red_50px.gif"],
          speed: 0,
          trial_ends_when_all_collected: true
        },
        {
          role: "distractor",
          amount: 30,
          points: -5,
          images: ["shark_b_pink_50px.gif.gif"],
          speed: 0,
          collectible: true
        },
         {
          role: "distractor",
          amount: 30,
          points: -5,
          images: ["shark_a_green_50px.gif"],
          speed: 0,
          collectible: true
        },
         {
          role: "distractor",
          amount: 30,
          points: -5,
          images: ["shark_a_blue_50px.gif"],
          speed: 0,
          collectible: true
        }
      ]
    },
    {
      id: "B",
      name: "ConditionB",
      movement_speed: 40,
      intro: "<h2>Aufgabeninstruktion</h2><ul><li><b>Rote Haie:</b>möglichst schnell und präszise anklicken(+1 Punkt).</li><li><b>Andersfarbige Haie:</b> nicht anklicken(-5 Punkte).</li><li><b> möglcihst viele Punkte sammeln.</li></ul>",
      background_color: "#EAF6FF",
      travel_time: 1000,
      elements: [
        {
          role: "target",
          amount: 50,
          points: 1,
          images: ["shark_b_red_50px.gif"],
          speed: 40,
          rotate_with_movement: true, 
          trial_ends_when_all_collected: true
        },
        {
          role: "distractor",
          amount: 30,
          points: -5,
          images: ["shark_b_pink_50px.gif.gif"], 
          speed: 40, 
          rotate_with_movement: true, 
          collectible: true
        },
        {
          role: "distractor",
          amount: 30,
          points: -5,
          images: ["shark_a_green_50px.gif"],
          speed: 40,
          rotate_with_movement: true,
          collectible: true
        },
        {
          role: "distractor",
          amount: 30,
          points: -5,
          images: ["shark_a_blue_50px.gif"],
          speed: 40,
          rotate_with_movement: true, 
          collectible: true
        }
      ]
  },
  ],
  design: {
    sequences: [
      "(ABABABABABABAB)~1",
    ],
    selection_method: "participant",

    // Show a feedback screen every 2 patches
    inter_trial_screen: {
      every_n_patches: 2,
      html: "Zwischenstand<br>Gesammelte Punkte: {{points}}<br>Benötigte Zeit: {{seconds}} Sekunden",
      button_text: "Continue"
    }
  },

  data: {
    mode: "offline"
  },

  pre_experiment: {
    skip_all: false,
    consent: true,
    instructions: true,
  },

before_main_task: [
  {
    type: "survey-multi-choice",
    preamble: "<h2>Fragebogen zur visuellen Suche</h2>",
    questions: [
      {
        prompt: "Wie alt sind Sie?",
        options: ["18–20", "21–25", "26–30", "Über 30"],
        required: true
      },
      {
        prompt: "Welches Geschlecht haben Sie?",
        options: ["Weiblich", "Männlich", "Divers"],
        required: true
      },
      {
        prompt: "Spielen Sie aktuell Videospiele?",
        options: ["Ja", "Nein"],
        required: true
      },
      {
        prompt: "Wie viele Stunden pro Woche spielen Sie ungefähr Videospiele?",
        options: ["0", "1–5", "6–10", "11–15", "16–20", "Mehr als 20"],
        required: true
      }
    
    ]
  }
],
};
