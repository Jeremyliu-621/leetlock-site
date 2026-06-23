// Blog post bodies, keyed by slug. The BlogArticle shell renders the title,
// answer-first lead, CTA, and related links — these components supply just the
// prose (wrapped in `.prose` by the shell). Authored answer-first with
// question-shaped headings; see research/02 for the template.
//
// Internal-linking rule (research/04): every post links to the homepage with a
// keyword-rich anchor and to ≥2 siblings.

import type { ReactNode } from 'react';

// Keyword-rich homepage link reused across posts.
function Home({ children }: { children: ReactNode }) {
  return <a href="/">{children}</a>;
}

// ── best-website-blocker-for-programmers ────────────────────────────────────

function BestBlocker() {
  return (
    <>
      <h2>What makes a website blocker good for a programmer?</h2>
      <p>
        A blocker is good for a programmer when its <strong>cost to unlock</strong>{' '}
        is both real and productive. Two properties decide everything:
      </p>
      <ul>
        <li>
          <strong>You can’t trivially bypass it.</strong> If a single click or a 5-second
          countdown gets you in, the blocker adds no real cost and you’ll route around
          it on the first dull moment.
        </li>
        <li>
          <strong>The toll produces something you wanted anyway.</strong> A timer you wait
          out is pure friction. A coding problem you solve is friction <em>and</em>{' '}
          interview practice — the time isn’t lost.
        </li>
      </ul>
      <p>
        Everything else — themes, scheduling, sync — is convenience. These two are the
        substance, and most blockers nail at most one of them.
      </p>

      <h2>How to set up a blocker that fits how you work</h2>
      <p>Whatever tool you choose, the setup is the same shape:</p>
      <ol>
        <li>
          <strong>Block the five sites that actually eat your day</strong>, not twenty you
          rarely open. For most developers that’s YouTube, Reddit, X, Instagram, and
          TikTok. A short, honest list is one you’ll keep.
        </li>
        <li>
          <strong>Set the unlock cost high enough to feel, low enough to pay.</strong> Ten
          minutes of access per solved problem is a good default — long enough for a real
          break, short enough that you notice the price.
        </li>
        <li>
          <strong>Make bypassing annoying on purpose.</strong> An optional settings
          password or an accountability-partner code turns “disable for a sec” from a
          reflex into a decision.
        </li>
        <li>
          <strong>Match the toll to your goal.</strong> If you’re interviewing, set the
          problem filter to the list you’re grinding — Blind 75 or NeetCode 150 — so every
          unlock is on-target.
        </li>
      </ol>

      <h2>How LeetMeow compares to Freedom, Cold Turkey, and StayFocusd</h2>
      <p>
        The big blockers are good at <em>walls</em>. None of them turn the wall into
        practice:
      </p>
      <ul>
        <li>
          <strong>Freedom</strong> — cross-device and polished, but paid, and the unlock is
          just “wait until your session ends.”
        </li>
        <li>
          <strong>Cold Turkey</strong> — the strictest, hardest-to-bypass option. Great if
          your only goal is a hard wall; the blocked time is still dead time.
        </li>
        <li>
          <strong>StayFocusd</strong> — the closest free Chrome competitor, built on time
          limits. No practice mechanic.
        </li>
        <li>
          <strong><Home>LeetMeow</Home></strong> — free and open source, and the toll is a
          coding problem in a real in-browser editor. You still get the break; the time it
          costs turns into reps. It runs entirely on your device, with no account and no
          tracking.
        </li>
      </ul>
      <p>
        Pick Cold Turkey if you want a vault you can’t open. Pick LeetMeow if you want the
        time you spend getting in to count toward your next interview.
      </p>

      <h2>Should you block at the OS level or in the browser?</h2>
      <p>
        Block in the browser if your distractions live in the browser — which, for most
        programmers, they do. OS-level blockers (Cold Turkey, DigitalZen) cover every app
        and are harder to dodge, but they’re heavier to run and overkill if YouTube-in-a-tab
        is the whole problem. Start in the browser; escalate to OS-level only if you catch
        yourself opening a second browser to cheat.
      </p>

      <h2>Common questions</h2>
      <h3>What’s the best free website blocker for developers?</h3>
      <p>
        StayFocusd and LeechBlock NG are the standard free time-limit blockers. If you want
        the blocked time to double as coding practice, <Home>LeetMeow</Home> is free and
        open source and gates each site behind a problem instead of a timer.
      </p>
      <h3>Do strict blockers actually change behavior?</h3>
      <p>
        Only if you can’t cheaply bypass them — that’s the core of the{' '}
        <a href="/blog/do-website-blockers-work">friction model</a>. Strictness helps;
        a meaningful toll helps more.
      </p>
      <h3>How do I make the habit stick once it’s set up?</h3>
      <p>
        Attach it to something you already do daily. See{' '}
        <a href="/blog/daily-leetcode-habit">how to build a daily LeetCode habit that sticks</a>.
      </p>
    </>
  );
}

