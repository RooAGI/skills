# Community skill projects

247 projects on GitHub with skills for AI agents, by other people. Each is a Git
submodule: a link to one exact version, not a copy.

**Nobody at RooAGI has reviewed these yet.** The [skills site](https://rooagi.github.io/skills/)
lists their skills by name, marked "Not reviewed", with a link to GitHub. They are not
shipped with RooAGI Desktop, and not downloaded with this repository. Some
include programs. The licenses are what each project stated on 2026-12-30.

A weekly job moves the links to each project's newest version and opens a pull
request. It also updates `skills.json`, the list of skills in each project, and
reports projects that have disappeared.

To add or remove a project, change its submodule and its row below, then run
`node scripts/index-community.mjs`. The site takes the license from the row.

To look at one:

```sh
git submodule update --init --checkout community/<owner>/<project>
```

To use its skills, review them and check the license, then move the project to
`upstream/` and add it to `sources.json`. Where no license is stated, or it rules
out our use, ask the author first.

## Meetings and planning

| Project | About | License |
| --- | --- | --- |
| [Product manager skills](https://github.com/phuryn/pm-skills) | From finding an idea to launching and growing it | MIT |
| [Product management skills](https://github.com/deanpeters/Product-Manager-Skills) | Frameworks and templates for product managers | CC BY-NC-SA 4.0 |
| [Planning with files](https://github.com/OthmanAdi/planning-with-files) | Keeps long jobs on track with a written plan | MIT |
| [Obsidian second brain](https://github.com/eugeniughelbur/obsidian-second-brain) | Keeps your assistant’s memory as notes you can read | MIT |
| [Claude and Obsidian](https://github.com/AgriciDaniel/claude-obsidian) | Files what you give it into one linked notebook | MIT |
| [Obsidian wiki](https://github.com/Ar9av/obsidian-wiki) | Builds and tidies a personal wiki in Obsidian | MIT |
| [Obsidian skills](https://github.com/obsidianmd/obsidian-skills) | Official skills for working with Obsidian notes | MIT |
| [My Brain Is Full Crew](https://github.com/gnekt/My-Brain-Is-Full-Crew) | Sorts the thoughts you type into organized notes | MIT |
| [Google Workspace](https://github.com/googleworkspace/cli) | Works with Gmail, Drive, Calendar and other Google apps | Apache 2.0 |
| [Lark and Feishu](https://github.com/larksuite/cli) | Works with Lark messages, documents and calendars | MIT |
| [Open Steps](https://github.com/kharmanskyi/open-steps) | Clear, honest progress reports in plain language | MIT |
| [Intercom’s team skills](https://github.com/intercom/2x-skills) | General skills Intercom’s team found useful | MIT |
| [I have ADHD](https://github.com/ayghri/i-have-adhd) | Puts the answer first, in a form that’s easy to follow | MIT |

## Decisions

| Project | About | License |
| --- | --- | --- |
| [LLM Council](https://github.com/aiwithremy/claude-skills-llm-council) | Five AI advisers debate your decision | No license stated |
| [Thinking skills](https://github.com/tjboudreaux/cc-thinking-skills) | 28 mental models for clearer thinking | MIT |
| [Skills from well-known books](https://github.com/wondelai/skills) | Uses methods from business, design and coding books | MIT |
| [Maker skills](https://github.com/coreyhaines31/makerskills) | Decisions, research and planning for people who work alone | MIT |
| [Founder skills](https://github.com/Jakeschincariol/founder-skill) | Tests a business idea before you launch it | MIT |
| [Startup skills](https://github.com/ferdinandobons/startup-skill) | Checks a startup idea and its competitors | MIT |
| [Skills for founders](https://github.com/ognjengt/founder-skills) | Everyday jobs for people starting a company | MIT |
| [Startup founder skills](https://github.com/emotixco/claude-skills-founder) | Product briefs, pricing, pitch decks and launch plans | MIT |
| [Nuwa](https://github.com/alchaincyf/nuwa-skill) | Turns how someone thinks into a skill (in Chinese) | MIT |
| [Think like Steve Jobs](https://github.com/alchaincyf/steve-jobs-skill) | Mental models based on Jobs, not made by him (in Chinese) | MIT |
| [Creative director](https://github.com/smixs/creative-director-skill) | Finds and judges ideas with proven creative methods | CC BY 4.0 |
| [Antialgorithm](https://github.com/mankidev/antialgorithm) | Pushes your assistant past its first, most ordinary idea | MIT |
| [Paywall expert](https://github.com/adaptyteam/paywall-expert) | Helps app makers decide on prices and paywalls | MIT |
| [Knowledge work skills](https://github.com/tronghieu/agent-skills) | Strategy, research and critical thinking, step by step | MIT |

## Running a company

| Project | About | License |
| --- | --- | --- |
| [Headcount](https://github.com/cbrock84/headcount) | Skills set up like the departments of a company | MIT |
| [Claude skills by borghei](https://github.com/borghei/Claude-Skills) | Skills for engineering, product, marketing and management | MIT with limits on selling |
| [OneWave skills](https://github.com/OneWave-AI/claude-skills) | Skills for sales, marketing, design and engineering | MIT |
| [Professional skills library](https://github.com/mohitagw15856/pm-claude-skills) | A very large set, from product plans to leases | MIT |
| [Compliance skills](https://github.com/Sushegaad/Claude-Skills-Governance-Risk-and-Compliance) | Guidance on ISO 27001, SOC 2 and other standards | MIT |
| [Finance skills](https://github.com/himself65/finance-skills) | Financial analysis with your assistant | MIT |
| [Financial services in China](https://github.com/jwangkun/claude-for-financial-services-cn) | Skills for finance professionals (in Chinese) | Apache 2.0 |
| [Paperasse](https://github.com/romainsimon/paperasse) | French paperwork, accounting and notary questions (in French) | MIT |
| [Polish commercial law](https://github.com/apiotrowski-afk/commercial-legal-pl) | Drafts and reviews contracts under Polish law | Apache 2.0 |
| [Chinese law hub](https://github.com/ZongziForu/cn-law-hub) | Finds and checks Chinese laws from official sources | Apache 2.0 |
| [Commercial real estate](https://github.com/ahacker-1/cre-agent-skills) | Buying, financing and leasing commercial property | Apache 2.0 |
| [Cloud costs](https://github.com/OptimNow/cloud-finops-skills) | Helps companies understand and lower cloud bills | CC BY-SA 4.0 |
| [Amazon seller skills](https://github.com/nexscope-ai/Amazon-Skills) | Keyword research and listing checks for Amazon sellers | MIT |
| [Online shop skills](https://github.com/nexscope-ai/nexscope-ecommerce-skills) | Product ideas, keywords and trends for online shops | Proprietary |
| [Shopify skills](https://github.com/Ryze-AI-Adgent/shopify-mcp) | Looks at orders, refunds and products in Shopify | MIT |
| [Sales team skills](https://github.com/Jakeschincariol/closer-skill) | Leads, follow-ups, call coaching and contracts | MIT |
| [Sales research skills](https://github.com/getaero-io/gtm-eng-skills) | Finds and researches possible business customers | MIT |
| [Management consultant](https://github.com/DogInfantry/claude-skill-management-consultant-B1) | Works through business problems and practice cases | Apache 2.0 |
| [Affiliate marketing skills](https://github.com/Affitor/affiliate-skills) | Finds offers and writes content for affiliate sites | MIT |
| [App store skills](https://github.com/appeeky/aso-skills) | Helps people find your app in the app stores | MIT |

## Marketing

| Project | About | License |
| --- | --- | --- |
| [Marketing skills by Corey Haines](https://github.com/coreyhaines31/marketingskills) | Copywriting, search, analytics and growth | MIT |
| [Marketing engineering skills](https://github.com/Ryze-AI-Adgent/marketing-engineering-skills) | Google and Meta ads, search and AI visibility | MIT |
| [Claude Ads](https://github.com/AgriciDaniel/claude-ads) | Manages ads on Google, Meta, TikTok and more | MIT |
| [Aaron’s marketing skills](https://github.com/aaron-he-zhu/aaron-marketing-skills) | 120 skills for stories, search and social media | Apache 2.0 |
| [NotFair marketing](https://github.com/nowork-studio/notfair-plugin) | Manages Google, Microsoft and Meta ads | MIT |
| [Goose skills](https://github.com/gooseworks-ai/goose-skills) | Ads, social media, search and customer research | MIT |
| [Claude Blog](https://github.com/AgriciDaniel/claude-blog) | Researches and writes blog posts | MIT |
| [SEO skills by Illyism](https://github.com/Illyism/seo-skills) | 32 skills for getting found in search | MIT |
| [SuperSEO](https://github.com/inhouseseo/superseo-skills) | Page checks, links and article writing for search | Apache 2.0 |
| [SEO audit](https://github.com/seo-skills/seo-audit-skill) | Checks a website against search best practice | MIT |
| [Open SEO](https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills) | Search audits, keywords and rankings | MIT |
| [Global SEO](https://github.com/everyinfra/seo-skills) | Search advice for many countries | Apache 2.0 |
| [Google Ads skills](https://github.com/Ryze-AI-Adgent/google-ads-skills) | Checks accounts, search terms and bidding | MIT |
| [Meta Ads skills](https://github.com/Ryze-AI-Adgent/meta-ads-skills) | Checks Facebook and Instagram ads | MIT |
| [Search Console skills](https://github.com/Ryze-AI-Adgent/seo-skills) | Finds out why search traffic dropped | MIT |
| [LinkedIn skills](https://github.com/sergebulaev/linkedin-skills) | Writes posts and comments that sound human | MIT |
| [Instagram skills](https://github.com/sergebulaev/instagram-skills) | Captions, carousels, hashtags and a weekly plan | MIT |
| [LinkedIn account skills](https://github.com/Jakeschincariol/linkedin-agent-skill) | Posts, comments, replies and a weekly plan | MIT |
| [Instagram account skills](https://github.com/Jakeschincariol/instagram-agent-skill) | Reels, captions and research | MIT |
| [YouTube channel skills](https://github.com/Jakeschincariol/youtube-agent-skill) | Scripts, titles and thumbnails | MIT |
| [YouTube research](https://github.com/TubeLabHQ/youtube-research-skills) | Finds topics, channels and comments worth studying | MIT |
| [Social media research](https://github.com/ScrapeCreators/social-media-research-skills) | Studies posts, comments and ads across networks | MIT |
| [Content ideas](https://github.com/bradautomates/content-ideas) | Shows what competitors post and what does well | MIT |
| [Content skills](https://github.com/Ootto-AI/claude-content-skills) | Turns your ideas and notes into posts | MIT |
| [Blotato content skills](https://github.com/blotato/contentskills) | Makes videos and scripts and posts them | MIT |
| [Content principles](https://github.com/aiwithremy/content-principles) | How to think about short posts and videos | No license stated |
| [Caption generator](https://github.com/rediumvex/social-media-caption-generator-claude) | Turns a text or screenshot into captions | MIT |
| [Publora](https://github.com/publora/skills) | Plans and posts to several social networks | MIT |
| [Marketing fundamentals](https://github.com/jaredrhod/ai-marketing-skills) | The basics of marketing in one skill | CC BY-SA 4.0 |
| [Website skills](https://github.com/rampstackco/claude-skills) | Brand, content and care for a whole website | MIT |
| [First customer finder](https://github.com/carolinacherry/claude-first-customer-finder-skill) | Looks for people who might buy from a new startup | MIT |
| [Digital marketing pro](https://github.com/indranilbanerjee/digital-marketing-pro) | Strategy, search, ads and reports | AGPL 3.0 |

## Writing and design

| Project | About | License |
| --- | --- | --- |
| [Humanizer](https://github.com/blader/humanizer) | Removes signs of AI writing from a text | MIT |
| [Avoid AI writing](https://github.com/conorbronsdon/avoid-ai-writing) | Finds and rewrites phrases that sound like AI | MIT |
| [Humanizer with voices](https://github.com/Aboudjem/humanizer-skill) | Shows why a draft sounds like AI and rewrites it | MIT |
| [Human writing in Chinese](https://github.com/KKKKhazix/human-writing) | Makes Chinese text sound like a person wrote it | MIT |
| [Humanizer for Korean](https://github.com/epoko77-ai/im-not-ai) | Makes Korean AI text sound natural | MIT |
| [Yomiyasu](https://github.com/nanaism/yomiyasu) | Turns AI Japanese into natural Japanese | MIT |
| [Humanizer for Russian](https://github.com/ilyautov/humanizer-ru) | Makes Russian AI text sound natural | MIT |
| [Humanizer for German](https://github.com/marmbiz/humanizer-de) | Edits stock AI phrases out of German text | MIT and CC BY-SA 4.0 |
| [Humanizer for Indonesian](https://github.com/apissaj/humanizer-id) | Clearer academic writing in Indonesian | MIT |
| [Persian writing](https://github.com/ali2000hos/persian-writing) | Professional Persian text and documents | MIT |
| [Russian editing](https://github.com/N1arko/redaktura-skills) | Editing, posts and page text in Russian | CC BY 4.0 |
| [Simple English](https://github.com/AminBlg/SimpleEnglish) | Writes documents in simplified technical English | MIT |
| [Plain language](https://github.com/danyuchn/iso-24495-skill) | Follows the international plain language standard | MIT |
| [Plain language skills](https://github.com/GaZmagik/iso-24495) | Eight skills based on the plain language standard | MIT |
| [Screenwriting skills](https://github.com/jtydhr88/screenwriting-skills) | Films, television and plays | MIT |
| [Story skills](https://github.com/danjdewhurst/story-skills) | Helps write a story from start to finish | MIT |
| [Oh Story](https://github.com/zenstory-ai/oh-story) | Web novels, from outline to cover (in Chinese) | MIT |
| [Fiction toolkit](https://github.com/tance-mang/chinese-webnovel-skills) | Novels, mysteries and scripts in Chinese and English | MIT |
| [Journalism skills](https://github.com/jamditis/claude-skills-journalism) | Checking facts, records requests and data stories | MIT |
| [Translate a book](https://github.com/deusyu/translate-book) | Translates whole books with your assistant | MIT |
| [Web slides](https://github.com/zarazhangrui/frontend-slides) | Makes slides that open in a browser | MIT |
| [Kami](https://github.com/tw93/Kami) | Clean layouts for PDFs and slides | MIT |
| [Guizang slides](https://github.com/op7418/guizang-ppt-skill) | Magazine-style slides | AGPL 3.0 |
| [Dashi slides](https://github.com/chuspeeism/dashi-ppt-skill) | Editable slides in several themes | AGPL 3.0 |
| [Consulting-style decks](https://github.com/brianlee0113/hire-your-mck) | Slides with editable charts and sources | MIT |
| [Consulting slide layouts](https://github.com/likaku/Mck-ppt-design-skill) | 70 flat layouts for PowerPoint | Apache 2.0 |
| [Power Design](https://github.com/ItsssssJack/power-design) | Slides that don’t look like AI made them | MIT |
| [SlideForge](https://github.com/123zhaozheng/SlideForge) | Turns documents into editable PowerPoint slides | MIT |
| [Academic slides](https://github.com/Gabberflast/academic-pptx-skill) | Slides for talks, seminars and thesis defenses | MIT |
| [Word documents](https://github.com/kklimuk/docx-cli) | Edits Word files without breaking them | MIT |
| [Excel workflow](https://github.com/alchaincyf/huashu-excel) | Cleans and analyzes spreadsheets (in Chinese) | MIT |
| [Prompt Master](https://github.com/nidhinjs/prompt-master) | Writes better prompts for other AI tools | MIT |
| [Diagram design](https://github.com/cathrynlavery/diagram-design) | 54 kinds of clean diagrams | MIT |
| [Draw.io diagrams](https://github.com/Agents365-ai/drawio-skill) | Turns a description into an editable diagram | Custom license with limits |
| [Archify](https://github.com/tt-a1i/archify) | Turns an idea or plan into an interactive diagram | Apache 2.0 |
| [Visual explainer](https://github.com/nicobailon/visual-explainer) | Explains things with diagrams, tables and slides | MIT |
| [Answer me with a page](https://github.com/QingYunA/answer-me-with-html) | Answers hard questions on one clear page | MIT |
| [Lie Flat charts](https://github.com/larashero3-dotcom/lieflat-charts) | Turns data into interactive charts | Noncommercial use only |
| [Anatomy](https://github.com/wheresryan22/anatomy) | Interactive pictures of how machines work | MIT |
| [Taste](https://github.com/Leonxlnx/taste-skill) | Gives AI-made pages better visual style | MIT |
| [Impeccable](https://github.com/pbakaus/impeccable) | Design words and checks for better-looking pages | Apache 2.0 |
| [Skills by Emil Kowalski](https://github.com/emilkowalski/skills) | Interface and animation advice from a designer | MIT |
| [Interface skills](https://github.com/jakubkrehel/skills) | Small details that make interfaces feel better | MIT |
| [Unslop](https://github.com/heydamir/unslop) | Redesigns pages that look AI-made | CC BY 4.0 |
| [Kill AI slop](https://github.com/yetone/kill-ai-slop) | Spots typical AI design and wording | Apache 2.0 |
| [Designer skills](https://github.com/Owl-Listener/designer-skills) | From research to finished design | MIT |
| [DesignCode skills](https://github.com/MengTo/Skills) | For designers and builders who use AI | MIT |
| [Design style files](https://github.com/bergside/awesome-design-skills) | 67 ready-made design styles | MIT |
| [Hue](https://github.com/dominikmartn/hue) | Learns a brand and builds a matching design system | MIT |
| [Interface design basics](https://github.com/jaywilburn/refactoring-ui-skill) | Layout, type, color and spacing for screens | MIT |
| [Logo design](https://github.com/kaankiziltug/logo-design-skill) | Principles, steps and tests for a good logo | MIT |
| [Mascot logos](https://github.com/s1dashu/ip-as-logo-skill) | Simple, rounded characters as logos | MIT |
| [Draw your font](https://github.com/danilo-znamerovszkij/draw-your-font) | Turns a photo of your handwriting into a font | MIT |

## Learning and research

| Project | About | License |
| --- | --- | --- |
| [Scientific skills](https://github.com/K-Dense-AI/scientific-agent-skills) | 177 skills for research and data in science | MIT |
| [Last 30 days](https://github.com/mvanhorn/last30days-skill) | What people said about a topic this month | MIT |
| [Deep research](https://github.com/Weizhena/Deep-Research-skills) | Careful research where you stay in control | MIT |
| [Book to skill](https://github.com/virgiliojr94/book-to-skill) | Turns a book you own into a skill for study | MIT |
| [PaperForge](https://github.com/FeijiangHan/PaperForge) | Reads a research paper and explains it in depth | No license stated |
| [Paper close reading](https://github.com/Delores-Lin/paper-close-reading) | A structured way to read research papers | MIT |
| [DeepPaperNote](https://github.com/917Dhj/DeepPaperNote) | Turns a paper into a useful Obsidian note | MIT |
| [BloomTutor](https://github.com/Li-Evan/BloomTutor) | A tutor that asks questions and adapts to you | MIT |
| [Teach me everything](https://github.com/atharva557/teach-me-everything) | Turns any topic into an interactive study book | MIT |
| [Teacher to skills](https://github.com/JuneYaooo/teacher-to-skills) | Turns lessons into a tutor that cites its sources | Apache 2.0 |
| [AI learning coach](https://github.com/chrichuang218/ai-learning-coach) | Learn through real projects and feedback | MIT |
| [Visualize](https://github.com/Aaryan1524/Visualize) | Explains one idea with a step-by-step picture | MIT |
| [Anima](https://github.com/Garinmckayl/anima) | Turns a biology idea into an interactive figure | MIT |
| [Loom notes](https://github.com/Polaris-Aeterna/loom-notes) | Fill-in study notes that help you remember | MIT |
| [Science writing and figures](https://github.com/Yuan1z0825/nature-skills) | Academic writing and charts (in Chinese) | Apache 2.0 |
| [Medical research skills](https://github.com/aipoch/medical-research-skills) | For researchers, from study design to writing | MIT |
| [Social science research](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills) | Over 1,000 skills for eight social sciences | CC BY-SA 4.0 |
| [Academic workflow](https://github.com/pedrohcgs/claude-code-my-workflow) | Papers, data, slides and teaching | MIT |
| [Humanities writing](https://github.com/tizzy916/humanities-writing-companion) | From research question to finished essay | CC BY-NC 4.0 |
| [Confident academic writing](https://github.com/Adkid-Zephyr/anti-defensive-writing-Skill) | Removes needless hedging from papers | MIT |
| [Learn from top papers](https://github.com/Adkid-Zephyr/oral-paper-skill) | Writing patterns from 883 conference papers | No license stated |
| [Personal knowledge wiki](https://github.com/Astro-Han/karpathy-llm-wiki) | Builds a wiki with sources from what you read | MIT |
| [NotebookLM helper](https://github.com/teng-lin/notebooklm-py) | Unofficial way to use Google’s notebook tool | MIT |
| [Anything to NotebookLM](https://github.com/joeseesun/qiaomu-anything-to-notebooklm) | Sends articles, videos and PDFs to NotebookLM | MIT |
| [Family history](https://github.com/emaynard/claude-family-history-research-skill) | Plans genealogy research | MIT |
| [Open Genealogy](https://github.com/DigitalArchivst/Open-Genealogy) | Compares records and weighs family evidence | CC BY-NC-SA 4.0 |
| [Family roots in the former USSR](https://github.com/DenisSergeevitch/ex-ussr-kinship-research) | Finds and weighs records about relatives | MIT |
| [Informed patient](https://github.com/DrCatHicks/informed-patient) | Gathers evidence on a health question, not medical advice | CC BY 4.0 |
| [Endurance coach](https://github.com/felixrieseberg/claude-coach) | Training plans for marathons and triathlons | MIT |
| [Travel booking](https://github.com/tourmind-com/Tourmind-Booking-Skills) | Compares and books hotels and flights | MIT |
| [Road trips](https://github.com/Waybox-AI/roadtrip-skill) | Plans a trip you can really drive | MIT |
| [Travel plan pages](https://github.com/zexuanw958-svg/travel-plan-viz) | Puts your trip on a page that works offline | MIT |
| [Data broker opt-out](https://github.com/ghostayame/data-broker-opt-out-skill) | Helps remove your details from people-search sites | MIT |
| [Scam spotter](https://github.com/naxiaoduo/Scammer.skill) | Shows which step of a scam you may be in (in Chinese) | MIT |
| [Canadian money planner](https://github.com/cjpatten/canadian-finance-planner-skill) | Household planning for Canada, not financial advice | MIT |

## Jobs and careers

| Project | About | License |
| --- | --- | --- |
| [Career Ops](https://github.com/career-ops-hq/career-ops) | Finds and tracks jobs that suit you | MIT |
| [Resume skills](https://github.com/Paramchoudhary/ResumeSkills) | Resumes, applications and career planning | MIT |
| [Proficiently](https://github.com/proficientlyjobs/proficiently-claude-skills) | Job search, resumes and cover letters | MIT |
| [Offer toolkit](https://github.com/yanliudesign/offer-toolkit-skill) | Job descriptions, resumes and interview stories | MIT |
| [Job description reader](https://github.com/yanliudesign/job-description-skill) | Compares a job with your resume | MIT |
| [Resume template](https://github.com/devcelio/resume-template) | Writes a resume that hiring software can read | Apache 2.0 |
| [Reactive Resume](https://github.com/reactive-resume/reactive-resume) | A free resume builder that respects privacy | MIT |
| [Job hunter](https://github.com/Jakeschincariol/hunter-skill) | Listings, resume, research and introductions | MIT |
| [Interview practice](https://github.com/Hazenix/interview-prep-skills) | Mock technical interviews with follow-up questions | MIT |
| [Seekter](https://github.com/selfishprimate/seekter) | Checks job sites daily and filters by your rules | MIT |
| [LinkedIn job research](https://github.com/ArsenOria/tau-job-research-skills) | Search plans and shortlists for job seekers | MIT |

## Video, images and music

| Project | About | License |
| --- | --- | --- |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Makes and edits videos by asking | Apache 2.0 |
| [Remotion skills](https://github.com/remotion-dev/skills) | Official skills for making videos with code | Remotion license |
| [Video toolkit](https://github.com/digitalsamba/agent-video-toolkit) | Script, voice, music and final video | MIT |
| [Motion design](https://github.com/LottieFiles/motion-design-skill) | Timing and movement for animations | MIT |
| [Motion skills](https://github.com/iart-ai/motion-skills) | 56 skills for animated graphics | MIT |
| [Explainer videos](https://github.com/iart-ai/explainer-video-skills) | Scripts, storyboards and narrated videos | MIT |
| [3D explainer videos](https://github.com/doorlessai/explainer-video) | Animated explainers in many styles | MIT |
| [Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | Editable product videos | Apache 2.0 |
| [Brag](https://github.com/latent-spaces/brag) | Makes a short launch video for your project | MIT |
| [Art in motion](https://github.com/alchaincyf/huashu-art-motion) | 35 art styles, animated (in Chinese) | MIT |
| [Pixel to motion](https://github.com/nolangz/pixel2motion) | Turns a logo into a smooth animation | MIT |
| [Animation skills](https://github.com/artemnovitckii/claude-animation-skills) | 16 animation styles for short videos | MIT |
| [Animation styles](https://github.com/deenukhan/animation-styles) | One short film in 39 styles, ready to adapt | MIT |
| [AI film director](https://github.com/smixs/visual-skills) | Film techniques for AI video tools | CC BY 4.0 |
| [Image prompts](https://github.com/wuyoscar/GPT-Image2-Skill) | A gallery of prompts for making images | MIT |
| [Video editing](https://github.com/kajisho5/ffmpeg-skill) | Say what to change and it edits the file | MIT |
| [AI music skills](https://github.com/bitwize-music-studio/claude-ai-music-skills) | Songwriting and production with Suno | CC0 |
| [DJ skills](https://github.com/jdadahan/soonos-dj-skills) | Plans sets and organizes your music | CC BY 4.0 |
| [Illustration styles](https://github.com/yokel1121/muyang-illustration-skills) | 25 fixed styles for pictures | MIT |
| [Video production skills](https://github.com/jianshuo/claude-skills) | Transcribe, translate, dub and subtitle | MIT |
| [Blender skills](https://github.com/EL4CTEO/blender-skills) | 3D modeling, materials and rendering in Blender | MIT |
| [Blender production skills](https://github.com/arjun988/blender-skills) | 94 specialist skills for Blender | MIT |
| [Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) | Makes 2D game characters and maps | MIT |
| [Game development skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | For Godot, Unity, Unreal and more | Apache 2.0 |
| [Godogen](https://github.com/htdt/godogen) | Builds games from a description | MIT |
| [Browser game skills](https://github.com/majidmanzarpour/threejs-game-skills) | 3D games that run in a browser | MIT |
| [Papercraft](https://github.com/xikhar/papercraft) | Games and pages in a pop-up paper style | MIT |

## For developers

| Project | About | License |
| --- | --- | --- |
| [Superpowers](https://github.com/obra/superpowers) | A full method for building software with AI | MIT |
| [Skills by Matt Pocock](https://github.com/mattpocock/skills) | Planning, questions and coding practice | MIT |
| [Engineering skills by Addy Osmani](https://github.com/addyosmani/agent-skills) | Production-level engineering practice | MIT |
| [Web quality skills](https://github.com/addyosmani/web-quality-skills) | Speed, accessibility and search checks | MIT |
| [Vercel’s skills](https://github.com/vercel-labs/agent-skills) | Official skills for React and web design | MIT |
| [Awesome Copilot](https://github.com/github/awesome-copilot) | Community skills and instructions for GitHub Copilot | MIT |
| [Google’s skills](https://github.com/google/skills) | Official skills for Google products | Apache 2.0 |
| [Microsoft’s skills](https://github.com/microsoft/skills) | Official skills for Microsoft’s developer kits | MIT |
| [.NET skills](https://github.com/dotnet/skills) | Official skills for .NET and C# | MIT |
| [NVIDIA’s skills](https://github.com/NVIDIA/skills) | Official skills for NVIDIA products | Apache 2.0 |
| [WordPress skills](https://github.com/WordPress/agent-skills) | Blocks, themes and plugins | GPL 2.0 or later |
| [Supabase skills](https://github.com/supabase/agent-skills) | Official skills for Supabase | MIT |
| [Expo skills](https://github.com/expo/skills) | Official skills for mobile apps with Expo | MIT |
| [Salesforce skills](https://github.com/forcedotcom/sf-skills) | Official skills for building on Salesforce | Apache 2.0 |
| [MATLAB toolkit](https://github.com/matlab/matlab-agentic-toolkit) | Official MATLAB skills for engineering and science | Custom license |
| [Apify skills](https://github.com/apify/agent-skills) | Official skills for collecting web data | Apache 2.0 |
| [Browserbase skills](https://github.com/browserbase/skills) | Official skills for using websites | No license stated |
| [Firecrawl skills](https://github.com/firecrawl/skills) | Official skills for web search and page reading | ISC |
| [MotherDuck skills](https://github.com/motherduckdb/agent-skills) | Data apps with DuckDB | MIT |
| [Trail of Bits skills](https://github.com/trailofbits/skills) | Security review from a well-known security firm | CC BY-SA 4.0 |
| [SkillSpector](https://github.com/NVIDIA/SkillSpector) | Checks a skill for security risks before you use it | Apache 2.0 |
| [Skill scanner](https://github.com/cisco-ai-defense/skill-scanner) | Scans skills for security risks | Apache 2.0 |
| [Skills by Anthony Fu](https://github.com/antfu/skills) | A curated set for web developers | MIT |
| [Vue skills](https://github.com/vuejs-ai/skills) | For Vue 3 developers | MIT |
| [SwiftUI by Paul Hudson](https://github.com/twostraws/SwiftUI-Agent-Skill) | Better SwiftUI code | MIT |
| [SwiftUI by Antoine van der Lee](https://github.com/AvdLee/SwiftUI-Agent-Skill) | SwiftUI best practice | MIT |
| [Go skills](https://github.com/samber/cc-skills-golang) | 46 skills for the Go language | MIT |
| [Terraform skill](https://github.com/antonbabenko/terraform-skill) | Testing, modules and safe releases | Apache 2.0 |
| [Postgres guide](https://github.com/timescale/pg-aiguide) | Helps AI write better Postgres code | Apache 2.0 |
| [Playwright skill](https://github.com/lackeyjb/playwright-skill) | Automates and tests web pages | MIT |
| [Full-stack skills](https://github.com/Jeffallan/claude-skills) | 71 skills for full-stack developers | MIT |
| [Agents and skills by wshobson](https://github.com/wshobson/agents) | A large marketplace of plugins and skills | MIT |
| [gstack](https://github.com/garrytan/gstack) | Reviews and tests for code written by AI | MIT |
| [Brooks Lint](https://github.com/hyhmrright/brooks-lint) | Reviews code using ideas from classic books | MIT |
| [Rules from coding books](https://github.com/ciembor/agent-rules-books) | Clean Code and other books as rules | MIT |
| [Learn a codebase](https://github.com/ktaletsk/learn-codebase) | A tutor that teaches you your own code | MIT |
| [Rederive](https://github.com/EricJujianZou/rederive) | Learn to explain code that AI wrote for you | MIT |
| [Vibe check](https://github.com/TexasBedouin/vibe-check) | Turns a vague app idea into a plan you can build | MIT |
| [Go live](https://github.com/mikehasa/golive-skill) | Puts your app online with a domain and payments | MIT |
| [Context engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) | How to give AI agents the right information | MIT |
| [Claude Skillz](https://github.com/NTCoding/claude-skillz) | Design, testing and review habits | No license stated |
| [Awesome Claude Skills](https://github.com/ComposioHQ/awesome-claude-skills) | A big list of skills from many authors | License varies by skill |
