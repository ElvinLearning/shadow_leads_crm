export type DrAliciaSchedulerPost = {
  id: string;
  week: number;
  day: string;
  time: string;
  rhythm: string;
  platform: "Instagram Reels" | "TikTok" | "Instagram Carousel" | "Instagram Stories" | "IG + TikTok";
  pillar: "Trust" | "Education" | "Authority" | "Offer" | "Engagement";
  format: string;
  title: string;
  sourceTopic: string;
  hook: string;
  talkingPoints: string[];
  caption: string;
  cta: string;
  hashtags: string;
  assetPrompt: string;
  owner: "you" | "yaya" | "both";
};

export const drAliciaWeeklyRhythm = [
  {
    "day": "Monday",
    "time": "9:00 AM",
    "theme": "Relationship Truth"
  },
  {
    "day": "Tuesday",
    "time": "12:00 PM",
    "theme": "Healing Lesson"
  },
  {
    "day": "Wednesday",
    "time": "9:00 AM",
    "theme": "Black Women’s Wellness"
  },
  {
    "day": "Thursday",
    "time": "12:00 PM",
    "theme": "Couples Tool"
  },
  {
    "day": "Friday",
    "time": "9:00 AM",
    "theme": "Money + Love"
  },
  {
    "day": "Saturday",
    "time": "11:00 AM",
    "theme": "Personal Reflection"
  },
  {
    "day": "Sunday",
    "time": "7:00 PM",
    "theme": "Micro Therapy Moment"
  }
];

export const drAliciaCampaignRules = [
  "Build the calendar around Dr. Alicia’s requested relationship, healing, Black women’s wellness, couples, money/trust, reflection, and micro-therapy topics.",
  "Keep claims conservative: educate, invite, and support — never promise clinical outcomes.",
  "Use the weekly rhythm: relationship truth, healing lesson, Black women’s wellness, couples tool, money-and-love topic, personal reflection, micro therapy truth.",
  "Prioritize TikTok + Reels for reach, carousels for saves, and Stories for relationship-building and audience research.",
  "Every post should have one clear CTA: save, share, comment, reply, or visit the link in bio."
];