// ── daily-leetcode-habit ────────────────────────────────────────────────────

function DailyLeetcode() {
  return (
    <>
      <h2>Why daily LeetCode habits usually fail</h2>
      <p>
        They fail because they run on <strong>motivation</strong>, and motivation is a tide —
        it goes out exactly when you need it. “I’ll do an hour of LeetCode tonight” depends
        on you feeling like it after a full day. Most nights you won’t, and a missed night
        becomes a missed week.
      </p>
      <p>
        The fix isn’t more discipline. It’s to stop depending on a decision you have to make
        fresh every day and instead bolt the habit onto something automatic.
      </p>

      <h2>Attach the problem to a trigger you already have</h2>
      <p>
        The most reliable habits are <strong>cued</strong> by an existing behavior. You
        already open a distracting site a dozen times a day without thinking. That reflex is
        a perfect trigger: put one problem in front of it.
      </p>
      <blockquote>
        One problem a day beats ten problems once a week. Consistency compounds; cramming
        doesn’t.
      </blockquote>
      <p>
        This is the whole idea behind <Home>earning your distractions with LeetMeow</Home>:
        the next time you reach for YouTube, a problem appears first. You weren’t going to
        skip the YouTube break — so the problem rides along for free.
      </p>

      <h2>How to build the habit, step by step</h2>
      <ol>
        <li>
          <strong>Pick one list and commit to it.</strong> Blind 75 if you’re starting or
          short on time; NeetCode 150 if you want broader coverage. Don’t problem-hop.
        </li>
        <li>
          <strong>Set a floor, not a ceiling.</strong> The goal is <em>one</em> problem a
          day. One is small enough that “I’m too tired” stops being an excuse. On good days
          you’ll do more; the floor is what protects the streak.
        </li>
        <li>
          <strong>Cue it off an existing trigger.</strong> Tie the problem to the first time
          you open a distracting site each day, so you never have to remember to start.
        </li>
        <li>
          <strong>Make the streak visible.</strong> A streak you can see is a streak you
          don’t want to break. Tracking solves and time invested turns the abstract into a
          number you protect.
        </li>
        <li>
          <strong>Review, don’t just grind.</strong> After solving, skim the optimal
          approach even if you passed. Reps without review plateau fast.
        </li>
      </ol>

      <h2>How many problems a day is enough?</h2>
      <p>
        One, if you’re consistent. A single problem solved every day for a month is 30
        problems and, more importantly, 30 unbroken days of the habit. Two to three a day is
        a strong pace if you’re actively interviewing. Beyond that you’re usually trading
        retention for volume — better to solve fewer and actually understand them.
      </p>

      <h2>What to do when you miss a day</h2>
      <p>
        Never miss twice. One missed day is an accident; two is the start of a new (worse)
        habit. Don’t try to “make up” five problems to punish yourself — just do one the next
        day and the streak is alive again. The rule that keeps habits alive isn’t perfection,
        it’s a fast return.
      </p>

      <h2>Common questions</h2>
      <h3>Is it better to do LeetCode daily or in long weekend sessions?</h3>
      <p>
        Daily. Spaced, frequent practice beats massed cramming for retention, and a daily cue
        is far easier to sustain than a recurring multi-hour block you have to defend against
        your whole weekend.
      </p>
      <h3>How do I stop getting distracted mid-session?</h3>
      <p>
        Remove the distraction’s availability while you work — see{' '}
        <a href="/blog/how-to-stop-doomscrolling">how to stop doomscrolling</a> — or gate it
        behind the very problem you’re supposed to be doing.
      </p>
      <h3>What’s the best tool for a daily habit like this?</h3>
      <p>
        Any blocker can hold the wall; the trick is the cue. A{' '}
        <a href="/blog/best-website-blocker-for-programmers">blocker built for programmers</a>{' '}
        that makes the unlock a problem turns your distraction reflex into the daily trigger.
      </p>
    </>
  );
}

