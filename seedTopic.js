const mongoose = require('mongoose');
require('dotenv').config();

// Import your models
const User = require('./models/User');
const Topic = require('./models/Topic');

// All your topics organized by category
const allTopics = {
  "Growth & Engagement Hacks": [
    "How to get 10x engagement without posting more",
    "Comment strategies that make top creators notice you",
    "Best times to post in 2026 for viral reach",
    "Using data to pick your next viral content topic",
    "How to turn lurkers into active followers",
    "Engagement loops: make people reply to every post",
    "How to steal thread structure from top creators",
    "Polls & quizzes that drive massive interaction",
    "Reply hacks under trending posts to grow fast",
    "Turning your DMs into content ideas",
    "Thread threading: how to piggyback engagement",
    "How micro-content drives macro growth",
    "Using curiosity to skyrocket comment threads",
    "Engagement farming without spamming",
    "How to make your followers feel like insiders",
    "Comment-first strategy: why replies matter more than posts",
    "The '10x reply' method to grow authority fast",
    "Creating shareable hooks that get your posts seen",
    "How to engage whales (big accounts) for exposure",
    "Using other creators' content as engagement fuel",
    "Viral content hacks that work even in small niches",
    "How to leverage quote retweets for growth",
    "Creating micro-communities under your content",
    "The 'reply drop alpha' growth method",
    "How engagement consistency beats raw frequency",
    "Building anticipation through mini-thread drops",
    "How to make people reply without asking",
    "Engagement multiplier: cross-platform strategy",
    "How to use polls to discover hidden audience needs",
    "Comment farming hacks that don't annoy followers",
    "Reply templates that save time and grow loyalty",
    "How to test hooks before posting the full thread",
    "Using analytics to double engagement in 7 days",
    "Micro-content bait that explodes replies",
    "Community-first growth hacks for creators",
    "Engagement tactics from top 0.1% accounts",
    "How to convert followers into collaborators",
    "Reverse-engineering viral replies for threads",
    "Subtle ways to increase comment depth",
    "Engagement experiments you should run weekly"
  ],
  "AI Prompt & Workflow Threads": [
    "Prompts to generate viral threads in 10 minutes",
    "Workflow hacks for scheduling X content",
    "Using AI to outline your content calendar",
    "AI-assisted research for growth threads",
    "How to repurpose one thread into 5 micro-posts",
    "Prompt hacks to make content feel human",
    "Tools to track top trends for content ideas",
    "AI prompts to summarize complex Web3 topics",
    "Automating engagement insights with AI",
    "Workflow methods for consistent posting",
    "How to use AI to brainstorm 100 topics at once",
    "Prompt templates for viral hooks",
    "AI-assisted competitor research",
    "Using AI to draft threads, humans to finalize",
    "Workflow hacks for research-heavy posts",
    "Prompt engineering for engagement-driven content",
    "Repurposing research into multiple threads",
    "AI prompts to find alpha content angles",
    "Using AI for headline testing",
    "Prompt hacks for creating micro-storytelling threads",
    "Workflow tools to track viral content performance",
    "AI to detect trending creator tactics",
    "Using AI to draft educational content",
    "Prompts for data-driven growth threads",
    "Automation tips for weekly content scheduling",
    "AI-assisted brainstorming for viral hooks",
    "Prompts to rewrite old content for freshness",
    "Using AI for competitor growth audits",
    "Thread outline prompts that save hours",
    "AI workflows for scaling research threads"
  ],
  "Monetization Pipelines": [
    "How to monetize your X account in 2026",
    "Micro-consulting for Web3 creators",
    "Subscription models that actually work",
    "Paid alpha channels for your followers",
    "Turning content into paid guides",
    "How to get brand deals without a massive audience",
    "Freelance opportunities for Web3 creators",
    "Paid workshops and creator bootcamps",
    "Monetizing engagement through sponsorships",
    "Subscription funnels for your content",
    "Selling templates, tools, or prompts",
    "Paid DM opportunities: when and how",
    "How to price your creator services",
    "Monetizing weekly Spaces sessions",
    "Using exclusive communities to drive revenue",
    "Affiliate marketing for Web3 tools",
    "Paid beta access for your content",
    "Creator-as-a-service model explained",
    "How to convert free followers into paid clients",
    "Monetizing research deep-dives",
    "Paid thread coaching sessions",
    "Upselling free content with minimal effort",
    "How to structure content for max revenue",
    "Paid newsletter strategies",
    "Monetizing insights from exclusive Web3 alpha",
    "Creator consulting packages",
    "Micro-services you can sell weekly",
    "How to create a digital product funnel",
    "Monetizing content engagement data",
    "Paid collab pipelines with rising creators",
    "Leveraging workshops for recurring revenue",
    "How to monetize your early research findings",
    "Paid micro-thread series",
    "Content monetization hacks from top Web3 creators",
    "Creator growth + revenue blueprint"
  ],
  "Web3 Jobs & Upskilling": [
    "How to land your first Web3 job in 2026",
    "Roles creators can take in DAOs",
    "Upskilling for Web3 growth roles",
    "How to pivot into Web3 from non-tech",
    "Paid internships in Web3 you didn't know existed",
    "Tools to boost your Web3 skillset",
    "Creator + Web3 growth hybrid roles",
    "How to get noticed by Web3 hiring teams",
    "Skill combos that pay well in Web3",
    "How to showcase your work to Web3 recruiters",
    "Research skills that impress Web3 employers",
    "How to get freelance Web3 gigs fast",
    "Growth-focused jobs for creators",
    "Upskilling for DAO management roles",
    "Roles in Web3 for content strategists",
    "Web3 onboarding for beginners",
    "Portfolio hacks to land Web3 gigs",
    "Research-first Web3 roles explained",
    "High-demand skills in Web3 right now",
    "How to network with Web3 teams effectively",
    "Remote Web3 jobs you can start today",
    "Upskilling for monetization roles in Web3",
    "Creator-first roles in tokenized communities",
    "How to position yourself as Web3 growth alpha",
    "Web3 research assistant roles for content creators",
    "Paid Web3 tasks for skill-building",
    "How to land Web3 gigs from your X account",
    "Roles that teach Web3 while paying you",
    "How to join early-stage Web3 projects as a creator",
    "Upskilling hacks to multiply your Web3 earnings",
    "How to learn Web3 coding without being a dev",
    "Onboarding into creator-focused DAOs",
    "Roles that combine AI + Web3 growth",
    "Web3 project scout roles",
    "Building a Web3 skill portfolio fast",
    "How to find hidden Web3 job opportunities",
    "Roles that give both pay and exposure",
    "Creator + growth hybrid skillsets",
    "How to leverage early-stage projects for experience",
    "Upskilling in Web3 for long-term alpha"
  ],
  "Branding & Personal Growth": [
    "How to build a Web3 personal brand from scratch",
    "Content pillars for creator branding",
    "How to make your name synonymous with alpha",
    "Branding hacks for X threads",
    "Visual identity tips for creators",
    "Positioning yourself as a Web3 authority",
    "How to balance engagement and credibility",
    "Thread design tricks for attention",
    "How to create a content persona that sticks",
    "Authority-building through research threads",
    "How to make DMs part of your branding",
    "Creating a 'creator ecosystem' around you",
    "Subtle self-promotion without annoying followers",
    "How to leverage Spaces for brand authority",
    "Signature content formats for recognition",
    "Making your threads instantly recognizable",
    "Branding through content experiments",
    "How to position as a growth + monetization expert",
    "The 'creator persona blueprint'",
    "Building a brand that attracts paid gigs",
    "How to become the go-to voice in your niche",
    "Personal brand audit: what to fix",
    "How to blend research + alpha in your content",
    "Positioning yourself above other creators",
    "Branding for upskilling in Web3",
    "How to make your expertise obvious in threads",
    "Personal branding for alpha content drops",
    "Making every post reinforce your authority",
    "Subtle authority hacks through engagement",
    "Branding with storytelling in threads",
    "How to make your X profile a lead magnet",
    "Reputation hacks for creator monetization",
    "How to make your content instantly sharable",
    "Branding through educational alpha drops",
    "Personal brand consistency for growth"
  ],
  "Viral Thread Experiments & Research": [
    "Testing hooks: 10-thread experiment",
    "Reverse-engineering viral content in 2026",
    "How to test comment-driven virality",
    "Experiments with polls to drive thread engagement",
    "Micro-viral story structure hacks",
    "How to use research data for thread authority",
    "Experimenting with thread lengths for virality",
    "How to test visuals vs text for engagement",
    "Using trend analysis to predict viral content",
    "Thread experiments on controversy vs curiosity",
    "Timing experiments: when your audience is awake",
    "Engagement vs follower experiments",
    "How to turn replies into micro-content",
    "Experimenting with cross-thread references",
    "Thread formatting hacks that boost readability",
    "Research-backed alpha drops in threads",
    "Using analytics to improve next threads",
    "Testing different thread CTAs for engagement",
    "Experiments with storytelling techniques",
    "How to test thread hooks with minimal risk",
    "Research deep-dives into viral trends",
    "How to run engagement split-tests on X",
    "Experimenting with thread frequency vs quality",
    "How to leverage top commenters for thread virality",
    "Testing audience segments for thread success",
    "Data-driven content experiments",
    "How to repurpose viral threads for newsletter growth",
    "Experimenting with threading styles",
    "Reverse-engineering competitor threads",
    "A/B testing thread topics for maximum reach",
    "Using feedback loops to improve thread performance",
    "Researching content that converts to followers",
    "How to turn viral experiments into templates",
    "Experimenting with 'teaser threads'",
    "Tracking virality metrics beyond likes & RTs"
  ],
  "Exclusive Web3 Insider Tips & Upskilling": [
    "Top Web3 tools for creator growth in 2026",
    "Hidden productivity hacks in Web3 teams",
    "Upskilling roadmap for Web3 content creators",
    "Insider tips for earning from Web3 platforms",
    "How to network with early-stage Web3 projects",
    "Web3 trends most creators miss",
    "Research hacks for staying ahead in Web3",
    "How to build a creator toolkit for Web3",
    "Upskilling for tokenized communities",
    "Insider tips for creator-first DAOs",
    "How to spot growth opportunities in Web3",
    "Tools every Web3 creator should use",
    "Research-first strategies for content alpha",
    "How to turn Web3 insights into content gold",
    "Upskilling for monetization in Web3",
    "Early adoption strategies for emerging platforms",
    "Insider tips for landing Web3 consulting gigs",
    "How to track Web3 growth metrics",
    "Upskilling hacks for 0-to-10k followers fast",
    "Insider tactics for community growth in Web3",
    "Tools for fast research & content production",
    "How to find Web3 jobs no one talks about",
    "Upskilling for multi-role Web3 creator positions",
    "Research deep-dives for alpha content",
    "How to network inside high-value DAOs",
    "Web3 growth playbooks from insiders",
    "Tracking emerging trends before they explode",
    "Creator-first upskilling guides",
    "Insider tips for monetization pipelines",
    "How to stay ahead in Web3 education",
    "Research hacks for earning alpha",
    "Insider tips for scaling creator output",
    "Tools to streamline Web3 workflow",
    "Early Web3 projects that pay creators",
    "Upskilling for Web3 strategy roles",
    "Web3 content strategies from insiders",
    "How to create a research + growth combo",
    "Exclusive methods to track Web3 alpha",
    "How to get beta access to Web3 tools first",
    "Insider frameworks for content + monetization",
    "Research hacks for new project discovery",
    "How to identify profitable Web3 niches",
    "Insider hacks for creator-first monetization",
    "Upskilling in Web3 growth ops",
    "Insider tips to leverage early-stage platforms",
    "How to document research for maximum value",
    "Web3 opportunities only top creators know",
    "Growth & learning hacks combined",
    "How to get noticed by top Web3 projects",
    "Insider tips for building creator reputation"
  ],
  "Creator-first AI & Workflow Tools": [
    "AI tools for research-based threads",
    "Productivity tools for Web3 creators",
    "How to build your own workflow dashboard",
    "Tools for multi-platform scheduling",
    "Collaboration tools for creators in 2026",
    "Tools to track engagement trends automatically",
    "Tools to document your growth journey",
    "Tools to track monetization pipelines",
    "Automation hacks for repetitive tasks",
    "Research tools for competitive analysis",
    "Tools for weekly content batching",
    "AI-powered brainstorming assistants",
    "Workflow templates for viral content",
    "Tools for collaboration with early creators",
    "Tools to analyze thread performance",
    "Tools to test audience reaction",
    "Research dashboards for growth",
    "Tools to turn insights into content",
    "Tools to track opportunities in Web3",
    "Tools for fast data-driven content",
    "Tools to monitor top competitors",
    "Tools to manage multi-project growth",
    "Workflow hacks for solo creators",
    "Tools to automate alpha discovery",
    "Tools to convert research into threads",
    "Tools for trend-tracking on multiple platforms",
    "Tools to optimize post timing",
    "Tools for micro-content creation",
    "Tools for building early community engagement",
    "Tools to document & share creator alpha"
  ]
};

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Main seeding function
async function seedTopics() {
  try {
    // Get user email from command line or use default
    const userEmail = "abdulfatahabdol2004@gmail.com";
    
    console.log(`\n🔍 Looking for user with email: ${userEmail}`);
    
    // Find the user
    const user = await User.findOne({ email: userEmail });
    
    if (!user) {
      console.error(`❌ User with email ${userEmail} not found!`);
      console.log('\n💡 Usage: node seedTopics.js your-email@example.com');
      process.exit(1);
    }
    
    console.log(`✅ Found user: ${user.username}`);
    console.log(`\n📝 Starting to import topics...`);
    
    let totalCount = 0;
    const topicsToInsert = [];
    
    // Build all topics array
    for (const [category, topics] of Object.entries(allTopics)) {
      console.log(`\n📁 Processing category: ${category} (${topics.length} topics)`);
      
      for (const title of topics) {
        topicsToInsert.push({
          user: user._id,
          title: title,
          description: `A thread about: ${title}`,
          platform: 'Twitter',
          status: 'draft',
          tags: [category.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()],
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }
    }
    
    // Insert all topics in one go
    console.log(`\n💾 Inserting ${topicsToInsert.length} topics...`);
    const result = await Topic.insertMany(topicsToInsert);
    
    // Update user stats
    user.totalPosts = result.length;
    await user.save();
    
    console.log(`\n✅ Successfully imported ${result.length} topics!`);
    console.log(`📊 User stats updated: ${user.totalPosts} total posts`);
    
    // Show category breakdown
    console.log(`\n📈 Import Summary:`);
    for (const [category, topics] of Object.entries(allTopics)) {
      console.log(`   • ${category}: ${topics.length} topics`);
    }
    
    console.log(`\n🎉 All done! You can now view your topics in the app.`);
    
  } catch (error) {
    console.error('❌ Error seeding topics:', error);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
}

// Run the seeder
seedTopics();