export const drAliciaSchedulerPosts: DrAliciaSchedulerPost[] = [
  {
    "id": "w1-mon-why-love-is-not-enough",
    "week": 1,
    "day": "Monday",
    "time": "9:00 AM",
    "rhythm": "Relationship Truth",
    "platform": "IG + TikTok",
    "pillar": "Education",
    "format": "45 sec talking-head reel",
    "title": "Why love is not enough",
    "sourceTopic": "Why Love Is Not Enough to Sustain a Relationship",
    "hook": "Love matters, but love by itself cannot carry what maturity, safety, and repair refuse to hold.",
    "talkingPoints": [
      "Name love as necessary but incomplete",
      "Explain compatibility, shared values, maturity, and conflict repair",
      "Invite viewers to examine patterns without shaming themselves"
    ],
    "caption": "Love can be real and still not be enough to sustain a healthy relationship. Healthy love needs emotional safety, shared values, maturity, and repair after conflict.",
    "cta": "Save this before you confuse chemistry with compatibility.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Why love is not enough. Source theme: Why Love Is Not Enough to Sustain a Relationship. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w1-tue-childhood-wounds-in-adult-love",
    "week": 1,
    "day": "Tuesday",
    "time": "12:00 PM",
    "rhythm": "Healing Lesson",
    "platform": "IG + TikTok",
    "pillar": "Trust",
    "format": "45 sec talking-head reel",
    "title": "Childhood wounds in adult love",
    "sourceTopic": "The Hidden Childhood Wounds That Show Up in Adult Relationships",
    "hook": "Sometimes the relationship is not the beginning of the wound — it is the place the wound gets exposed.",
    "talkingPoints": [
      "People-pleasing as a protection strategy",
      "Abandonment fear and anxious attachment",
      "Avoidance, defensiveness, and shutdown as learned safety moves"
    ],
    "caption": "The patterns you call 'too much' or 'cold' may have a story. Awareness is not an excuse — it is a starting point for healing.",
    "cta": "Comment HEALING if you want a part two on attachment patterns.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Childhood wounds in adult love. Source theme: The Hidden Childhood Wounds That Show Up in Adult Relationships. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w1-wed-black-women-choosing-peace-without-guilt",
    "week": 1,
    "day": "Wednesday",
    "time": "9:00 AM",
    "rhythm": "Black Women’s Wellness",
    "platform": "Instagram Carousel",
    "pillar": "Authority",
    "format": "6-slide carousel",
    "title": "Black women choosing peace without guilt",
    "sourceTopic": "How Black Women Can Choose Peace Without Guilt",
    "hook": "Peace is not selfish. Sometimes peace is the first honest thing you have chosen for yourself.",
    "talkingPoints": [
      "Rest without apologizing",
      "Softness without losing standards",
      "Boundaries without carrying everyone else's emotions"
    ],
    "caption": "For the Black woman who has been praised for carrying everything: you are allowed to put some things down and still be loving, responsible, and whole.",
    "cta": "Share this with a Black woman who deserves softness.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Black women choosing peace without guilt. Source theme: How Black Women Can Choose Peace Without Guilt. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "you"
  },
  {
    "id": "w1-thu-why-couples-repeat-the-same-argument",
    "week": 1,
    "day": "Thursday",
    "time": "12:00 PM",
    "rhythm": "Couples Tool",
    "platform": "IG + TikTok",
    "pillar": "Education",
    "format": "45 sec teaching reel",
    "title": "Why couples repeat the same argument",
    "sourceTopic": "Why Some Couples Keep Having the Same Argument",
    "hook": "If you keep having the same argument, you may not be arguing about the thing you think you are arguing about.",
    "talkingPoints": [
      "Surface issue vs deeper wound",
      "Unmet need or fear beneath the argument",
      "How emotional safety changes the conversation"
    ],
    "caption": "Repeated conflict is often a signal: something underneath has not been named, repaired, or made safe enough to discuss.",
    "cta": "Save this for the next time the argument feels familiar.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Why couples repeat the same argument. Source theme: Why Some Couples Keep Having the Same Argument. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w1-fri-money-safety-and-secrecy",
    "week": 1,
    "day": "Friday",
    "time": "9:00 AM",
    "rhythm": "Money + Love",
    "platform": "Instagram Carousel",
    "pillar": "Authority",
    "format": "6-slide carousel",
    "title": "Money safety and secrecy",
    "sourceTopic": "Money, Safety, and Trust in Relationships",
    "hook": "Money is rarely just money in a relationship. It can become safety, power, fear, trust, or secrecy.",
    "talkingPoints": [
      "Debt and secrecy",
      "Income imbalance",
      "Financial stress as emotional stress",
      "How couples can create safer money conversations"
    ],
    "caption": "Money conversations need more than numbers. They need honesty, timing, emotional regulation, and a shared definition of safety.",
    "cta": "Send this to your partner before the next money talk.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Money safety and secrecy. Source theme: Money, Safety, and Trust in Relationships. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "you"
  },
  {
    "id": "w1-sat-personal-reflection--choosing-repair",
    "week": 1,
    "day": "Saturday",
    "time": "11:00 AM",
    "rhythm": "Personal Reflection",
    "platform": "Instagram Stories",
    "pillar": "Trust",
    "format": "reflection story + question sticker",
    "title": "Personal reflection: choosing repair",
    "sourceTopic": "Healthy Couples Still Argue—Here’s What Makes the Difference",
    "hook": "Healthy couples are not the couples who never argue. They are the couples who can return with accountability.",
    "talkingPoints": [
      "Share a grounded reflection about repair",
      "Ask: what helps you feel safe after conflict?",
      "Use replies for future content ideas"
    ],
    "caption": "Personal reflection prompt for story: repair is not weakness — it is relational maturity practiced in real time.",
    "cta": "Reply with what repair needs to sound like for you.",
    "hashtags": "Stories only — no hashtags needed.",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Personal reflection: choosing repair. Source theme: Healthy Couples Still Argue—Here’s What Makes the Difference. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w1-sun-peace-can-feel-boring",
    "week": 1,
    "day": "Sunday",
    "time": "7:00 PM",
    "rhythm": "Micro Therapy Moment",
    "platform": "IG + TikTok",
    "pillar": "Engagement",
    "format": "10 sec poetic reel",
    "title": "Peace can feel boring",
    "sourceTopic": "Micro Therapy Moments: One Truth That Can Change How You Love",
    "hook": "Peace will feel boring when chaos raised you.",
    "talkingPoints": [
      "Short pause after the line",
      "On-screen text only or one-line voiceover",
      "Invite saves/comments"
    ],
    "caption": "If calm feels unfamiliar, it does not mean it is wrong. Sometimes your nervous system is learning a new language.",
    "cta": "Save this tiny truth for later.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Peace can feel boring. Source theme: Micro Therapy Moments: One Truth That Can Change How You Love. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w2-mon-signs-you-are-over-giving-in-love",
    "week": 2,
    "day": "Monday",
    "time": "9:00 AM",
    "rhythm": "Relationship Truth",
    "platform": "IG + TikTok",
    "pillar": "Education",
    "format": "45 sec talking-head reel",
    "title": "Signs you are over-giving in love",
    "sourceTopic": "Signs You Are Over-Giving in Love",
    "hook": "If love always leaves you resentful and exhausted, it may not be intimacy — it may be over-giving.",
    "talkingPoints": [
      "Resentment as data",
      "Proving worth through sacrifice",
      "Emotional exhaustion and losing self-trust"
    ],
    "caption": "Sacrifice can be loving. But when sacrifice becomes your proof of worth, the relationship starts costing you yourself.",
    "cta": "Send this to someone learning reciprocity.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Signs you are over-giving in love. Source theme: Signs You Are Over-Giving in Love. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w2-tue-closure-without-an-apology",
    "week": 2,
    "day": "Tuesday",
    "time": "12:00 PM",
    "rhythm": "Healing Lesson",
    "platform": "IG + TikTok",
    "pillar": "Trust",
    "format": "45 sec talking-head reel",
    "title": "Closure without an apology",
    "sourceTopic": "Closure Without an Apology: How to Heal When They Never Explain",
    "hook": "Sometimes closure is not an explanation from them. Sometimes closure is the decision to stop abandoning yourself while waiting.",
    "talkingPoints": [
      "Grieving without answers",
      "Family wounds, betrayal, and abandonment",
      "Closure as self-protection, not pretending it did not hurt"
    ],
    "caption": "You may never get the apology, explanation, or accountability you deserved. Healing can still begin with truth, support, and choosing not to stay frozen at the moment they left.",
    "cta": "Save this if you are healing without answers.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Closure without an apology. Source theme: Closure Without an Apology: How to Heal When They Never Explain. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w2-wed-rest-is-not-weakness-for-black-women",
    "week": 2,
    "day": "Wednesday",
    "time": "9:00 AM",
    "rhythm": "Black Women’s Wellness",
    "platform": "Instagram Carousel",
    "pillar": "Authority",
    "format": "5-slide carousel",
    "title": "Rest is not weakness for Black women",
    "sourceTopic": "How Black Women Can Choose Peace Without Guilt",
    "hook": "Rest does not make you less strong. It may be how your strength survives.",
    "talkingPoints": [
      "Releasing the pressure to carry everyone",
      "Soft life as emotional wellness, not aesthetics only",
      "Boundaries around access and urgency"
    ],
    "caption": "You do not have to earn gentleness by collapsing first. Rest is not a betrayal of your strength.",
    "cta": "Comment REST if this one found you.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Rest is not weakness for Black women. Source theme: How Black Women Can Choose Peace Without Guilt. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "you"
  },
  {
    "id": "w2-thu-repair-after-conflict-scripts",
    "week": 2,
    "day": "Thursday",
    "time": "12:00 PM",
    "rhythm": "Couples Tool",
    "platform": "Instagram Carousel",
    "pillar": "Authority",
    "format": "6-slide script carousel",
    "title": "Repair after conflict scripts",
    "sourceTopic": "Healthy Couples Still Argue—Here’s What Makes the Difference",
    "hook": "The difference is not whether you argue. The difference is what happens after your nervous systems calm down.",
    "talkingPoints": [
      "I hear how that landed",
      "I need a pause, not a punishment",
      "Here is what I can own",
      "Next time I can try..."
    ],
    "caption": "Repair is a skill. Healthy couples practice accountability, timing, tone, and respect after the hard moment passes.",
    "cta": "Save these scripts before the next hard conversation.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Repair after conflict scripts. Source theme: Healthy Couples Still Argue—Here’s What Makes the Difference. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "you"
  },
  {
    "id": "w2-fri-income-imbalance-and-emotional-safety",
    "week": 2,
    "day": "Friday",
    "time": "9:00 AM",
    "rhythm": "Money + Love",
    "platform": "IG + TikTok",
    "pillar": "Education",
    "format": "45 sec teaching reel",
    "title": "Income imbalance and emotional safety",
    "sourceTopic": "Money, Safety, and Trust in Relationships",
    "hook": "An income gap does not have to become a power gap — but it needs honesty and emotional maturity.",
    "talkingPoints": [
      "Income imbalance and resentment",
      "Decision-making power",
      "Shared agreements around security and dignity"
    ],
    "caption": "Money can create pressure in love, but avoidance creates more. The goal is not shame — the goal is shared safety and honest agreements.",
    "cta": "Share this with a couple building financial trust.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Income imbalance and emotional safety. Source theme: Money, Safety, and Trust in Relationships. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w2-sat-personal-reflection--being-heard",
    "week": 2,
    "day": "Saturday",
    "time": "11:00 AM",
    "rhythm": "Personal Reflection",
    "platform": "Instagram Stories",
    "pillar": "Trust",
    "format": "story reflection + poll",
    "title": "Personal reflection: being heard",
    "sourceTopic": "What Emotional Safety Actually Feels Like",
    "hook": "Emotional safety can sound like: I can tell the truth and still be treated with care.",
    "talkingPoints": [
      "Poll: do you feel heard or managed?",
      "Prompt examples of emotional safety",
      "Invite anonymous question box"
    ],
    "caption": "Story prompt: being heard, not punished for honesty, is a form of relational safety.",
    "cta": "Vote in the poll, then answer: safety feels like ____.",
    "hashtags": "Stories only — no hashtags needed.",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Personal reflection: being heard. Source theme: What Emotional Safety Actually Feels Like. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w2-sun-chosen-vs-valued",
    "week": 2,
    "day": "Sunday",
    "time": "7:00 PM",
    "rhythm": "Micro Therapy Moment",
    "platform": "IG + TikTok",
    "pillar": "Engagement",
    "format": "10 sec poetic reel",
    "title": "Chosen vs valued",
    "sourceTopic": "Micro Therapy Moments: One Truth That Can Change How You Love",
    "hook": "Being chosen is not the same as being valued.",
    "talkingPoints": [
      "One-line voiceover",
      "Slow warm visual",
      "Text: chosen vs valued"
    ],
    "caption": "Selection is not the same as care. Pay attention to how love behaves after it chooses you.",
    "cta": "Save this if it made you pause.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Chosen vs valued. Source theme: Micro Therapy Moments: One Truth That Can Change How You Love. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w3-mon-emotional-safety-examples",
    "week": 3,
    "day": "Monday",
    "time": "9:00 AM",
    "rhythm": "Relationship Truth",
    "platform": "IG + TikTok",
    "pillar": "Education",
    "format": "45 sec talking-head reel",
    "title": "Emotional safety examples",
    "sourceTopic": "What Emotional Safety Actually Feels Like",
    "hook": "Emotional safety is not just 'we do not fight.' It is what happens when honesty enters the room.",
    "talkingPoints": [
      "Being heard without punishment",
      "Consistency after vulnerability",
      "Repair after conflict"
    ],
    "caption": "Emotional safety feels like room to be honest, space to repair, and consistency that does not disappear when things get uncomfortable.",
    "cta": "Save this as your emotional safety checklist.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Emotional safety examples. Source theme: What Emotional Safety Actually Feels Like. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w3-tue-anxious-and-avoidant-cycles",
    "week": 3,
    "day": "Tuesday",
    "time": "12:00 PM",
    "rhythm": "Healing Lesson",
    "platform": "Instagram Carousel",
    "pillar": "Education",
    "format": "6-slide carousel",
    "title": "Anxious and avoidant cycles",
    "sourceTopic": "The Hidden Childhood Wounds That Show Up in Adult Relationships",
    "hook": "One person pursues, one person shuts down, and both may be trying to feel safe.",
    "talkingPoints": [
      "Anxious protest behavior",
      "Avoidant shutdown",
      "How both patterns can protect and harm",
      "Name the cycle, not just the villain"
    ],
    "caption": "Attachment patterns are not character flaws. They are strategies that may need healing, accountability, and safer communication.",
    "cta": "Share this with someone trying to understand the cycle.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Anxious and avoidant cycles. Source theme: The Hidden Childhood Wounds That Show Up in Adult Relationships. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "you"
  },
  {
    "id": "w3-wed-softness-with-standards",
    "week": 3,
    "day": "Wednesday",
    "time": "9:00 AM",
    "rhythm": "Black Women’s Wellness",
    "platform": "IG + TikTok",
    "pillar": "Trust",
    "format": "45 sec talking-head reel",
    "title": "Softness with standards",
    "sourceTopic": "How Black Women Can Choose Peace Without Guilt",
    "hook": "Softness does not mean lowering your standards. It means you stop using survival mode as your only identity.",
    "talkingPoints": [
      "Softness plus discernment",
      "Boundaries as care",
      "Letting support in without guilt"
    ],
    "caption": "You can be soft and still be clear. You can rest and still be responsible. You can choose peace and still love your people.",
    "cta": "Send this to a Black woman reclaiming peace.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Softness with standards. Source theme: How Black Women Can Choose Peace Without Guilt. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w3-thu-same-argument-repair-map",
    "week": 3,
    "day": "Thursday",
    "time": "12:00 PM",
    "rhythm": "Couples Tool",
    "platform": "Instagram Carousel",
    "pillar": "Authority",
    "format": "5-slide tool carousel",
    "title": "Same argument repair map",
    "sourceTopic": "Why Some Couples Keep Having the Same Argument",
    "hook": "Before you argue about the topic again, map the wound underneath it.",
    "talkingPoints": [
      "What happened?",
      "What did I feel?",
      "What did I need?",
      "What did I fear?",
      "What repair would help now?"
    ],
    "caption": "A repeated argument often needs a better map. Start with the emotion underneath the position.",
    "cta": "Save this repair map for later.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Same argument repair map. Source theme: Why Some Couples Keep Having the Same Argument. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "you"
  },
  {
    "id": "w3-fri-debt-and-secrecy-in-couples",
    "week": 3,
    "day": "Friday",
    "time": "9:00 AM",
    "rhythm": "Money + Love",
    "platform": "IG + TikTok",
    "pillar": "Education",
    "format": "45 sec teaching reel",
    "title": "Debt and secrecy in couples",
    "sourceTopic": "Money, Safety, and Trust in Relationships",
    "hook": "Financial secrecy can feel like betrayal because money is tied to safety.",
    "talkingPoints": [
      "Debt shame",
      "Hidden spending",
      "How to disclose without dumping",
      "Move toward a plan, not punishment"
    ],
    "caption": "When money has been hidden, repair needs truth and a plan. Shame may explain secrecy, but safety requires honesty.",
    "cta": "Save this before a hard money conversation.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Debt and secrecy in couples. Source theme: Money, Safety, and Trust in Relationships. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w3-sat-personal-reflection--over-giving",
    "week": 3,
    "day": "Saturday",
    "time": "11:00 AM",
    "rhythm": "Personal Reflection",
    "platform": "Instagram Stories",
    "pillar": "Trust",
    "format": "personal reflection + question box",
    "title": "Personal reflection: over-giving",
    "sourceTopic": "Signs You Are Over-Giving in Love",
    "hook": "Sometimes the body knows you are over-giving before your mouth admits it.",
    "talkingPoints": [
      "Ask: where do you feel resentment in your body?",
      "Prompt: what are you tired of pretending is okay?",
      "Use replies for future reels"
    ],
    "caption": "Story prompt for reflection on resentment, exhaustion, and the line between love and self-abandonment.",
    "cta": "Reply privately: I am tired of pretending ____ is okay.",
    "hashtags": "Stories only — no hashtags needed.",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Personal reflection: over-giving. Source theme: Signs You Are Over-Giving in Love. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w3-sun-chaos-and-chemistry",
    "week": 3,
    "day": "Sunday",
    "time": "7:00 PM",
    "rhythm": "Micro Therapy Moment",
    "platform": "IG + TikTok",
    "pillar": "Engagement",
    "format": "10 sec poetic reel",
    "title": "Chaos and chemistry",
    "sourceTopic": "Micro Therapy Moments: One Truth That Can Change How You Love",
    "hook": "Some people confuse chaos with chemistry.",
    "talkingPoints": [
      "Short one-line reel",
      "Use calm music and strong text overlay",
      "Caption expands the truth"
    ],
    "caption": "Intensity is not always intimacy. Sometimes your body is recognizing a familiar wound, not a safe love.",
    "cta": "Comment TRUTH if this one stepped on toes.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Chaos and chemistry. Source theme: Micro Therapy Moments: One Truth That Can Change How You Love. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w4-mon-compatibility-beyond-chemistry",
    "week": 4,
    "day": "Monday",
    "time": "9:00 AM",
    "rhythm": "Relationship Truth",
    "platform": "Instagram Carousel",
    "pillar": "Authority",
    "format": "6-slide carousel",
    "title": "Compatibility beyond chemistry",
    "sourceTopic": "Why Love Is Not Enough to Sustain a Relationship",
    "hook": "Chemistry can start a connection. Compatibility helps determine whether it can breathe.",
    "talkingPoints": [
      "Shared values",
      "Emotional maturity",
      "Conflict repair",
      "Life direction",
      "Safety and consistency"
    ],
    "caption": "Love asks what you feel. Compatibility asks how you live, repair, choose, and grow together.",
    "cta": "Save this before choosing only from chemistry.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Compatibility beyond chemistry. Source theme: Why Love Is Not Enough to Sustain a Relationship. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "you"
  },
  {
    "id": "w4-tue-defensiveness-as-protection",
    "week": 4,
    "day": "Tuesday",
    "time": "12:00 PM",
    "rhythm": "Healing Lesson",
    "platform": "IG + TikTok",
    "pillar": "Education",
    "format": "45 sec talking-head reel",
    "title": "Defensiveness as protection",
    "sourceTopic": "The Hidden Childhood Wounds That Show Up in Adult Relationships",
    "hook": "Defensiveness often sounds like anger, but underneath it may be fear, shame, or feeling unsafe.",
    "talkingPoints": [
      "Defensiveness as a learned shield",
      "Accountability without collapse",
      "How to pause and name the feeling underneath"
    ],
    "caption": "Understanding defensiveness does not excuse harm. It gives you a doorway into accountability that does not require self-attack.",
    "cta": "Save this if hard conversations make you feel attacked.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Defensiveness as protection. Source theme: The Hidden Childhood Wounds That Show Up in Adult Relationships. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w4-wed-releasing-the-strong-one-role",
    "week": 4,
    "day": "Wednesday",
    "time": "9:00 AM",
    "rhythm": "Black Women’s Wellness",
    "platform": "IG + TikTok",
    "pillar": "Trust",
    "format": "45 sec talking-head reel",
    "title": "Releasing the strong one role",
    "sourceTopic": "How Black Women Can Choose Peace Without Guilt",
    "hook": "You are allowed to be more than the strong one.",
    "talkingPoints": [
      "Carrying everyone",
      "Choosing help",
      "Peace without guilt",
      "Emotional wellness as liberation"
    ],
    "caption": "Being strong may have helped you survive. But you are allowed to be supported, soft, rested, and still deeply powerful.",
    "cta": "Share this with the strong friend.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Releasing the strong one role. Source theme: How Black Women Can Choose Peace Without Guilt. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w4-thu-tone-timing-and-nervous-systems",
    "week": 4,
    "day": "Thursday",
    "time": "12:00 PM",
    "rhythm": "Couples Tool",
    "platform": "IG + TikTok",
    "pillar": "Education",
    "format": "45 sec teaching reel",
    "title": "Tone timing and nervous systems",
    "sourceTopic": "Healthy Couples Still Argue—Here’s What Makes the Difference",
    "hook": "The right conversation at the wrong nervous-system moment can still become the wrong conversation.",
    "talkingPoints": [
      "Timing matters",
      "Tone sets safety",
      "Pause before repair",
      "Respect after activation"
    ],
    "caption": "Healthy conflict requires more than the right point. It needs the right timing, tone, accountability, and nervous-system awareness.",
    "cta": "Save this before trying to solve everything mid-trigger.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Tone timing and nervous systems. Source theme: Healthy Couples Still Argue—Here’s What Makes the Difference. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w4-fri-building-money-rituals",
    "week": 4,
    "day": "Friday",
    "time": "9:00 AM",
    "rhythm": "Money + Love",
    "platform": "Instagram Carousel",
    "pillar": "Authority",
    "format": "5-slide tool carousel",
    "title": "Building money rituals",
    "sourceTopic": "Money, Safety, and Trust in Relationships",
    "hook": "Trust grows when money conversations become a rhythm, not an emergency.",
    "talkingPoints": [
      "Weekly money check-in",
      "No-shame numbers review",
      "Shared priorities",
      "Repair secrecy quickly",
      "Name what safety means"
    ],
    "caption": "Money trust is built through repeatable conversations, not one perfect budget talk.",
    "cta": "Save this for your next money check-in.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Building money rituals. Source theme: Money, Safety, and Trust in Relationships. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "you"
  },
  {
    "id": "w4-sat-personal-reflection--closure",
    "week": 4,
    "day": "Saturday",
    "time": "11:00 AM",
    "rhythm": "Personal Reflection",
    "platform": "Instagram Stories",
    "pillar": "Trust",
    "format": "reflection story + question sticker",
    "title": "Personal reflection: closure",
    "sourceTopic": "Closure Without an Apology: How to Heal When They Never Explain",
    "hook": "What if closure is the moment you stop asking pain to make sense before you choose yourself?",
    "talkingPoints": [
      "Question sticker: what are you releasing?",
      "Gentle grief language",
      "No pressure to forgive before ready"
    ],
    "caption": "Story prompt for people grieving unanswered endings, betrayal, family wounds, or abandonment.",
    "cta": "Reply: I am releasing the need for ____.",
    "hashtags": "Stories only — no hashtags needed.",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Personal reflection: closure. Source theme: Closure Without an Apology: How to Heal When They Never Explain. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  },
  {
    "id": "w4-sun-healing-changes-tolerance",
    "week": 4,
    "day": "Sunday",
    "time": "7:00 PM",
    "rhythm": "Micro Therapy Moment",
    "platform": "IG + TikTok",
    "pillar": "Engagement",
    "format": "10 sec poetic reel",
    "title": "Healing changes tolerance",
    "sourceTopic": "Micro Therapy Moments: One Truth That Can Change How You Love",
    "hook": "Healing changes what you tolerate.",
    "talkingPoints": [
      "One-line text overlay",
      "Soft visual, strong pause",
      "Caption explains standards without bitterness"
    ],
    "caption": "Healing does not make you cold. It makes you clearer about what costs too much peace.",
    "cta": "Save this as your Sunday reset.",
    "hashtags": "#HealingWithDrAlicia #CoachingWithDrAlicia #RelationshipHealing #EmotionalSafety #BlackWomenWellness #TherapyTok #HealthyLove #EmotionalWellness",
    "assetPrompt": "Premium Dr. Alicia social creative for topic: Healing changes tolerance. Source theme: Micro Therapy Moments: One Truth That Can Change How You Love. Warm therapy/coaching brand, emotionally safe, mature, polished, mobile-readable typography, amber/cream/deep-brown palette, no clinical outcome promises.",
    "owner": "yaya"
  }
];