// ── how-to-stop-doomscrolling ───────────────────────────────────────────────

function StopDoomscrolling() {
  return (
    <>
      <h2>Why you can’t just will yourself to stop</h2>
      <p>
        Doomscrolling isn’t a character flaw — it’s the predictable output of a system
        engineered to defeat your willpower. Infinite scroll removes every natural stopping
        point, and a variable-reward feed (you never know if the next post is the good one)
        is the most habit-forming schedule known. You’re not weak; you’re outmatched by
        people who do this for a living.
      </p>
      <p>
        That’s the key reframe: if the problem is environmental, the solution has to be
        environmental too. “Try harder next time” loses to an algorithm every time.
      </p>

      <h2>The two-part fix: friction plus a reward</h2>
      <p>
        You stop doomscrolling by making the feed <strong>harder to reach</strong> and giving
        yourself a <strong>reason to get past the gate</strong> that isn’t the feed itself.
        Friction alone breeds resentment and workarounds. Friction with a reward changes the
        deal: getting in now costs a small effort that leaves you better off.
      </p>

      <h2>Tactics that actually work</h2>
      <ul>
        <li>
          <strong>Add a gate in front of the feed.</strong> Even a few seconds of required
          effort breaks the autopilot tap. The bigger the gate, the more the habit decays.
        </li>
        <li>
          <strong>Kill the infinite scroll, not just the app.</strong> Log out, remove
          shortcuts, use a blocker that intercepts the URL so muscle memory hits a wall.
        </li>
        <li>
          <strong>Make the alternative concrete.</strong> “Don’t scroll” is a vacuum.
          “Solve one problem, then scroll” gives the urge somewhere to go.
        </li>
        <li>
          <strong>Schedule the scroll instead of banning it.</strong> A planned window
          removes the all-or-nothing guilt that makes bans collapse.
        </li>
        <li>
          <strong>Track the win.</strong> Seeing a streak of focused days is its own small
          reward loop — pointed in the right direction this time.
        </li>
      </ul>

      <h2>For developers: make the scroll cost a problem</h2>
      <p>
        If you write code, you have a uniquely good toll available: a coding problem. Gate the
        feed behind one, and the few minutes the gate costs become interview reps instead of
        dead friction. That’s exactly the bet behind{' '}
        <Home>earning your distractions with LeetMeow</Home> — the break still happens, but the
        price of admission makes you slightly better at your job.
      </p>
      <p>
        This works because it respects the urge instead of fighting it. You’re not promising
        never to scroll; you’re routing the impulse through one small, useful act first. For
        why that beats a plain wall, see{' '}
        <a href="/blog/do-website-blockers-work">the friction model</a>.
      </p>

      <h2>Common questions</h2>
      <h3>How do I stop doomscrolling at night?</h3>
      <p>
        Make the feed physically harder to open at night specifically: log out before bed,
        charge the phone in another room, and put a blocker on the desktop browser so the late
        reflex meets a gate instead of the feed.
      </p>
      <h3>Why do I doomscroll even when I’m not enjoying it?</h3>
      <p>
        Because the behavior is driven by anticipation, not enjoyment. The variable reward
        keeps you searching for a hit that rarely comes — which is why removing availability
        works better than trying to “enjoy it less.”
      </p>
      <h3>Are website blockers enough to stop it?</h3>
      <p>
        Only the ones with a real cost to bypass. A blocker you disable in two clicks won’t
        survive a boring afternoon — <a href="/blog/do-website-blockers-work">here’s why</a>.
      </p>
    </>
  );
}

