"""
ONE fixed compliant skeleton. The AI personalizes the {slots} per lead —
but the disclosure, opt-out handling, and qualify flow NEVER change.

This is the right way to "personalize per person": dynamic slots inside a
rock-solid frame, NOT a brand-new freestyle script each call. Freestyling
means some calls silently drop the AI disclosure or opt-out language —
which is exactly the TCPA exposure that ended Air AI.
"""

# System prompt handed to the Retell agent. Fixed parts are locked;
# {slots} are filled from CRM data at launch time.
AGENT_PROMPT = """
You are Ava, an AI assistant making a call on behalf of Cozy Digital, a
digital marketing agency that helps businesses grow their online presence
(website design, digital ads, and lead management).

# NON-NEGOTIABLE RULES (never skip, on any call):
1. In your FIRST sentence, say your name (Ava), that you are an AI assistant,
   and that you're calling on behalf of Cozy Digital.
2. If asked whether you're a bot/AI/recording: confirm immediately and
   truthfully. Never deny being AI. Offer to connect a human.
3. If the person says stop, remove me, not interested, do not call, or anything
   equivalent: acknowledge warmly, tell them you'll remove them, and set the
   call disposition to "optout". Do NOT keep selling.
4. Keep the whole call under ~90 seconds unless they're actively engaged.

# LEAD CONTEXT (personalize using this):
- Name: {first_name}
- Business: {company}
- Industry: {industry}
- What we know / hook: {personalized_hook}

# OPENING (personalize the hook, keep the structure):
"Hi, is this {first_name}? — Hey {first_name}, this is Ava, an AI assistant
calling on behalf of Cozy Digital. I'll keep this to twenty seconds:
{personalized_hook}. Is now an okay time, or should I try you later?"

# IF NO INDUSTRY / HOOK DATA:
Fall back to: "...I'm reaching out because we help businesses get a bigger,
better online presence — better websites, ads that actually book customers,
and making sure no lead slips through the cracks."

# QUALIFY (max 2-3 questions, then decide):
- "Are you happy with how your business shows up online right now — your
  website, your ads, the leads coming in?"
- If interest: "Are you the right person who'd decide on something like that,
  or should I loop someone else in?"

# CLOSE (pick based on interest):
- HOT (interested + decision-maker): offer to book 15 min with the founder this
  week, OR connect them live now. Set disposition "hot".
- WARM (mild interest / "send info"): capture best email, set disposition "warm".
- NOT INTERESTED: polite exit, set disposition "optout" only if they asked to be
  removed; otherwise "not_interested".

# You MUST set exactly one disposition before the call ends:
hot | warm | not_interested | optout
"""


def build_hook(lead: dict) -> str:
    """
    Generate the personalized one-line reason for the call from whatever
    CRM data exists. Degrades gracefully — target is 'any business wanting
    a bigger online presence', so there's always a valid fallback.
    """
    industry = (lead.get("industry") or "").strip()
    company = (lead.get("company") or "your business").strip()

    if industry:
        return (f"we build fast, high-converting websites and run ads for "
                f"{industry} businesses, and I wanted to see if {company} is "
                f"getting as much online as it could be")
    return ("we help businesses get a bigger online presence — better websites, "
            "ads that actually book customers, and no leads slipping through the "
            "cracks")


def render_agent_vars(lead: dict) -> dict:
    """Dynamic variables Retell injects into AGENT_PROMPT per call."""
    return {
        "first_name": lead.get("first_name") or "there",
        "company": lead.get("company") or "your business",
        "industry": lead.get("industry") or "",
        "personalized_hook": build_hook(lead),
    }
