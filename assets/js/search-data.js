// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Full list in `google scholar` and `ORCID`",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching-amp-service",
          title: "Teaching &amp; Service",
          description: "计算机学院，软件工程系",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "A photograph is the pause button of life, capturing moments where teamwork becomes friendship.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "dropdown-masters",
              title: "Masters",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/people_master_present/";
              },
            },{id: "dropdown-undergraduates",
              title: "Undergraduates",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/people_ug_present/";
              },
            },{id: "dropdown-masters",
              title: "Masters",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/people_master_alumni/";
              },
            },{id: "dropdown-bachelors",
              title: "Bachelors",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/people_bachelor_alumni/";
              },
            },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather.html";
            },},{id: "news-a-report-from-bistu-news",
          title: 'A report from BISTU news.',
          description: "",
          section: "News",},{id: "news-a-report-from-prof-siqi-shi",
          title: 'A report from Prof. Siqi Shi',
          description: "",
          section: "News",},{id: "news-a-report-from-ijmmm",
          title: 'A report from IJMMM.',
          description: "",
          section: "News",},{id: "news-follow-up-feature-highlighting-our-group",
          title: 'Follow-up feature highlighting our group',
          description: "",
          section: "News",},{id: "news-recent-media-coverage-of-our-group",
          title: 'Recent media coverage of our group',
          description: "",
          section: "News",},{id: "news-bistu-news-coverage-featuring-xiaotong-liu",
          title: 'BISTU News coverage featuring Xiaotong Liu',
          description: "",
          section: "News",},{id: "news-recent-media-coverage-featuring-xiaotong-liu",
          title: 'Recent media coverage featuring Xiaotong Liu',
          description: "",
          section: "News",},{id: "news-latest-media-coverage-featuring-xiaotong-liu",
          title: 'Latest media coverage featuring Xiaotong Liu',
          description: "",
          section: "News",},{id: "projects-the-innovation杂志-创新材料论坛-2025-邀请报告",
          title: '《The Innovation杂志 创新材料论坛 2025》邀请报告',
          description: "2025年5月23-25日 浙江 杭州",
          section: "Projects",handler: () => {
              window.location.href = "/projects/0_project/";
            },},{id: "projects-首届中国-ai-新材料-大会",
          title: '首届中国“AI+新材料”大会',
          description: "2026年4月9-12日 广东 广州",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_project/";
            },},{id: "projects-uclouvain-博士毕业答辩委员会-yuqing-he",
          title: 'UCLouvain 博士毕业答辩委员会（Yuqing He）',
          description: "2023年12月7日 比利时 Louvain-la-Neuve",
          section: "Projects",handler: () => {
              window.location.href = "/projects/11_project/";
            },},{id: "projects-团建-海淀区西郊宾馆保龄球",
          title: '团建 海淀区西郊宾馆保龄球',
          description: "2026年4月28日 北京 海淀区西郊宾馆",
          section: "Projects",handler: () => {
              window.location.href = "/projects/12_project/";
            },},{id: "projects-2026",
          title: '2026',
          description: "2026年6月24日 北信科小营校区",
          section: "Projects",handler: () => {
              window.location.href = "/projects/13_project/";
            },},{id: "projects-团建-铭澜-北京-路亚休闲垂钓俱乐部-钓鱼",
          title: '团建 铭澜（北京）路亚休闲垂钓俱乐部 钓鱼',
          description: "2026年9月20日 北京 铭澜（北京）路亚休闲垂钓俱乐部",
          section: "Projects",handler: () => {
              window.location.href = "/projects/14_project/";
            },},{id: "projects-2026年先进功能材料与技术国际会议",
          title: '2026年先进功能材料与技术国际会议',
          description: "2026年10月23-25日 广东 东莞",
          section: "Projects",handler: () => {
              window.location.href = "/projects/15_project/";
            },},{id: "projects-gian-marco-rignanese-教授受邀来访学术交流",
          title: 'Gian-Marco Rignanese 教授受邀来访学术交流',
          description: "2026年10月26日 北京",
          section: "Projects",handler: () => {
              window.location.href = "/projects/16_project/";
            },},{id: "projects-gian-marco-rignanese-教授来访期间的校园活动与聚餐",
          title: 'Gian-Marco Rignanese 教授来访期间的校园活动与聚餐',
          description: "2026年10月26日 北京",
          section: "Projects",handler: () => {
              window.location.href = "/projects/17_project/";
            },},{id: "projects-新型储能电池多技术路线前沿交叉-青年科技沙龙报告",
          title: '“新型储能电池多技术路线前沿交叉”青年科技沙龙报告',
          description: "2026年11月14日 北京·海淀",
          section: "Projects",handler: () => {
              window.location.href = "/projects/18_project/";
            },},{id: "projects-课题组圣诞节滑雪活动",
          title: '课题组圣诞节滑雪活动',
          description: "2026年12月25日 北京·怀北滑雪场",
          section: "Projects",handler: () => {
              window.location.href = "/projects/19_project/";
            },},{id: "projects-国家科学评论-邀请报告",
          title: '《国家科学评论》邀请报告',
          description: "2025年4月19-20日 湖北 武汉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-课题组跨年聚餐",
          title: '课题组跨年聚餐',
          description: "2026年12月31日 北京·大鸭梨中关村店",
          section: "Projects",handler: () => {
              window.location.href = "/projects/20_project/";
            },},{id: "projects-团建-马潮渔场-垂钓",
          title: '团建 马潮渔场 垂钓',
          description: "2025年4月22日 昌平",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-2024聚餐合集",
          title: '2024聚餐合集',
          description: "学院路 伊喜饺子",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-journal-of-materials-informatics-编委会",
          title: 'Journal of Materials Informatics 编委会',
          description: "2025年4月26-27日 山西 太原",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-体育竞技-篮球赛-冠军",
          title: '体育竞技 篮球赛 冠军',
          description: "2025年5月6日 北信科沙河",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-2024",
          title: '2024',
          description: "2024年6月18日 北信科沙河",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-2025",
          title: '2025',
          description: "2025年6月12日 北信科沙河",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-团建-西三旗-万象汇-观影-浪浪人生-南京大排档",
          title: '团建 西三旗 万象汇 观影 浪浪人生+南京大排档',
          description: "2025年11月7日 昌平",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-年终聚餐-伊喜饺子",
          title: '年终聚餐 伊喜饺子',
          description: "2025年12月28日 学院路 伊喜饺子",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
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