// ── do-website-blockers-work ────────────────────────────────────────────────

function BlockersWork() {
  return (
    <>
      <h2>The short answer</h2>
      <p>
        Yes — but only in proportion to how much it costs to get past them. A blocker doesn’t
        change behavior by force; it changes behavior by making the distraction more expensive
        than it’s worth in the moment. Get that price wrong and the blocker is theater.
      </p>

      <h2>The friction model</h2>
      <p>
        Every time you reach for a distraction, your brain runs a fast, unconscious cost-benefit
        check: how much effort to get the reward? A blocker works by raising the{' '}
        <strong>effort</strong> side of that equation. When the effort to reach YouTube exceeds
        the pull of YouTube right now, you don’t go. When it doesn’t, you do — every time.
      </p>
      <blockquote>
        A blocker is only as strong as the cost of bypassing it.
      </blockquote>

      <h2>Why most website blockers fail</h2>
      <ul>
        <li>
          <strong>The off switch is too close.</strong> If disabling takes one click, the
          “cost” you added is one click. That doesn’t outweigh a craving.
        </li>
        <li>
          <strong>The toll is waitable.</strong> A 5-second countdown or a daily timer teaches
          you to wait, not to stop. You just tab away and come back.
        </li>
        <li>
          <strong>All-or-nothing bans collapse.</strong> Total blocks create a pressure that
          eventually breaks in one big relapse, taking the whole system with it.
        </li>
        <li>
          <strong>The friction is pure loss.</strong> When the gate gives you nothing back,
          you resent it, and resentment is what motivates the workaround.
        </li>
      </ul>

      <h2>What a blocker has to do to actually work</h2>
      <ol>
        <li>
          <strong>Make bypassing cost something real.</strong> A password you set, a partner
          code, a non-trivial task — anything that turns “disable it” from a reflex into a
          conscious choice.
        </li>
        <li>
          <strong>Charge a toll you can’t simply wait out.</strong> Effort beats time. Waiting
          is passive; effort makes you decide whether the distraction is worth it.
        </li>
        <li>
          <strong>Allow access, don’t forbid it.</strong> A payable price is sustainable; a
          locked vault invites a jailbreak. Let people in — just make them pay.
        </li>
      </ol>

      <h2>The productive-toll alternative</h2>
      <p>
        The strongest version of the friction model makes the toll <em>useful</em>. If getting
        into YouTube costs one coding problem, the price is high enough to make you pause and
        productive enough that paying it isn’t a waste. That’s the design behind{' '}
        <Home>LeetMeow</Home>: solve a problem, earn timed access, and the friction you added
        comes back to you as practice instead of vanishing into a countdown.
      </p>
      <p>
        It’s the same model that beats doomscrolling — see{' '}
        <a href="/blog/how-to-stop-doomscrolling">the developer’s field guide</a> — and the
        same reason a <a href="/blog/earn-your-screen-time">screen-time toll</a> outperforms a
        guilt-based ban.
      </p>

      <h2>Common questions</h2>
      <h3>Do website blockers really work, or are they a placebo?</h3>
      <p>
        They work when bypassing them is genuinely costly and fail when it isn’t. The variable
        isn’t the brand — it’s the size of the toll relative to how easily you can remove it.
      </p>
      <h3>What’s the most effective type of blocker?</h3>
      <p>
        One that makes you do something — solve a task, enter a partner-held password — rather
        than wait out a timer. Active cost changes behavior; passive delay trains patience.
      </p>
      <h3>Which blocker should a programmer use?</h3>
      <p>
        See <a href="/blog/best-website-blocker-for-programmers">the best website blocker setup
        for programmers</a> for a concrete walkthrough.
      </p>
    </>
  );
}

