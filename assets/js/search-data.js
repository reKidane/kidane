// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/kidane/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "Research program in crop stress physiology, plant metabolism, multi-omics integration, crop improvement, and predictive modeling.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/research/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Peer-reviewed articles, reviews, manuals, thesis outputs, and Google Scholar-indexed work.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Research projects spanning crop physiology, plant metabolomics, phenotyping, and climate-resilient crop improvement.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/projects/";
          },
        },{id: "dropdown-software",
              title: "Software",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/kidane/resources/software/";
              },
            },{id: "dropdown-scripts-amp-workflows",
              title: "Scripts &amp; workflows",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/kidane/repositories/";
              },
            },{id: "dropdown-protocols",
              title: "Protocols",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/kidane/resources/protocols/";
              },
            },{id: "nav-presentations",
          title: "Presentations",
          description: "Oral and poster presentations at international scientific conferences and research meetings.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/presentations/";
          },
        },{id: "dropdown-service",
              title: "Service",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/kidane/service/";
              },
            },{id: "dropdown-teaching-amp-mentoring",
              title: "Teaching &amp; Mentoring",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/kidane/teaching/";
              },
            },{id: "nav-cv",
          title: "CV",
          description: "Academic CV of Kidanemaryam Wagaw Reta.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/cv/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "Short-form research notes and placeholders for future updates from ongoing research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/blog/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "Figures from published papers, from leaf metabolism to vineyard climate and sorghum trials.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/gallery/";
          },
        },{id: "nav-collaboration",
          title: "Collaboration",
          description: "Research collaborators, institutes, funders, networks, and useful external links. ==&gt; Will be updated frequently",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/collaboration/";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/kidane/contact/";
          },
        },{id: "dropdown-news",
              title: "News",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/kidane/news/";
              },
            },{id: "dropdown-to-read",
              title: "To Read",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/kidane/books/";
              },
            },{id: "news-awarded-an-international-organisation-of-vine-and-wine-research-grant-for-integrative-metabolomics-physiology-uav-thermal-phenotyping-and-predictive-modeling-in-vitis-vinifera-under-elevated-temperature",
          title: 'Awarded an International Organisation of Vine and Wine research grant for integrative metabolomics,...',
          description: "",
          section: "News",},{id: "news-received-the-akis-publication-prize-at-ben-gurion-university-of-the-negev",
          title: 'Received the AKIS Publication Prize at Ben-Gurion University of the Negev.',
          description: "",
          section: "News",},{id: "news-started-a-postdoctoral-research-appointment-in-plant-metabolomics-and-physiology-at-ben-gurion-university-of-the-negev",
          title: 'Started a postdoctoral research appointment in plant metabolomics and physiology at Ben-Gurion University...',
          description: "",
          section: "News",},{id: "news-new-paper-published-in-plant-stress-metabolic-network-homeostasis-and-antagonistic-stress-response-drive-rootstock-mediated-tolerance-to-combined-salinity-and-water-deficit-in-grapevine-cv-syrah-doi-10-1016-j-stress-2026-101456",
          title: 'New paper published in Plant Stress; Metabolic network homeostasis and antagonistic stress response...',
          description: "",
          section: "News",},{id: "news-new-preprint-on-research-square-multiscale-phenomics-reveals-a-varietal-signature-of-grapevine-response-to-heatwaves-leaf-physiology-metabolomics-gene-expression-and-uav-thermal-imaging-across-six-vitis-vinifera-varieties-and-three-seasons-show-distinct-varietal-strategies-for-coping-with-heat-from-the-oiv-funded-heatwave-project-doi-10-21203-rs-3-rs-10256443-v1",
          title: 'New preprint on Research Square; Multiscale phenomics reveals a varietal signature of grapevine...',
          description: "",
          section: "News",},{id: "news-started-on-1-december-2026-as-a-postdoctoral-fellow-in-the-mpg-wis-joint-postdoctoral-program-of-the-max-planck-society-and-the-weizmann-institute-of-science-working-on-genetic-regulation-of-drought-recovery-and-growth-restoration-hosted-by-dr-natanella-illouz-eliaz-department-of-plant-and-environmental-sciences-weizmann-institute-of-science-and-prof-detlef-weigel-max-planck-institute-for-biology-tübingen",
          title: 'Started on 1 December 2026 as a postdoctoral fellow in the MPG-WIS joint...',
          description: "",
          section: "News",},{id: "projects-integrative-grapevine-phenotyping-and-predictive-modeling",
          title: 'Integrative Grapevine Phenotyping And Predictive Modeling',
          description: "OIV-funded project linking plant physiology, metabolomics, UAV thermal sensing, gene expression, and AI-assisted forecasting under elevated temperature.",
          section: "Projects",handler: () => {
              window.location.href = "/kidane/projects/1_project/";
            },},{id: "projects-rootstock-mediated-responses-to-combined-salinity-and-water-deficit",
          title: 'Rootstock-Mediated Responses To Combined Salinity And Water Deficit',
          description: "PhD research on physiology, metabolism, ion regulation, root-shoot traits, and agronomic performance in grafted Syrah.",
          section: "Projects",handler: () => {
              window.location.href = "/kidane/projects/2_project/";
            },},{id: "projects-sorghum-crop-improvement-for-dryland-systems",
          title: 'Sorghum Crop Improvement For Dryland Systems',
          description: "Breeding, physiological phenotyping, genotype-by-environment analysis, and variety development for stress-prone production environments.",
          section: "Projects",handler: () => {
              window.location.href = "/kidane/projects/3_project/";
            },},{id: "projects-climate-smart-and-community-biorefining-initiatives",
          title: 'Climate-Smart And Community Biorefining Initiatives',
          description: "Internationally funded collaborative projects for sorghum value chains, smallholder resilience, and crop improvement modernization.",
          section: "Projects",handler: () => {
              window.location.href = "/kidane/projects/4_project/";
            },},{id: "projects-breeding-panel-analysis",
          title: 'Breeding Panel Analysis',
          description: "An open Shiny tool that takes a germplasm or breeding panel from VCF and passport files to population structure, multi-environment trials, AMMI and GGE biplots, genome scans and genomic prediction.",
          section: "Projects",handler: () => {
              window.location.href = "/kidane/resources/software/breeding-panel-analysis/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/kidane/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/kidane/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%69%64%61%6E%65.%65%74@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=sL1mbYoAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-2823-5376", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Kidanemaryam-Wagaw/", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/kidanemaryam", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/reKidane", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/reKidane", "_blank");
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
