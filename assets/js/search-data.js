// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-diwan",
          title: "Diwan",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-archive",
          title: "Archive",
          description: "Here are some of the projects that we have been working on.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/archive/";
          },
        },{id: "nav-podcast",
          title: "Podcast",
          description: "Link to Critique of the Podcast Form",
          section: "Navigation",
          handler: () => {
            window.location.href = "/podcast/";
          },
        },{id: "nav-people",
          title: "People",
          description: "The current editorial board",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-about",
          title: "About",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/about/";
          },
        },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/index.html";
          },
        },{id: "post-mutiny-and-counter-revolution",
        
          title: "Mutiny and Counter-Revolution",
        
        description: "On Noam Scheiber’s Mutiny and the antagonism between the Professional-Managerial Class and Working Class",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Mutiny/";
          
        },
      },{id: "post-beneath-class-and-consciousness",
        
          title: "Beneath Class and Consciousness",
        
        description: "A Critique of Phil A. Neel’s Theory of the Party",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/PartyTheory_1/";
          
        },
      },{id: "post-fragments-of-a-dialectical-logic-1938-1949",
        
          title: "Fragments of a Dialectical Logic (1938-1949)",
        
        description: "Article from Margin Notes 2",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/MarginNotes_2_4/";
          
        },
      },{id: "post-the-biological-individual",
        
          title: "The Biological Individual",
        
        description: "Article from Margin Notes 2",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/MarginNotes_2_3/";
          
        },
      },{id: "post-shards-of-spirit",
        
          title: "Shards of Spirit",
        
        description: "Article from Margin Notes 2",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/MarginNotes_2_2/";
          
        },
      },{id: "post-lukács-in-context-organization-revolution-self-criticism",
        
          title: "Lukács in Context. Organization, Revolution, Self-Criticism",
        
        description: "Article from Margin Notes 2",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/MarginNotes_2_1/";
          
        },
      },{id: "post-horkheimer-and-korsch-collectivisation-during-the-spanish-civil-war-or-the-spirit-of-the-anti-racket",
        
          title: "Horkheimer and Korsch. Collectivisation during the Spanish (Civil) War or The Spirit of...",
        
        description: "On the Actuality of the &quot;Anti-racket Forms&quot;",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Spain_AntiRacket/";
          
        },
      },{id: "post-roots-amp-branches-boris-hessen-s-marxist-science-historiography",
        
          title: "Roots &amp; Branches. Boris Hessen’s Marxist Science Historiography",
        
        description: "An Introduction to a Marxist Science Historiography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/RootsandBranches_Hessen/";
          
        },
      },{id: "post-reflections-on-the-right-and-its-violence-part-ii",
        
          title: "Reflections on the Right and its Violence, Part II",
        
        description: "A Theoretical Investigation into Reactionary Violence",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/ReactionPt2/";
          
        },
      },{id: "post-reflections-on-the-right-and-its-violence-part-i",
        
          title: "Reflections on the Right and its Violence, Part I",
        
        description: "A Theoretical Investigation into Reactionary Violence",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/ReactionPt1/";
          
        },
      },{id: "post-racketology-and-the-development-of-competition",
        
          title: "Racketology and the Development of Competition",
        
        description: "A Reply to Mac Parker",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Competition/";
          
        },
      },{id: "post-two-unpublished-fragments-by-horkheimer-and-adorno",
        
          title: "Two Unpublished Fragments by Horkheimer and Adorno",
        
        description: "On the Tasks of Post-War Marxism | Translated and Edited by James Crane",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/HA_Fragments_1946/";
          
        },
      },{id: "post-variations",
        
          title: "Variations",
        
        description: "Fragmentary Theoretical Assays",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Variations/";
          
        },
      },{id: "post-natural-factors-in-economic-history-by-k-a-wittfogel",
        
          title: "Natural Factors in Economic History by K. A. Wittfogel",
        
        description: "An excerpt translation of K. A. Wittfogel&#39;s 1932 text &quot;Natural Factors in Economic History&quot;",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Wittfogel_translation/";
          
        },
      },{id: "post-the-economic-limits-of-racketology",
        
          title: "The Economic Limits of Racketology",
        
        description: "Putting the Racket-concept to the Test",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Limits_of_Rackets/";
          
        },
      },{id: "post-class-and-rackets-part-ii-domination",
        
          title: "Class and Rackets, Part II - Domination",
        
        description: "Part 2 on the Frankfurt School&#39;s racket concept",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Rackets_part2/";
          
        },
      },{id: "post-introducing-racket-theory",
        
          title: "Introducing Racket Theory",
        
        description: "On the History and Themes of the Frankfurt School’s Racket Theory",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/RacketIntro/";
          
        },
      },{id: "post-fragments-and-texts-on-racket-theory",
        
          title: "Fragments and Texts on Racket Theory",
        
        description: "Texts by Max Horkheimer | Translated and edited by James Crane",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/RacketTexts/";
          
        },
      },{id: "post-on-the-sociology-of-class-relations",
        
          title: "On the Sociology of Class Relations",
        
        description: "Essay by Max Horkheimer | Edited by James Crane",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/ClassRelations/";
          
        },
      },{id: "post-class-and-rackets-part-i-conditions",
        
          title: "Class and Rackets, Part I - Conditions",
        
        description: "Part 1 on the Frankfurt School&#39;s racket concept",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Rackets_part1/";
          
        },
      },{id: "post-from-racket-theory-to-real-domination",
        
          title: "From Racket Theory to Real Domination",
        
        description: "A Comparison of the Frankfurt School and Jacques Camatte",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Rackets_Camatte/";
          
        },
      },{id: "post-blog-submission-guidelines",
        
          title: "Blog Submission Guidelines",
        
        description: "Blog submissions are now open!",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Blog-Submissions/";
          
        },
      },{id: "post-on-the-social-situation-of-adorno-s-critical-music-theory",
        
          title: "On the Social Situation of Adorno’s Critical Music Theory",
        
        description: "Article from Margin Notes 1",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/MarginNotes_1_6/";
          
        },
      },{id: "post-horkheimer-s-materialism-vs-morals-and-metaphysics-its-limitations-and-possibilities",
        
          title: "Horkheimer’s Materialism vs Morals and Metaphysics. Its Limitations and Possibilities",
        
        description: "Article from Margin Notes 1",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/MarginNotes_1_5/";
          
        },
      },{id: "post-analytic-social-psychology-as-critical-social-theory-a-reconstruction-of-erich-fromm-s-early-work",
        
          title: "Analytic Social Psychology as Critical Social Theory. A Reconstruction of Erich Fromm’s Early...",
        
        description: "Article from Margin Notes 1",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/MarginNotes_1_4/";
          
        },
      },{id: "post-on-the-falsity-of-prevailing-ideas-the-concept-of-ideology-in-early-critical-theory",
        
          title: "On the Falsity of Prevailing Ideas. The Concept of Ideology in Early Critical...",
        
        description: "Article from Margin Notes 1",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/MarginNotes_1_3/";
          
        },
      },{id: "post-essence-in-the-archaic-notes-towards-a-historical-materialist-account-of-the-concept-of-essence",
        
          title: "Essence in the Archaic. Notes Towards a Historical Materialist Account of the Concept...",
        
        description: "Article from Margin Notes 1",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/MarginNotes_1_2/";
          
        },
      },{id: "post-recovering-the-kernels-of-early-critical-theory",
        
          title: "Recovering the Kernels of Early Critical Theory",
        
        description: "Article from Margin Notes 1",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/MarginNotes_1_1/";
          
        },
      },{id: "post-suffering-reified-on-adorno-s-thoughts-on-reification-and-suffering",
        
          title: "Suffering Reified. On Adorno’s Thoughts on Reification and Suffering",
        
        description: "Antisemitism and forgetting",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Antisemitism_and_forgetting/";
          
        },
      },{id: "post-précis-of-mannheim-s-ideology-and-utopia",
        
          title: "Précis of Mannheim’s Ideology and Utopia",
        
        description: "A brief reconstruction of Mannheim’s thought",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Mannheim/";
          
        },
      },{id: "post-hans-jürgen-krahl-39-s-authorities-and-revolution",
        
          title: "Hans-Jürgen Krahl&#39;s Authorities and Revolution",
        
        description: "A translation of Hans-Jürgen Krahl&#39;s 1968 text &quot;Authorities and Revolution&quot; | by J. E. Morain",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Krahl-translation/";
          
        },
      },{id: "post-the-origins-of-studien-über-autorität-und-familie",
        
          title: "The Origins of Studien über Autorität und Familie",
        
        description: "A report on the early history of the Institute for Social Research&#39;s Studien über Autorität und Familie project",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/origins_of_the_family/";
          
        },
      },{id: "post-the-concept-of-language-and-linguistic-presentation-in-horkheimer-and-adorno-by-hermann-schweppenhäuser-1986",
        
          title: "The concept of language and linguistic presentation in Horkheimer and Adorno, by Hermann...",
        
        description: "An essay by Hermann Schweppenhäuser on the concept of language and linguistic presentation in Horkheimer and Adorno.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/language/";
          
        },
      },{id: "post-help-for-the-helpless-teddie-s-music-theory-of-communism-a-prelude",
        
          title: "Help for the Helpless Teddie’s Music Theory of Communism, A Prelude",
        
        description: "A brief introduction to the music theory of communism",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/help_for_the_helpless/";
          
        },
      },{id: "post-zfs-in-english",
        
          title: "ZfS in English",
        
        description: "Collection of English translations of articles from the Zeitschrift für Sozialforschung (1932-1941), volumes 1-9.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/ZfS/";
          
        },
      },{id: "post-previous-sessions-and-work",
        
          title: "Previous Sessions and Work",
        
        description: "Write-up of past reading group sessions",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/previous_work/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-final-meeting-9-16-of-summer-fall-2023-session",
          title: 'Final Meeting (9/16) of Summer-Fall 2023 Session',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_1/";
            },},{id: "news-sign-up-sheet-for-ctwg-late-fall-early-winter-2023-the-zeitschrift-für-sozialforschung-organon-of-early-critical-theory",
          title: 'Sign-up Sheet for CTWG Late Fall / Early Winter 2023 – The Zeitschrift...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-summer-2024-reading-group-the-fight-for-the-dialectic-of-enlightenment",
          title: 'Summer 2024 Reading Group: The Fight for the Dialectic of Enlightenment',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_3/";
            },},{id: "news-report-on-working-group-activities-06-04-2024",
          title: 'Report on Working Group Activities (06/04/2024)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_4/";
            },},{id: "news-we-have-moved-our-blog-to-a-new-domain-welcome-to-the-new-home-of-the-critical-theory-working-group-blog",
          title: 'We have moved our blog to a new domain. Welcome to the new...',
          description: "",
          section: "News",},{id: "news-update-on-working-group-activities-and-plans-fall-2024",
          title: 'Update on Working Group Activities and Plans (Fall 2024)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_6/";
            },},{id: "news-spring-2025-reading-group-announcement",
          title: 'Spring 2025 Reading Group Announcement',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_7/";
            },},{id: "news-update-on-spring-2025-reading-group",
          title: 'Update on Spring 2025 Reading Group',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_8/";
            },},{id: "news-update-summer-fall-2025-reading-group-announcement",
          title: 'Update + Summer/Fall 2025 Reading Group Announcement',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_9/";
            },},{id: "news-2026-announcement",
          title: '2026 Announcement',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_10/";
            },},{id: "news-margin-notes-2-pdf-is-out",
          title: 'Margin Notes 2 (PDF) is out!!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_11/";
            },},{id: "news-we-have-updated-our-domain-name-now-we-live-in-ctwg-dot-net",
          title: 'We have updated our domain name. Now we live in ctwg (dot) net!...',
          description: "",
          section: "News",},{id: "news-update-winter-2026-2027-reading-group-announcement",
          title: 'Update + Winter 2026—2027 Reading Group Announcement',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_13/";
            },},{id: "news-call-for-papers-mini-symposium-on-new-horkheimer-adorno-translations",
          title: 'Call for Papers! Mini-Symposium on New Horkheimer/Adorno Translations',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_14/";
            },},{id: "projects-margin-notes-volume-1",
          title: 'Margin Notes Volume 1',
          description: "Volume 1 of Margin Notes. Kernels of early critical theory.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-racketology",
          title: 'Racketology',
          description: "Fragments of Critical Theory of Domination.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-margin-notes-volume-2",
          title: 'Margin Notes Volume 2',
          description: "Volume 2 of Margin Notes. Excavations",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("https://bsky.app/profile/crittheoryworkgrp.bsky.social", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%63%72%69%74%74%68%65%6F%72%79%77%6F%72%6B%67%72%6F%75%70@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-instagram',
        title: 'Instagram',
        section: 'Socials',
        handler: () => {
          window.open("https://instagram.com/criticaltheoryworkinggroup", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Socials',
        handler: () => {
          window.open("https://www.patreon.com/crittheoryworkgroup", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/crit_theory_grp", "_blank");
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