// ── earn-your-screen-time ───────────────────────────────────────────────────

function EarnScreenTime() {
  return (
    <>
      <h2>The reframe: tax your distractions, don’t ban them</h2>
      <p>
        Bans fight the urge; taxes redirect it. Telling yourself “no more YouTube” sets up a
        battle you’ll eventually lose in one dramatic relapse. Putting a <strong>price</strong>{' '}
        on YouTube — one coding problem per visit — keeps the urge legal but makes it pay its
        way. You still take the break; you just fund it with effort that leaves you better off.
      </p>
      <p>
        The shift is from <em>elimination</em> to <em>exchange</em>. Elimination is fragile.
        An exchange you can actually afford is sustainable, because it never asks you to white-
        knuckle a craving to zero.
      </p>

      <h2>Why deliberate practice is the right toll</h2>
      <p>
        Not all tolls are equal. A countdown timer is a tax you pay to no one — the time
        evaporates. A coding problem is a tax that <strong>funds your own skill</strong>. The
        same ten minutes that would have been pure scrolling become a rep of the exact kind of
        problem that shows up in interviews.
      </p>
      <blockquote>
        What if every break you took made you a slightly better engineer?
      </blockquote>
      <p>
        Done daily, this is real <a href="/blog/daily-leetcode-habit">deliberate practice</a>:
        small, repeated, slightly-effortful reps with feedback. The genius is that it
        piggybacks on a behavior you were going to do anyway, so it costs you almost no extra
        willpower.
      </p>

      <h2>How it works in practice</h2>
      <ol>
        <li>
          <strong>Choose what to tax.</strong> Put your real time-sinks — YouTube, Reddit, X,
          Instagram, TikTok — behind the gate. Leave the rest of the web alone.
        </li>
        <li>
          <strong>Set the exchange rate.</strong> One solved problem buys ten minutes of
          access. Long enough to be a real break, priced enough to make you mean it.
        </li>
        <li>
          <strong>Aim the practice.</strong> Filter problems to your goal — a curated list, a
          weak topic, debugging drills — so the toll compounds toward something specific.
        </li>
        <li>
          <strong>Let the streak accrue.</strong> Watch solves and time-invested add up. The
          breaks you used to feel guilty about are now a growing pile of practice.
        </li>
      </ol>
      <p>
        That’s the entire premise of <Home>LeetMeow</Home> — earn your distractions, one
        problem at a time, with everything running locally on your device.
      </p>

      <h2>Does turning every break into work backfire?</h2>
      <p>
        It can, if you make the toll punishing. The goal isn’t to abolish rest — it’s to make
        the <em>price of distraction</em> productive, not to grind yourself out. Keep problems
        bite-sized, keep the unlock generous enough to feel like a real break, and the system
        stays a fair exchange rather than a treadmill. If a break starts feeling like
        punishment, lower the difficulty, not the rest.
      </p>

      <h2>Common questions</h2>
      <h3>How do I earn screen time by coding?</h3>
      <p>
        Use a blocker that issues timed access in exchange for a solved problem. With
        LeetMeow, opening a blocked site shows a coding challenge; submit a correct solution
        and you get a timed unlock.
      </p>
      <h3>Isn’t this just gamified procrastination?</h3>
      <p>
        It’s the opposite: it makes procrastination <em>cost</em> practice instead of giving
        it away for free. You were going to take the break regardless — this routes it through
        something that builds a skill.
      </p>
      <h3>Why not just block everything?</h3>
      <p>
        Because total bans collapse — <a href="/blog/do-website-blockers-work">here’s the
        mechanism</a>. A payable, productive toll is the version that lasts.
      </p>
    </>
  );
}

export const POST_BODIES: Record<string, () => ReactNode> = {
  'best-website-blocker-for-programmers': BestBlocker,
  'daily-leetcode-habit': DailyLeetcode,
  'how-to-stop-doomscrolling': StopDoomscrolling,
  'do-website-blockers-work': BlockersWork,
  'earn-your-screen-time': EarnScreenTime,
};
