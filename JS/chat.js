/**
 * WaveAway Therapy Chatbot
 * 
 * This file integrates the response engine and knowledge base into the WaveAway interface.
 */

// Import knowledge base
/**
 * WaveAway Therapy Chatbot with Voice Recognition
 * 
 * This file integrates the response engine and enhanced knowledge base 
 * into the WaveAway interface with speech recognition capabilities.
 */

// Enhanced knowledge base with expanded patterns and responses
const knowledgeBase = {
    // Greetings and introduction patterns
    greetings: {
        patterns: [
            "hello", "hi", "hey", "greetings", "good morning", "good afternoon", 
            "good evening", "howdy", "hiya", "what's up", "yo", "hello there", 
            "hi there", "how are you", "nice to meet you", "pleasure to meet you", 
            "good day", "evening", "morning", "afternoon", "how's it going", 
            "how are things", "how's life", "how have you been", "long time no see"
        ],
        responses: [
            "Thanks for staying with me. What would you like to talk about now?",
                "I'm still here for you—feel free to share whatever's on your mind.",
                "We can pick up right where we left off. What's been on your mind?",
                "I'm listening. Want to continue our conversation or start fresh?",
                "Whatever you're feeling, I'm here to support you. How are things right now?",
                "We can talk about anything you need. Just let me know where you want to go from here.",
                "I'm right here with you. Would you like to keep talking?",
                "Let's keep going. What's been coming up for you?",
                "I'm still by your side. What would be most helpful to talk about?",
                "You're not alone. What would you like to focus on now?"
        ]
    },
  
    // General feelings of sadness
    sadness: {
        patterns: [
            "sad", "unhappy", "feeling down", "depressed", "lonely", "heartbroken", 
            "grief", "miserable", "blue", "mourning", "bereavement", "missing them", 
            "gone forever", "memorial", "gloomy", "melancholy", "despondent", 
            "sorrowful", "downcast", "tearful", "weeping", "crying", "sobbing", 
            "feeling empty", "lost someone", "feeling lost", "heavy heart", "broken",
            "hurt inside", "aching heart", "emptiness", "void", "despairing", 
            "feels like there's no hope", "darkness", "can't see the light"
        ],
        responses: [
            "I'm sorry to hear you're feeling sad. Your feelings valid, and it's okay to feel this way sometimes. Would you like to share more about what's causing these feelings.",
            "I understand that sadness be overwhelming. Remember that you're not alone in these feelings, and they won't last forever. Is there something specific that triggered these emotions.",
            "It takes courage to acknowledge when you're feeling down. I'm here to listen without judgment. talking about it help lighten the weight you're carrying.",
            "Sadness a natural part of being human. It's like the weather - sometimes stormy, but it does change. Would you like to explore what might bring even a small ray of light right now.",
            "The heaviness of sadness can feel all-consuming. I'm here with you in this moment. Sometimes just being acknowledged in our pain can help us feel less alone.",
            "When we're sad, the world seem colorless. Your feelings are important and deserve space. Would you like to talk more about what's happening.",
            "Grief and sadness take their own time, and there's no 'right way' to feel. I'm here to support you through whatever you're experiencing.",
            "Sometimes sadness comes in waves, leaving us feeling unsteady. I'm here to be a steady presence as you navigate these emotions.",
            "In moments of sadness, being gentle with yourself important. What's one small way you could show yourself compassion right now."
        ]
    },
  
    anxiety: {
        patterns: [
            "anxious", "stressed", "worried", "panic", "overwhelmed", "nervous", 
            "fear", "stress", "pressure", "racing thoughts", "can't relax", 
            "on edge", "tense", "restless", "uneasy", "apprehensive", "dread", 
            "scared", "frightened", "terrified", "worried sick", "freaking out", 
            "heart racing", "trembling", "shaking", "sweating", "can't breathe", 
            "difficulty breathing", "chest tight", "stomach in knots", "jittery", 
            "can't sit still", "agitated", "frazzled", "burning out", "overthinking"
        ],
        responses: [
            "Let's take a deep breath together. Breathe in for 4 counts, hold for 2, and exhale for 6. If you're not feeling better you can talk about the problem, I'm here to listen.",
            "Stress be really challenging. Your feelings are valid, and you're showing strength by acknowledging them. Would it help to talk about the reason.",
            "When we're overwhelmed, our thoughts can race. Try grounding yourself by naming 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste.",
            "Anxiety can feel like being caught in a storm. Let's create a moment of shelter. What's happening in your body right now? Sometimes just noticing our physical sensations can help us feel more anchored.",
            "That feeling of overwhelm really challenging. Remember that your anxiety is not a sign of weakness, but a sign that you've been strong for too long. What do you need most right now.",
            "When anxiety hits, it feel all-consuming. Let's break it down together. What's one specific worry that's at the forefront right now.",
            "Your nervous system in a heightened state right now. That's not your fault, and there are ways to help it calm down. Would you like to try a simple grounding technique with me.",
            "Anxiety often makes us feel like we need to solve everything at once. Let's take a step back and focus on just this moment. What's one tiny thing that help you feel slightly more at ease.",
            "The physical sensations of anxiety can be really uncomfortable. Sometimes placing a hand on your heart and one on your stomach while taking slow breaths can help signal safety to your body.",
            "It's okay to feel anxious. Your feelings valid. Would you like to explore what might be triggering these feelings right now."
        ]
    },
  
    // Self-esteem and self-worth issues
    self_esteem: {
        patterns: [
            "hate myself", "not good enough", "failure", "worthless", "ugly", 
            "stupid", "can't do anything right", "useless", "inner critic", 
            "beat myself up", "harsh with myself", "self critic", "talk to myself", 
            "hard on myself", "self-critical", "negative self-talk", "judge myself",
            "no self confidence", "low self-esteem", "unlovable", "inadequate", 
            "unworthy", "incompetent", "not deserving", "imposter", "fake", 
            "everyone is better than me", "why try", "always mess up", "not smart enough",
            "not talented enough", "disappointing", "let everyone down", "not attractive",
            "look terrible", "body image", "ashamed of myself", "embarrassed by myself"
        ],
        responses: [
            "I hear that you're being very hard on yourself right now. Please know that your value isn't determined by your achievements or mistakes. You are worthy of kindness - especially from yourself.",
            "Those negative thoughts aren't facts, even though they feel very convincing. What would you say to a friend who was talking about themselves this way.",
            "It sounds like you're experiencing some difficult feelings about yourself. These feelings are real, but they don't define who you truly are. Your worth is inherent, not something you need to earn.",
            "Self-compassion means treating ourselves with the same kindness we'd offer a good friend. Our inner critic often believes that harshness motivates improvement, but research shows that self-compassion actually leads to greater growth and resilience.",
            "The way we speak to ourselves matters deeply. That inner critical voice be so painful to live with. What might happen if you approached yourself with the kindness you'd show to someone you love.",
            "Our brains wired to notice what's wrong - it's a survival mechanism. But that means we need to intentionally balance it by acknowledging our strengths too. What's one quality you value about yourself.",
            "That harsh inner voice often develops as a protection mechanism, but it ends up causing more harm than good. You deserve to be spoken to with dignity and respect, including by yourself.",
            "When we feel bad about ourselves, it can color everything we see. Just know that these thoughts are not the complete truth about who you are.",
            "The journey to self-acceptance is rarely linear. On difficult days, sometimes the most courageous thing we can do is simply speak to ourselves with basic kindness.",
            "Your worth isn't something that needs to be earned through achievements or validated by others. You have inherent value simply by being you."
        ]
    },
  
    // Gratitude and positive feelings
    gratitude: {
        patterns: [
            "happy", "good", "great", "wonderful", "blessed", "content", "joy", 
            "thank you", "thanks", "appreciate it", "grateful", "helped me", 
            "that helps", "thanks for listening", "thank you for your time", 
            "thanks so much", "practicing gratitude", "appreciate the good", 
            "counting blessings", "gratitude list", "feeling blessed", "focus on positives",
            "cheerful", "delighted", "thrilled", "elated", "excited", "pleased", "optimistic",
            "hopeful", "looking up", "on cloud nine", "over the moon", "feeling good",
            "positive outlook", "seeing the bright side", "appreciate life", "good things",
            "fortunate", "lucky", "privileged", "abundant", "feeling rich", "thankful"
        ],
        responses: [
            "It's wonderful to hear you're feeling positive! Recognizing these good moments is really important for our wellbeing. These positive emotions are worth savoring and celebrating.",
            "I'm glad I could be here for you. Remember that healing isn't linear, and every small step matters.",
            "Thank you for trusting me with your thoughts. Please know you can reach out anytime you need support.",
            "It's been my privilege to talk with you. Be gentle with yourself as you continue on your journey.",
            "Your gratitude practice is truly valuable work. By intentionally noticing and appreciating the good in your life, you're actually rewiring your brain to more naturally see the positive aspects of your experiences.",
            "I'm delighted to hear that positive tone! Moments of joy and gratitude are like little treasures worth collecting and revisiting when times are harder.",
            "That sense of appreciation be so nourishing. Is there a way you might anchor this feeling to revisit when you need it.",
            "Positive emotions help broaden our perspective and build our resources for more challenging times. Thank you for sharing this moment of light.",
            "It's wonderful that you're noticing what's going well. This kind of awareness builds resilience over time and helps create a more balanced perspective.",
            "I appreciate your positive energy! These moments of gratitude and contentment are just as important to acknowledge as the difficult ones."
        ]
    },
  
    // Sleep issues
    sleep: {
        patterns: [
            "can't sleep", "insomnia", "nightmares", "tired", "exhausted", "fatigue", 
            "sleep problems", "trouble sleeping", "restless sleep", "waking up", 
            "staying asleep", "falling asleep", "bad dreams", "night terrors", 
            "sleep disturbances", "tossing and turning", "sleep deprived", "chronic insomnia",
            "sleep hygiene", "jet lag", "sleep schedule", "circadian rhythm", 
            "sleep medication", "melatonin", "sleeping pills", "sleep apnea", 
            "snoring", "narcolepsy", "sleep paralysis", "night owl", "early bird",
            "sleep quality", "drowsy", "sleepy", "stay awake", "up all night"
        ],
        responses: [
            "Sleep difficulties can affect us deeply. Creating a calming bedtime routine might help - perhaps reading, gentle stretching, or listening to soothing sounds in the Relaxing Audio tab.",
            "I understand how frustrating sleep problems can be. Sometimes our minds are just too active. Writing down your thoughts before bed can help clear your mind. You can write it here, I'm here to help you anytime",
            "Sleep is so important for our mental health. Regular schedules, limiting screen time before bed, and making your sleeping space comfortable can all help.",
            "Struggling with sleep can be so challenging. Sometimes our bodies need consistent cues that it's time to wind down - like dimming lights an hour before bed or having a warm shower.",
            "Sleep issues can be really frustrating. Have you noticed any patterns with your sleep difficulties? Sometimes keeping a simple sleep diary can reveal helpful insights.",
            "The relationship between sleep and mental health is so connected. Poor sleep can worsen anxiety or low mood, which can then make sleep harder. Breaking this cycle often requires addressing both.",
            "Sleep problems can make everything else feel harder. Some find that limiting caffeine after noon and avoiding alcohol close to bedtime can make a difference.",
            "When our sleep is disrupted, it affects everything from mood to concentration. Creating a sleep sanctuary free of work materials and electronics can signal to your brain that it's a place of rest.",
            "Nightmares can be really distressing. Some find it helpful to 'rewrite' the ending of bad dreams while awake, visualizing a different, calmer outcome.",
            "Consistency can be key with sleep - trying to go to bed and wake up at similar times, even on weekends, helps regulate our body's natural clock."
        ]
    },
  
    // Work or school stress
    work_stress: {
        patterns: [
            "work stress", "job", "boss", "coworkers", "workplace", "school", 
            "study", "exam", "assignment", "deadline", "burnout", "burnt out", 
            "no energy", "can't keep going", "running on empty", "nothing left to give", 
            "depleted", "drained", "overworked", "overtime", "workload", "too much work",
            "work-life balance", "career stress", "office politics", "toxic workplace",
            "difficult colleague", "micromanagement", "performance review", "fired",
            "laid off", "unemployment", "job searching", "interview stress", "career path",
            "work anxiety", "sunday scaries", "monday blues", "working too hard",
            "competitive workplace", "impossible standards", "unrealistic expectations",
            "work pressure", "demanding job", "strict supervisor", "difficult customer"
        ],
        responses: [
            "Work and school pressures can be really intense. Breaking tasks into smaller steps and celebrating small victories can help, and if you like you can vent about it here, this is your safe space!",
            "It sounds like you're under a lot of pressure. Remember that your worth isn't defined by your productivity. Taking breaks actually helps us perform better in the long run.",
            "Balancing responsibilities can be overwhelming. Speaking about it would help you, I'm here to listen.",
            "Burnout is a real physical and emotional response to prolonged stress, not a personal failing. Your body and mind are sending important signals that need attention.",
            "When we're experiencing burnout, even small tasks can feel overwhelming. Scaling back expectations and adding more restorative activities becomes essential.",
            "Work stress can be particularly challenging because it affects such a significant part of our lives. Setting boundaries around work hours and communications can be an important step.",
            "The pressure to constantly perform at high levels is exhausting. Remember that sustainable productivity requires cycles of effort and rest.",
            "Academic and work pressures can sometimes make us feel like our value is tied to our output. But you are much more than what you produce or achieve.",
            "Toxic work environments can take a serious toll on our wellbeing. Your concerns about your workplace are valid.",
            "Finding balance between work demands and personal wellbeing an ongoing process. What's one small boundary you might set to protect your energy."
        ]
    },
  
    // Relationship issues
    relationships: {
        patterns: [
            "relationship", "partner", "spouse", "boyfriend", "girlfriend", "friend", 
            "family", "parents", "children", "argument", "fight", "breakup", "divorce",
            "separated", "dating", "single", "lonely", "alone", "betrayal", "cheating",
            "trust issues", "communication problems", "growing apart", "drifting apart",
            "toxic relationship", "abusive relationship", "controlling", "manipulative",
            "gaslighting", "codependent", "boundaries", "in-laws", "marriage problems", 
            "relationship advice", "commitment issues", "fear of abandonment", "jealousy",
            "possessive", "long distance", "miscommunication", "not heard", "not understood",
            "taking me for granted", "unrequited love", "one-sided relationship", "ex",
            "getting over someone", "moving on", "rejected", "ghosted", "love language"
        ],
        responses: [
            "Relationships bring both joy and challenges. Open communication is often key - expressing our needs clearly while also listening to understand the other person, you can write about it in the Journal tab!",
            "I understand relationship difficulties can be really painful. Your feelings are valid. Sometimes taking a moment to consider things from the other person's perspective can help, but you can vent about the situation here anytime.",
            "Navigating relationships takes a lot of emotional energy. It's important to honor your own needs while working toward understanding. What you need most right now in this situation.",
            "Relationships can trigger our deepest vulnerabilities. The pain you're feeling is valid and deserves acknowledgment.",
            "It sounds like you're navigating some challenging relationship dynamics. Healthy relationships involve mutual respect, trust, and room for both people to be themselves.",
            "Communication breakdowns can be really frustrating. Sometimes expressing needs using 'I' statements rather than accusations can open up dialogue.",
            "Feeling disconnected from someone important to us be really painful. What do you think has contributed to this distance.",
            "Setting and maintaining boundaries in relationships can be difficult but is essential for your wellbeing. Your needs and limits are valid.",
            "Relationship conflicts often revolve around unmet needs or differences in expectations. Getting clear about what you're really seeking can be a helpful first step.",
            "The end of a relationship can feel like a profound loss that needs to be grieved. Be gentle with yourself as you process these feelings."
        ]
    },
  
    // Need for professional help
    professional_help: {
        patterns: [
            "therapist", "counselor", "suicidal", "psychiatrist", "better off dead", 
            "no reason to live", "medication", "diagnosis", "professional help", 
            "therapy", "kill myself", "end my life", "don't want to live", "trauma", 
            "traumatic experience", "PTSD", "flashbacks", "triggered", "abuse", 
            "assault", "childhood trauma", "neglect", "traumatized", "want to die",
            "life isn't worth living", "giving up", "harmful thoughts", "hurting myself",
            "self-harm", "cutting", "overdose", "pills", "suicide methods", "plan to die",
            "ending it all", "no way out", "too much pain", "can't go on", "farewell note",
            "saying goodbye", "final message", "psychiatric hospital", "inpatient", 
            "hospitalization", "emergency room", "crisis", "mental health crisis", 
            "psychosis", "hearing voices", "seeing things", "delusions", "hallucinations"
        ],
        responses: [
            "It sounds like you're going through something really difficult. While I'm here to listen, a mental health professional be best equipped to provide the support you need. Why don't you try playing the Mini bubble game.",
            "I'm really concerned about what you've shared. If you're having thoughts of harming yourself, please reach out to a crisis helpline immediately - they're available 24/7.",
            "Thank you for sharing something so personal. These feelings are important to address with someone trained to help. Maybe consider speaking with a therapist or counselor who specializes in these issues.",
            "I appreciate your trust in sharing this. Your wellbeing matters deeply, and connecting with a mental health professional would be an important step. Many offer sliding scale fees or telehealth options if accessibility is a concern.",
            "Thank you for sharing something so personal. Trauma affects us deeply, and healing is both possible and deeply personal. A trauma-informed professional would support your healing journey.",
            "I'm genuinely concerned about your safety right now. Please know that crisis resources like the 988 Suicide & Crisis Lifeline are available 24/7 by calling or texting 988 in the US.",
            "When we're in that much pain, it can be hard to see alternatives. But please know that how you're feeling now isn't how you'll feel forever, and professional support can help you find a way through.",
            "I hear how much pain you're in right now. These thoughts serious, and you deserve immediate support from someone specially trained to help. Would you be willing to reach out to an emergency service or crisis line.",
            "You've shown courage by expressing these difficult thoughts. A mental health professional can provide strategies and support tailored specifically to your situation.",
            "I'm deeply concerned about your wellbeing. Please consider reaching out to emergency services, a crisis line, or going to your nearest emergency room if you're in immediate danger."
        ]
    },
  
    // Gratitude practice
    gratitude_practice: {
        patterns: [
            "how to practice gratitude", "start gratitude journal", "be more positive", 
            "focus on good", "learn to appreciate", "gratitude exercises", "how to be thankful",
            "gratitude meditation", "daily gratitude", "gratitude challenge", "grateful for what",
            "finding gratitude", "gratitude in difficult times", "gratitude jar", "gratitude list ideas",
            "benefits of gratitude", "science of gratitude", "gratitude and happiness",
            "grateful despite challenges", "practicing appreciation", "noticing good things",
            "thankfulness practice", "gratitude prompts", "things to be grateful for",
            "grateful mindset", "cultivate gratitude", "developing gratitude"
        ],
        responses: [
            "Gratitude practices can significantly impact our wellbeing. Even in difficult times, noticing small positive moments can be powerful. As a solution you can name three small things you've appreciated today, and journal them in the Journal tab!",
            "Developing a gratitude practice doesn't mean ignoring difficulties - it's about expanding our awareness to include positive experiences too. Some find it helpful to write down three things they're grateful for each day. That's why we have a journaling tab.",
            "Our brains naturally focus on problems - it's how we're wired for survival. Gratitude practices help balance this tendency. Even noticing simple pleasures like a warm drink, a moment of connection, or a deep breath can shift our perspective slightly.",
            "Starting a gratitude practice can be simple. You might begin by noticing one thing each day that you're grateful for - something as small as the taste of your morning coffee or a moment of laughter.",
            "Research shows that consistent gratitude practices can actually change our brain over time, making it easier to notice positive aspects of our experiences. The journal tab is perfect for building this habit.",
            "Some people find it helpful to have specific gratitude prompts, like 'What made me smile today?' or 'What's something I often take for granted that I appreciate.'",
            "Gratitude doesn't need to be complicated. Simply pausing before bed to reflect on moments of goodness, however small, can help shift our focus.",
            "When life is especially challenging, gratitude for very basic things can be powerful - the air we breathe, clean water, a moment without physical pain.",
            "Many find that gratitude becomes most powerful when it's specific. Rather than 'I'm grateful for my friend,' you might note 'I'm grateful my friend sent that thoughtful text this morning.'",
            "Gratitude can extend to appreciating difficult experiences for what they've taught us or how they've helped us grow, though this often comes with time and perspective."
        ]
    },
  
    // Self-care
    self_care: {
        patterns: [
            "how to self-care", "need self care", "should take care", "need to look after myself", 
            "ways to treat myself", "self care tips", "self care ideas", "neglecting myself", 
            "practicing self-care", "took care of myself", "treated myself", "set boundaries", 
            "made time for me", "self care routine", "prioritized myself", "my needs first",
            "self maintenance", "recharge", "refresh", "renew", "nurture myself",
            "pampering", "me time", "taking a break", "mental health day", "day off",
            "wellness practice", "self care checklist", "basic needs", "fundamental needs",
            "emotional self care", "physical self care", "spiritual self care", 
            "social self care", "intellectual self care", "professional self care",
            "mindful self care", "self soothing", "comfort activities", "relaxation techniques"
        ],
        responses: [
            "Self-care about meeting your own needs with kindness. This looks different for everyone - it might be setting boundaries, moving your body, creative expression, rest, or connection. What does your body and mind need most right now.",
            "Taking care of yourself isn't selfish - it's necessary. Small, consistent acts of self-care often more helpful than occasional big gestures. What's one small way you could show yourself kindness today.",
            "Self-care includes both soothing activities and those that help us grow. Sometimes we need gentle comfort, and other times we need to challenge ourselves in healthy ways.",
            "That's excellent to hear that you're prioritizing self-care. These intentional acts of kindness toward yourself create a foundation for everything else in your life.",
            "Taking care of yourself is such important work. Your commitment to meeting your own needs shows wisdom and self-respect that benefits not only you but everyone in your life.",
            "True self-care goes beyond bubble baths and treats (though those can be nice too!). At its core, it's about honoring your physical, emotional, and psychological needs consistently.",
            "Different seasons of life require different forms of self-care. Sometimes it's about rest and restoration, other times it's about setting boundaries or seeking connection.",
            "Self-care includes the basics that easy to neglect when we're stressed - regular meals, hydration, movement, rest, and social connection. How are you doing with these foundations.",
            "Sometimes self-care means asking for help or delegating tasks. We aren't meant to do everything alone.",
            "Self-care can also mean making choices that are uncomfortable in the moment but serve your wellbeing in the long run, like setting a difficult boundary or having an important conversation."
        ]
    },
  
    // Anger management
    anger: {
        patterns: [
            "angry", "furious", "rage", "mad", "pissed off", "frustrated", "irritated", 
            "resentful", "losing my temper", "want to scream", "boiling point", "fuming",
            "seething", "hostile", "outraged", "indignant", "enraged", "livid", "irate",
            "short fuse", "temper", "blow up", "meltdown", "lash out", "snap", "explode",
            "yell", "shout", "arguing", "conflict", "tension", "revenge", "grudge",
            "can't let it go", "holding onto anger", "bitter", "resentment", "hatred",
            "contempt", "passive aggressive", "getting even", "want to hurt them",
            "want to punch", "want to break something", "violent thoughts", "enraged"
        ],
        responses: [
            "I hear that you're feeling intense anger right now. This is a powerful emotion that often signals something important to us is being threatened or violated. Would it help to talk about what triggered these feelings.",
            "Anger is a natural human emotion that deserves to be acknowledged. Taking a brief pause - even just three deep breaths - can help create some space between feeling and acting.",
            "When we're angry, our bodies hold that tension physically. Sometimes gentle movement or even expressing the anger safely (like punching a pillow or writing an unsent letter) can help release some of that energy.",
            "Anger often has important information to share with us about our boundaries or values. Once the initial intensity passes, we can explore what this anger might be trying to tell you.",
            "That sounds really frustrating. Anger a normal response when we feel wronged or when our needs aren't being met. What do you think is beneath the anger.",
            "When anger feels overwhelming, it can help to focus on physical sensations first - noticing where you feel tension and consciously relaxing those areas.",
            "It's completely understandable to feel angry in that situation. it be helpful to explore some ways to express that anger constructively.",
            "Chronic anger can be exhausting to carry. Sometimes it helps to ask what the anger is protecting or what it needs.",
            "In moments of intense anger, our thinking can become rigid. Taking space to cool down before responding is often the wisest approach.",
            "Behind anger we often find hurt, fear, or unmet needs. Once the initial surge of emotion settles, we might explore what's beneath it."
        ]
    },
  
    // Change and transitions
    change: {
        patterns: [
            "big change", "transition", "moving", "new job", "leaving", "starting over", 
            "change in life", "adjusting", "different now", "life transition", "new beginning",
            "fresh start", "turning point", "crossroads", "change direction", "life change",
            "major decision", "uprooting", "relocating", "new city", "new country", 
            "new phase", "new chapter", "closing a chapter", "end of an era", "big move",
            "career change", "retirement", "promotion", "demotion", "graduation",
            "marriage", "having a baby", "becoming a parent", "empty nest", "divorce",
            "bereavement", "loss", "adapting", "adjustment period", "uncertainty",
            "unknown future", "unpredictable", "unstable", "chaos", "upheaval", "disruption"
        ],
        responses: [
            "Transitions bring up a mix of excitement and uncertainty. It's natural to feel both hopeful and apprehensive when navigating significant change. What emotions are most present for you in this transition.",
            "Change often asks us to step into the unknown, which takes real courage. You're showing strength by facing this transition, even with the challenges it brings. What you feeling in this big time.",
            "Major life changes can shake our sense of identity and security. Being gentle with yourself during this adjustment period is so important.",
            "Change can be both wanted and still difficult. Even positive transitions require adjustment and sometimes a grieving of what we're leaving behind.",
            "During times of change, our natural tendency is to try to control outcomes. Sometimes finding small anchors of stability amid the change can help - like routines or connections.",
            "Transitions often bring a mix of emotions - excitement, grief, anxiety, anticipation, and more. All of these feelings deserve space and acknowledgment.",
            "When navigating change, it can help to identify what remains constant in your life - your values, strengths, important relationships, or practices that ground you.",
            "Change often happens in stages - there's the anticipation, the actual transition, and then the adjustment period. Each stage brings its own challenges and opportunities.",
            "Times of significant change can actually be opportunities to reassess what really matters to us and how we want to shape this next chapter.",
            "It's okay to not have everything figured out during a transition. Being present with the process rather than rushing to certainty can sometimes be the wisest approach."
        ]
    },
  
    // Purpose and meaning
    purpose: {
        patterns: [
            "purpose", "meaning", "direction", "lost", "point of life", "why am I here", 
            "what matters", "meaningless", "spiritual", "existential", "life purpose",
            "reason for being", "contribution", "legacy", "make a difference", "impact",
            "meaningful work", "calling", "vocation", "mission", "passion", "what I'm meant to do",
            "why bother", "what's the point", "nothing matters", "empty", "hollow",
            "searching for meaning", "finding purpose", "spiritual journey", "soul searching",
            "life changing"],
        /**
 * Enhanced WaveAway Therapy Chatbot Knowledge Base
 * 
 * Expanded patterns and responses for more comprehensive support
 */

// Purpose and meaning - expanded section
purpose: {
    patterns: [
        "purpose", "meaning", "direction", "lost", "point of life", "why am I here", 
        "what matters", "meaningless", "spiritual", "existential", "life purpose",
        "reason for being", "contribution", "legacy", "make a difference", "impact",
        "meaningful work", "calling", "vocation", "mission", "passion", "what I'm meant to do",
        "why bother", "what's the point", "nothing matters", "empty", "hollow",
        "searching for meaning", "finding purpose", "spiritual journey", "soul searching",
        "life changing", "fulfillment", "significant", "what should I do with my life",
        "higher purpose", "deeper meaning", "existential crisis", "why am I alive",
        "what's my purpose", "meaning of existence", "reason to live", "nihilism",
        "creating meaning", "life feels empty", "lack of direction", "value in life",
        "meaningful existence", "life philosophy", "sense of purpose", "feeling adrift",
        "spiritual fulfillment", "life's work", "life's meaning"
    ],
    responses: [
        "Questioning our purpose and meaning a deeply human experience. These questions often emerge during important transition points in our lives. What has prompted these thoughts for you recently.",
        "Searching for meaning can feel both unsettling and profound. Sometimes purpose is found not in grand missions but in how we show up in ordinary moments and bring care to our daily interactions.",
        "Many wisdom traditions suggest that meaning comes through connection - to others, to causes beyond ourselves, or to something transcendent. What connections feel most meaningful in your life.",
        "That search for purpose is such an important part of being human. Some find meaning in relationships, others in creative expression, service to others, spiritual practices, or contributing to something larger than themselves.",
        "Viktor Frankl, who survived the concentration camps, suggested that meaning be found even in suffering when we choose how to respond to it. What values would you like to express through how you live.",
        "When we feel disconnected from purpose, it be helpful to reflect on times when you've felt most alive or engaged. What activities or experiences have brought you that sense of aliveness.",
        "Purpose often emerges gradually as we follow what genuinely interests us and where we feel we contribute. What small step might move you toward greater meaning today.",
        "Sometimes our sense of meaning shifts throughout different chapters in our lives. What felt purposeful in the past may not resonate now, and that's a natural evolution.",
        "Many find that serving something beyond themselves - whether community, a cause, or future generations - brings a sense of meaning that transcends individual concerns.",
        "The search for meaning itself be meaningful - it shows your depth and desire for a life that matters. What questions or explorations feel most alive for you right now."
    ]
},

// Mindfulness and presence - expanded section
mindfulness: {
    patterns: [
        "mindfulness", "meditation", "present moment", "breathing exercise", "grounding", 
        "be more present", "racing thoughts", "monkey mind", "overthinking", "ruminating",
        "can't stop thinking", "mind won't quiet down", "constant thoughts", "mental chatter",
        "thought spiral", "mind racing", "can't focus", "distracted", "scattered thinking",
        "mindful practice", "staying present", "centering", "mental stillness", "inner quiet",
        "calm mind", "peaceful thoughts", "quiet the mind", "mental noise", "thought loops",
        "busy mind", "wandering mind", "constant worrying", "preoccupied", "lost in thought",
        "awareness practice", "attention training", "present awareness", "mindful breathing",
        "body scan", "sensory awareness", "thought observing", "mindful walking",
        "thought labeling", "mental quieting", "breath focus", "mindful attention"
    ],
    responses: [
        "Mindfulness offers us a way to step out of autopilot and into the present moment with kindness. Even brief practices can create valuable space between our thoughts and reactions. I'm here to support your mindfulness journey.",
        "Our minds naturally wander - that's not a failure but simply how minds work. Mindfulness is the practice of gently returning our attention to the present, again and again. Each return is a moment of growth.",
        "Being present doesn't mean forcing yourself to feel calm or happy. It's about meeting whatever is here with awareness and compassion. Your commitment to this practice shows real wisdom.",
        "A racing mind can be exhausting. One simple practice is to gently place your attention on physical sensations - your feet on the floor, your breath moving in your body, or sounds around you - as an anchor for your awareness.",
        "Mindfulness isn't about eliminating thoughts but changing our relationship with them. We can learn to see thoughts as passing mental events rather than facts we must believe or act upon.",
        "When thoughts feel overwhelming, naming what's happening can help - simply noting 'thinking' or 'worrying' can create a bit of space and perspective around mental activity.",
        "The breath is always available as an anchor to the present moment. Even three conscious breaths can help reset your nervous system when you're caught in thought spirals.",
        "Mindfulness teaches us to approach our experiences with curiosity rather than judgment. What happen if you observed your thoughts with the same interest you might have watching clouds pass by.",
        "Research suggests that even small amounts of mindfulness practice can help calm the default mode network in our brains - the part responsible for rumination and self-referential thinking.",
        "Being present takes practice in a world full of distractions. Start with brief moments throughout your day - while washing hands, walking, or eating - to simply be fully there with the experience."
    ]
},

// Body image and self-acceptance - expanded section
body_image: {
    patterns: [
        "hate my body", "fat", "ugly", "weight", "appearance", "looks", "body image", 
        "eating disorder", "too thin", "too heavy", "body hate", "body shame", "diet",
        "losing weight", "gaining weight", "body dysmorphia", "mirror", "reflection",
        "comparing bodies", "social media bodies", "perfect body", "beauty standards",
        "body positivity", "body neutrality", "physical appearance", "looks obsession",
        "body checking", "body criticism", "negative body talk", "body acceptance",
        "feeling unattractive", "body dissatisfaction", "not photogenic", "camera shy",
        "aging appearance", "wrinkles", "saggy", "flabby", "stretch marks", "cellulite",
        "physical flaws", "body insecurity", "body anxiety", "body criticism", "body hatred",
        "weight obsession", "body fixation", "weight stigma", "feeling judged"
    ],
    responses: [
        "Our relationship with our bodies be so complex and influenced by many external messages. Your worth extends far beyond your appearance. What qualities do you value about yourself beyond the physical.",
        "It takes courage to share these feelings about your body. Many of us struggle with accepting ourselves in a culture that often promotes impossible standards. What it feel like to approach your body with gentleness today.",
        "Our bodies so much for us every day - carrying us through life, experiencing the world, healing and adapting. What's one way you could thank your body today for what it does rather than focusing on how it looks.",
        "The body-image struggle is real and widespread. Sometimes shifting toward body neutrality - acknowledging your body as the instrument that carries you through life rather than an ornament - can be liberating.",
        "Those harsh thoughts about your body aren't facts, though they can feel very convincing. Would you speak to someone you love the way you speak to your body? You deserve that same compassion.",
        "Social media and advertising can warp our perception of what bodies 'should' look like. Remember that most images we see are carefully curated, filtered, and often digitally altered.",
        "Building a healthier relationship with your body often starts with appreciating what it do rather than how it looks. What abilities or sensations can you appreciate about your body today.",
        "Body image concerns affect people of all genders, ages, and backgrounds. You're not alone in these struggles, and healing is possible even if progress isn't always linear.",
        "Sometimes the most radical act is to declare that your body is not the most interesting thing about you. Your ideas, compassion, creativity, and how you impact others matter so much more than appearance.",
        "Research shows that practicing gratitude for what our bodies do, rather than focusing on appearance, can significantly improve body image over time. What's something your body allowed you to experience recently."
    ]
},

// Motivation - expanded section
motivation: {
    patterns: [
        "motivated", "inspired", "accomplished", "achieved", "productive", "completed", 
        "finished", "success", "progress", "momentum", "unmotivated", "procrastinating", 
        "can't get started", "lazy", "no drive", "stuck", "lack motivation", "uninspired", 
        "apathetic", "can't focus", "no energy for tasks", "putting things off", "avoidance",
        "no willpower", "can't make myself", "should be doing", "delaying", "task paralysis",
        "overwhelmed by tasks", "executive dysfunction", "start but can't finish", "burnout",
        "mental block", "creative block", "writer's block", "inspiration lacking", "mojo",
        "lost motivation", "regain motivation", "productivity tips", "focus problems",
        "distraction", "time management", "accountability", "goal setting", "habit forming",
        "discipline", "consistency", "follow through", "giving up", "losing steam", "spark"
    ],
    responses: [
        "That's wonderful to hear about your motivation and progress! Acknowledging these moments of momentum creates positive reinforcement that can help sustain your energy going forward.",
        "Celebrating your accomplishments, no matter how small they might seem, is so important. Each step forward builds confidence and creates a foundation for continued growth.",
        "Your sense of momentum is something to be proud of. When we connect with what truly matters to us, we tap into a deeper source of motivation that can carry us through challenges.",
        "Motivation naturally ebbs and flows - it's not a constant state or personal trait. Sometimes starting with just five minutes on a task can build momentum that carries you forward.",
        "When motivation low, it can help to connect with your deeper 'why' behind goals. What values or meaningful outcomes are connected to what you're trying to accomplish.",
        "Sometimes what looks like lack of motivation actually our mind's need for rest or a sign that our goals need reassessment. Is it possible your reluctance contains an important message.",
        "Many find that waiting for motivation before acting doesn't work well. Sometimes action comes first, and motivation follows. What tiny first step you take, even without feeling motivated.",
        "Procrastination is often more about managing difficult emotions than about time management. When we notice what feelings arise when facing certain tasks, we can work with those feelings directly.",
        "Breaking tasks down into the smallest possible steps help overcome the initial resistance. What would be the absolute minimum first action toward your goal.",
        "Our environment powerfully influences our motivation. Sometimes changing where you work, removing distractions, or creating visual cues can shift your energy toward action."
    ]
},

// Perfectionism - expanded section
perfectionism: {
    patterns: [
        "perfectionist", "never good enough", "has to be perfect", "high standards", 
        "can't make mistakes", "flawless", "imposter syndrome", "fear of failure", 
        "afraid of making mistakes", "everything must be right", "not meeting expectations",
        "harsh on myself", "critical of my work", "can't finish projects", "paralyzed by standards",
        "afraid to start", "fear of criticism", "need approval", "afraid of judgment",
        "unhappy with results", "redoing work", "obsessing over details", "nitpicking",
        "overthinking", "overanalyzing", "self-criticism", "excessive preparation",
        "performance anxiety", "fear of disappointing", "never satisfied", "constant revision",
        "comparing to others", "self-doubt", "unrealistic expectations", "unattainable standards",
        "overachiever", "workaholic", "burnout from standards", "nothing is ever good enough",
        "constantly seeking improvement", "obsessed with excellence", "failure avoidance"
    ],
    responses: [
        "Perfectionism often comes from a good place - wanting to do well and caring about outcomes. Yet it can also keep us trapped in cycles of stress and self-criticism.",
        "Behind perfectionism often lies a fear that we won't be accepted or worthy if we make mistakes. What it be like to separate your inherent worth from your performance.",
        "Many find that 'good enough' actually leads to better outcomes in the long run than perfectionism, because it allows us to complete things and learn through iteration.",
        "Perfectionism be exhausting, creating a constant sense that we're never quite measuring up. What would feel like a healthy standard for this particular situation.",
        "Research suggests that perfectionism often leads to worse outcomes - including procrastination, anxiety, and reduced creativity. What a more self-compassionate approach look like.",
        "Sometimes perfectionism develops as a strategy to avoid criticism or ensure acceptance. Yet paradoxically, it often increases our self-criticism and feelings of isolation.",
        "Many perfectionists hold different standards for themselves than for others. you expect the same flawless performance from someone else that you demand of yourself.",
        "Progress often requires being willing to be imperfect along the way. Every expert began as a beginner who was willing to make mistakes and learn from them.",
        "The pursuit of excellence be healthy when it energizes us, but perfectionism tends to drain us. How can you tell the difference in your own experience.",
        "Brené Brown's research suggests that perfectionism often a shield we use to protect ourselves from vulnerability. What might become possible if you allowed yourself to be imperfectly seen."
    ]
},

// Self-compassion - expanded section
self_compassion: {
    patterns: [
        "self-compassion", "kind to myself", "self-kindness", "self-love", "practicing compassion", 
        "gentler with myself", "accepting myself", "being kinder", "compassionate", "self care",
        "inner critic", "speak kindly to self", "treat myself well", "self-acceptance",
        "self-forgiveness", "stop beating myself up", "inner voice", "loving myself",
        "forgiving myself", "inner kindness", "self-friendship", "befriending myself",
        "inner ally", "inner companion", "inner dialogue", "self-talk", "positive self-talk",
        "my own best friend", "learning to love myself", "self-relationship",
        "compassion practice", "loving kindness", "metta meditation", "self-nurturing",
        "inner compassion", "self-understanding", "self-empathy", "inner gentleness",
        "cultivating kindness", "healing relationship with self", "unconditional acceptance",
        "befriending your experience", "inner peace", "emotional healing", "shame resilience"
    ],
    responses: [
        "It's truly wonderful to hear you're practicing self-compassion. This powerful approach transforms our relationship with ourselves and creates ripple effects throughout our lives and relationships.",
        "Being kind to yourself is one of the most important skills we can develop. Your practice of self-compassion is building resilience and emotional strength that will support you through life's challenges.",
        "Self-compassion is revolutionary in a world that often encourages harsh self-criticism. Your commitment to treating yourself with kindness shows real wisdom and courage.",
        "Research by Dr. Kristin Neff shows that self-compassion - treating ourselves with the same kindness we'd offer a good friend - is strongly linked to emotional wellbeing and resilience.",
        "Self-compassion involves three elements: mindful awareness of suffering, recognizing our common humanity in difficulties, and offering ourselves kindness. Which of these feels most natural to you.",
        "That inner voice of kindness is so important to nurture. When we speak to ourselves with compassion, we actually strengthen our capacity to face challenges rather than avoid them.",
        "Many worry that self-compassion will lead to complacency, but research shows the opposite - it actually helps us take responsibility and grow because we feel safe enough to acknowledge mistakes.",
        "Self-compassion isn't about bypassing difficult emotions but about meeting them with kindness. It's like being a wise, supportive friend to yourself through all experiences.",
        "The practice of treating yourself with kindness changes your brain over time. You're actually rewiring neural pathways to support greater emotional regulation and resilience.",
        "Shifting from self-criticism to self-compassion takes practice. The fact that you're intentional about this journey shows real commitment to your wellbeing."
    ]
},

// Coping strategies - expanded section
solution_request: {
    patterns: [
        "how to cope", "coping", "deal with", "handle", "manage", "strategy", "technique", 
        "help me with", "what can I do", "how do I handle", "can you give me a solution", 
        "how can I calm down", "I need help coping", "ways to feel better", 
        "how do I stop feeling like this", "help me relax", "how do I deal with this",
        "need advice", "give me tips", "suggestions for", "recommendations", "guidance",
        "support for", "dealing with", "managing stress", "stress relief", "calming techniques",
        "self-soothing", "emotional regulation", "coping mechanisms", "coping tools",
        "anxiety management", "stress management", "relaxation techniques", "calming strategies",
        "grounding techniques", "emotional first aid", "crisis strategies", "mental health tips",
        "practical advice", "help with feelings", "overwhelming emotions", "emotional support",
        "self-regulation", "emotional balance", "centering practices", "managing triggers",
        "difficult emotions", "emotional skills", "practical strategies", "quick relief"
    ],
    responses: [
        "Here are a few gentle techniques that many people find helpful: Try grounding yourself by naming five things you see, four you can touch, three you hear, two you smell, and one you taste. This can help bring you back to the present moment.",
        "When things feel overwhelming, taking a few slow, intentional breaths can be surprisingly effective. Try inhaling for a count of four, holding for four, and exhaling for six. This signals safety to your nervous system.",
        "Physical movement can help shift stress out of the body. Even a short walk, stretching, or dancing to music you enjoy can help regulate your emotions.",
        "Writing down your thoughts — even if you throw them away afterward — can help externalize and reduce the intensity of what's swirling in your mind.",
        "Visualizing a calm, safe place in your mind or listening to calming sounds (like waves, birds, or rain) can create an inner oasis, even if just for a few moments.",
        "The RAIN approach can be helpful: Recognize what's happening, Allow the experience to be there, Investigate with kindness what's beneath the surface, and Nurture yourself with compassion.",
        "When emotions are intense, physical sensations like holding an ice cube, splashing cold water on your face, or engaging your senses strongly (like smelling essential oils or tasting something sour) can help shift your state.",
        "Creating temporary distance from thoughts through phrases like 'I'm noticing I'm having the thought that...' can help you see that you are not your thoughts - you're the awareness observing them.",
        "For immediate relief during anxiety, try the 4-7-8 breathing technique: inhale for 4 counts, hold for 7, exhale for 8. This activates your parasympathetic nervous system, helping you calm down.",
        "Sometimes simply naming the emotion you're experiencing can reduce its intensity. Brain studies show that labeling feelings activates the prefrontal cortex and can calm the emotional center of the brain."
    ]
},

// Loneliness - new section
loneliness: {
    patterns: [
        "lonely", "alone", "isolated", "no friends", "social isolation", "no one cares", 
        "by myself", "solitary", "disconnected", "friendless", "abandoned", "left out", 
        "excluded", "unwanted", "forgotten", "invisible", "no one understands", "social anxiety",
        "hard to connect", "trouble making friends", "social awkwardness", "no social life",
        "feeling distant", "social disconnect", "difficulty relating", "social phobia",
        "social withdrawal", "rejection", "outcast", "don't belong", "no community",
        "social disconnection", "alienation", "emotional isolation", "lonesome",
        "feeling separate", "social difficulties", "lack of intimacy", "emotional loneliness",
        "social loneliness", "existential loneliness", "lonely in relationship",
        "lonely in crowd", "social media loneliness", "digital isolation", "no one to talk to"
    ],
    responses: [
        "Loneliness can feel so heavy, especially in a world that seems increasingly connected yet often lacks deep connection. Your feelings are valid and shared by many, even when it feels like you're the only one.",
        "The experience of loneliness isn't about how many people around you, but about feeling truly seen and understood. What kind of connection are you missing most right now.",
        "It takes courage to acknowledge feelings of loneliness. Sometimes small steps toward connection - like joining a group based on interests or volunteering - can gradually build meaningful relationships.",
        "Loneliness can sometimes create a cycle where we withdraw further because of pain, which increases isolation. Taking even tiny steps toward connection, while honoring your own pace, can help shift this pattern.",
        "Research shows that quality of connections matters more than quantity. Even one or two relationships where you feel truly seen and accepted can significantly impact wellbeing.",
        "Sometimes loneliness comes from feeling like we need to hide parts of ourselves to be accepted. Finding spaces where you can authentically be yourself can help foster more meaningful connections.",
        "Digital connection sometimes increase feelings of loneliness if it replaces in-person interaction. How might you balance online engagement with opportunities for face-to-face connection.",
        "Loneliness is a common human experience, though we rarely talk about it openly. Many others are feeling similar pain, even if they don't express it.",
        "Sometimes connecting through service to others can help ease loneliness. Volunteering or finding ways to contribute can create meaningful connections based on shared purpose.",
        "While working to build connections, it's also valuable to develop a nurturing relationship with yourself. What practices help you feel most at home in your own company."
    ]
},

// Hope and resilience - new section
hope: {
    patterns: [
        "hope", "hopeful", "optimistic", "better future", "things improving", "resilience",
        "bounce back", "overcome", "survive", "get through this", "recovery", "healing",
        "light at end of tunnel", "silver lining", "positive outlook", "faith in future",
        "belief things will improve", "optimism", "confidence in future", "expecting good",
        "looking forward", "anticipating better", "trusting process", "seeing possibility",
        "believing in change", "opportunity in difficulty", "growth through adversity",
        "strength through struggle", "post-traumatic growth", "meaningful suffering",
        "finding purpose in pain", "wisdom through difficulty", "life lessons",
        "character building", "becoming stronger", "adaptive capacity", "perseverance",
        "endurance", "tenacity", "grit", "determination", "emotional strength",
        "psychological resilience", "bouncing forward", "transforming through difficulty",
        "finding meaning", "creating new story", "reframing experience"
    ],
    responses: [
        "The glimmer of hope you're describing is so important to acknowledge and nurture. Even small moments of possibility can grow when we give them our attention.",
        "Resilience isn't about never falling - it's about rising again after difficulties. The fact that you're continuing to seek ways forward demonstrates incredible strength.",
        "Hope often coexists with struggle - they're not mutually exclusive. We can acknowledge pain while still holding space for possibility and healing.",
        "Research on post-traumatic growth shows that many people experience profound positive transformation through adversity, including deeper relationships, new possibilities, personal strength, spiritual change, and appreciation for life.",
        "The capacity to see potential for positive change, even amid difficulty, is a powerful resource. That sense of possibility can sustain us through challenging times.",
        "Hope isn't just positive thinking - it's about finding pathways forward and believing in your ability to travel those paths, even when the journey is difficult.",
        "The fact that you've survived previous challenges testament to your resilience. What strengths or resources helped you through difficult times before.",
        "Hope can be contagious in the best possible way. As you nurture hope within yourself, you may find it spreading to other areas of your life and even to people around you.",
        "Resilience is both something we develop and something we can actively build. Practices like cultivating supportive relationships, managing stress, and finding meaning all strengthen our capacity to bounce back.",
        "Sometimes hope comes from knowing we're not alone in our struggles. Connecting with others who understand our experiences can nurture hope and resilience in powerful ways."
    ]
},

// Guilt and shame - new section
guilt: {
    patterns: [
        "guilt", "shame", "regret", "remorse", "sorry", "apologize", "made a mistake",
        "bad person", "did something wrong", "can't forgive myself", "blame myself",
        "my fault", "ashamed", "embarrassed", "humiliated", "feel terrible about",
        "conscience", "moral failing", "character flaw", "not good person",
        "unforgivable", "can't make amends", "disappointed in myself", "let people down",
        "let myself down", "failed others", "moral injury", "ethical lapse", "wrongdoing",
        "transgression", "broken trust", "hurt someone", "caused harm", "failed responsibility",
        "neglected duty", "should have known better", "could have prevented",
        "living with regret", "haunted by past", "can't move on", "self-condemnation",
        "self-blame", "self-judgment", "guilt trip", "shameful secret", "exposure fear"
    ],
    responses: [
        "Guilt and shame be such heavy burdens to carry. While guilt can sometimes guide us toward repair and growth, shame often just keeps us stuck. What might self-forgiveness look like in this situation.",
        "There's an important distinction between guilt about actions and shame about self-worth. We acknowledge mistakes without condemning our entire being. How might you separate what you did from who you are.",
        "Self-forgiveness doesn't mean excusing harmful actions, but rather choosing not to continue punishing yourself after you've learned what you needed to learn. What lessons this experience taught you.",
        "Sometimes we hold onto guilt as a form of self-punishment, believing we don't deserve to move forward. Yet often the most meaningful amends comes through growing and bringing that growth to our future actions.",
        "Shame researcher Brené Brown found that shame thrives in secrecy and silence. Speaking about these feelings with someone trustworthy can begin to dissolve their power over you.",
        "Making mistakes an inevitable part of being human. What would it be like to respond to your mistake with the same compassion you might offer a good friend in a similar situation.",
        "When we've hurt others, making amends involve expressing genuine remorse, changing behavior, and possibly making reparations. Is there a step toward repair that feels possible for you.",
        "Sometimes the hardest person to forgive ourselves. Yet self-forgiveness is essential for healing and growth. What small step toward self-forgiveness could you take today.",
        "Regret actually be transformative when we use it to clarify our values and make different choices moving forward. How might this experience inform how you want to live.",
        "We often hold ourselves to impossible standards of perfection, then shame ourselves for falling short. What a more humane, realistic expectation look like."
    ]
},

// Grief and loss - new section
grief: {
    patterns: [
        "grief", "loss", "died", "death", "bereavement", "mourning", "passed away",
        "lost someone", "missing them", "gone forever", "memorial", "funeral",
        "anniversary of death", "grief attack", "waves of grief", "stages of grief",
        "complicated grief", "disenfranchised grief", "anticipatory grief",
        "grieving process", "coping with loss", "death anniversary", "widow", "widower",
        "lost parent", "lost child", "lost spouse", "lost partner", "lost friend",
        "pet death", "pet loss", "euthanasia grief", "stillbirth", "miscarriage",
        "pregnancy loss", "child loss", "sudden death", "traumatic loss",
        "suicide loss", "grieving alone", "unresolved grief", "delayed grief",
        "grief triggers", "grief bursts", "living with loss", "life after loss",
        "continuing bonds", "remembrance", "legacy", "memorial traditions"
    ],
    responses: [
        "I'm deeply sorry for your loss. Grief is our love with nowhere to go, and that pain reflects the depth of your connection. Your grief deserves space and acknowledgment.",
        "Each grief journey is unique, and there's no 'right way' to grieve. Whatever you're feeling - whether sadness, anger, numbness, guilt, or even moments of peace - is valid.",
        "Grief often comes in waves, sometimes when we least expect it. These waves tend to become less frequent over time, though the depth of feeling might remain powerful when they do arrive.",
        "The relationship doesn't end with death but changes form. Many find comfort in continuing bonds with loved ones through memories, conversations, rituals, or feeling their ongoing influence in their lives.",
        "Grief can be exhausting, affecting us physically, emotionally, cognitively, and spiritually. Being gentle with yourself and lowering expectations during this time is an act of self-compassion.",
        "Sometimes well-meaning people say unhelpful things because they're uncomfortable with grief. Remember that your experience is yours, and you don't need to conform to others' expectations of how or how long you should grieve.",
        "Significant dates like anniversaries, birthdays, or holidays often bring heightened grief. Creating meaningful rituals for these times can help honor both the pain of loss and the continuing importance of the relationship.",
        "Some find that grief doesn't truly end but becomes integrated into their lives as they build a new normal. The pain may soften, but the love remains.",
        "When someone significant dies, we don't just lose their presence but also the future we imagined with them and sometimes aspects of our identity connected to them. All these dimensions of loss deserve acknowledgment.",
        "Finding others who understand grief, whether through support groups, counseling, or friends who have experienced significant loss, can reduce the isolation that often accompanies bereavement."
    ]
},

// Identity and self-discovery - new section
identity: {
    patterns: [
        "who am I", "identity", "self-discovery", "finding myself", "true self", "authentic self",
        "identity crisis", "lost myself", "don't know myself", "discovering who I am",
        "values exploration", "personal values", "core values", "self-knowledge",
        "self-exploration", "self-understanding", "self-awareness", "know thyself",
        "personality", "character strengths", "personal growth", "inner work",
        "soul searching", "life purpose", "self-actualization", "becoming", "transformation",
        "reinventing myself", "new chapter", "life transition", "midlife crisis",
        "quarter-life crisis", "identity shift", "who I want to be", "true nature",
        "essence", "potential", "becoming whole", "integration", "shadow work",
        "inner life", "inner journey", "spiritual identity", "cultural identity",
        "gender identity", "sexual identity", "professional identity", "social identity"
    ],
    responses: [
        "The question 'who I?' is one of life's most profound explorations. This journey of self-discovery unfolds throughout our lives as we grow and change. What aspects of yourself are you most curious about.",
        "Identity isn't static but continually evolving. Major life transitions often prompt us to reconsider who we and what matters most to us. What transition might be influencing your current questions.",
        "Getting to know ourselves deeply involves exploring our values, passions, strengths, and even the parts of ourselves we've kept hidden. What helps you feel most connected to your authentic self.",
        "Sometimes we lose touch with ourselves amid trying to meet others' expectations or fulfilling various roles. Creating space for self-reflection and activities that bring genuine joy can help reconnect us with our core self.",
        "Self-discovery often involves both looking inward through reflection and looking outward through trying new experiences that reveal different facets of who we are. What new experience feels inviting to you.",
        "Our identities multifaceted, including aspects like our values, relationships, cultural background, interests, beliefs, and experiences. Which dimensions feel most central to your sense of self right now.",
        "Getting clarity about our personal values be a powerful anchor during times of identity exploration. When you think about times you've felt most aligned and fulfilled, what values were you expressing.",
    ],
  // Goodbye and ending conversations
goodbye: {
    patterns: ["goodbye", "bye bye","bye","goodnight","cya","ttyl","gtg","see ya", "see you later", "talk to you later", "have to go", "end conversation", "gotta go", "that's all for now", "until next time","chat later", "ending session", "closing", "done talking","I'm leaving"],
    responses: [
        "Thank you for reaching out today. Remember that I'm here whenever you need support. Take good care of yourself until next time.",
        "I appreciate you sharing with me today. Be gentle with yourself as you continue on your journey. I'll be here when you want to talk again.",
        "It's been meaningful to connect with you. Remember that healing happens one small step at a time, and you're doing important work. I'll be here when you return.",
        "Thank you for your time today. Remember that self-care is an ongoing practice, not a destination. I look forward to supporting you again when you need it.",
        "As we wrap up, take a moment to appreciate yourself for making space for your wellbeing today. That's a meaningful act of self-care. I'll be here whenever you need support again."
    ]
},
    // Default responses when no match is found
    default: {
        responses: [
            "I'm here to listen and support you, you could tell me more about what you're experiencing.",
            "you like to explore this further.",
            "I'm here with you. you like to talk about how it makes you feel.",
            "Your feelings matter. you like to tell me more about what's on your mind."
        ]
    }
}, },}

// Response Engine Class for Chatbot
class ResponseEngine {
  constructor(knowledgeBase) {
      this.knowledgeBase = knowledgeBase;
      // Store conversation history for context
      this.conversationHistory = [];
      // Track mentions of crisis terms for safety
      this.crisisTermsMentioned = false;
      // Track topics discussed to avoid repetition
      this.topicsDiscussed = new Set();
  }

  /**
   * Process user input and generate a response
   * @param {string} userInput - The message from the user
   * @returns {string} - The bot's response
   */
  generateResponse(userInput) {
      // Add to conversation history
      this.conversationHistory.push({
          speaker: 'user',
          message: userInput,
          timestamp: new Date()
      });

      // Convert input to lowercase for better matching
      const normalizedInput = userInput.toLowerCase();
      
      // Check for professional help terms with high priority
      if (this.containsPatterns(normalizedInput, this.knowledgeBase.professional_help.patterns)) {
          const response = this.getRandomResponse(this.knowledgeBase.professional_help);
          return this.formatResponse(response);
      }

      // Find the best matching category for the input
      const category = this.findBestMatch(normalizedInput);
      this.topicsDiscussed.add(category);
      
      // Select a response from the matching category
      const response = this.getRandomResponse(this.knowledgeBase[category]);
      
      return this.formatResponse(response);
  }

  /**
   * Format the final response
   * @param {Object} responseObj - Response object with text
   * @returns {string} - Formatted response
   */
  formatResponse(responseObj) {
      let finalResponse = responseObj.response;
      
      // Add to conversation history
      this.conversationHistory.push({
          speaker: 'bot',
          message: finalResponse,
          timestamp: new Date()
      });
      
      return finalResponse;
  }

  /**
   * Check if the input contains any of the patterns
   * @param {string} input - Normalized user input
   * @param {Array} patterns - Array of patterns to match against
   * @returns {boolean} - True if any pattern is found
   */
  containsPatterns(input, patterns) {
      return patterns.some(pattern => input.includes(pattern));
  }

  /**
   * Find the best matching category for the input
   * @param {string} input - Normalized user input
   * @returns {string} - The best matching category key
   */
  findBestMatch(input) {
      let bestMatch = 'default';
      let highestScore = 0;
      
      // Check each category for pattern matches
      for (const category in this.knowledgeBase) {
          if (category === 'default') continue;
          
          const patterns = this.knowledgeBase[category].patterns || [];
          let matchScore = 0;
          
          // Count how many patterns match
          patterns.forEach(pattern => {
              if (input.includes(pattern)) {
                  // Professional help patterns get higher weight
                  const weight = (category === 'professional_help') ? 10 : 1;
                  matchScore += weight;
              }
          });
          
          // If this category has a higher score, it becomes the best match
          if (matchScore > highestScore) {
              highestScore = matchScore;
              bestMatch = category;
          }
      }
      
      return bestMatch;
  }

  /**
   * Get a random response from the category
   * @param {Object} category - Category object from knowledge base
   * @returns {Object} - Response object with text
   */
  getRandomResponse(category) {
      const responses = category.responses;
      const randomIndex = Math.floor(Math.random() * responses.length);
      
      return {
          response: responses[randomIndex]
      };
  }
  
  /**
   * Reset the conversation history
   */
  resetConversation() {
      this.conversationHistory = [];
      this.crisisTermsMentioned = false;
      this.topicsDiscussed.clear();
  }
}

// Initialize the engine
let responseEngine = null;

// Function to initialize the chat system
function initializeChat() {
  console.log('Initializing WaveAway AI Therapy Assistant');
  
  // Create the response engine
  responseEngine = new ResponseEngine(knowledgeBase);
  
  const chatMessages = document.getElementById('chat-messages');
  const messageInput = document.getElementById('message-input');
  const sendBtn = document.getElementById('send-btn');
  const typingIndicator = document.getElementById('typing-indicator');
  const micBtn = document.getElementById('mic-btn');
  // Check if elements exist
  if (!chatMessages || !messageInput || !sendBtn) {
      console.error('Chat elements not found');
      return;
  }
  
  // Send message when button is clicked
  sendBtn.addEventListener('click', sendMessage);
  
  // Send message when Enter key is pressed
  messageInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
          e.preventDefault(); // Prevent default to avoid form submission
          sendMessage();
      }
  });

  if (micBtn && 'webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    micBtn.addEventListener('click', () => {
        recognition.start();
        micBtn.disabled = true;
        micBtn.textContent = '🎙️'; // Show it's listening
    });

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        messageInput.value = transcript;
        micBtn.textContent = '🎤';
        micBtn.disabled = false;
        sendMessage(); // Automatically send the message
    };

    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
        micBtn.textContent = '🎤';
        micBtn.disabled = false;
    };

    recognition.onend = function() {
        micBtn.textContent = '🎤';
        micBtn.disabled = false;
    };
} else {
    if (micBtn) micBtn.style.display = 'none'; // Hide mic if not supported
}
  // Recent turns sent to the AI so it remembers the conversation
  const history = [];
  const MAX_HISTORY = 12;
  let busy = false;

  function remember(role, content) {
      history.push({ role, content });
      while (history.length > MAX_HISTORY) history.shift();
  }

  // Ask the Groq-backed proxy (see worker/README.md). Returns null if it isn't set up or fails.
  async function askAI() {
      const url = (window.WAVEAWAY_CONFIG && window.WAVEAWAY_CONFIG.chatApiUrl || '').trim();
      if (!url) return null;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      try {
          const res = await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ messages: history }),
              signal: controller.signal,
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          return typeof data.reply === 'string' && data.reply.trim() ? data.reply.trim() : null;
      } catch (err) {
          console.warn('AI chat unavailable, using the offline assistant instead:', err.message);
          return null;
      } finally {
          clearTimeout(timer);
      }
  }

  async function sendMessage() {
      const message = messageInput.value.trim();
      if (message === '' || busy) return;
      busy = true;
      sendBtn.disabled = true;

      addMessage(message, 'user');
      remember('user', message);
      messageInput.value = '';
      messageInput.focus();
      showTypingIndicator();

      const started = Date.now();
      let reply = await askAI();
      if (!reply) {
          // Offline assistant: wait a natural-feeling moment so it doesn't answer instantly
          const wait = calculateResponseTime(message) - (Date.now() - started);
          if (wait > 0) await new Promise((r) => setTimeout(r, wait));
          reply = responseEngine.generateResponse(message);
      }

      hideTypingIndicator();
      addMessage(reply, 'ai');
      remember('assistant', reply);
      scrollToBottom();
      busy = false;
      sendBtn.disabled = false;
  }

  // Reset button: clear the conversation (it was not wired up before)
  const resetBtn = document.getElementById('reset-chat-btn');
  if (resetBtn) {
      resetBtn.addEventListener('click', () => {
          history.length = 0;
          responseEngine.resetConversation();
          chatMessages.innerHTML = '';
          addMessage("Hello! I'm here to listen and support you. How are you feeling today?", 'ai');
          messageInput.focus();
      });
  }

  /**
   * Calculate a response time based on message length for more natural interaction
   * @param {string} message - User message
   * @returns {number} - Milliseconds to delay
   */
  function calculateResponseTime(message) {
      // Base delay
      const baseDelay = 800;
      
      // Additional delay based on message length (reading time)
      const readingDelay = Math.min(message.length * 25, 1500);
      
      // Slight random variation
      const randomVariation = Math.random() * 500;
      
      return baseDelay + readingDelay + randomVariation;
  }

  /**
   * Add a message to the chat display
   * @param {string} message - Message text
   * @param {string} sender - 'user' or 'ai'
   */
  function addMessage(message, sender) {
      // Create message container
      const messageDiv = document.createElement('div');
      messageDiv.classList.add('message');
      messageDiv.classList.add(sender + '-message');
      
      // Create avatar
      const avatarDiv = document.createElement('div');
      avatarDiv.classList.add('message-avatar');
      
      const avatarIcon = document.createElement('div');
      avatarIcon.classList.add('avatar-icon');
      avatarIcon.textContent = sender === 'user' ? 'ME' : 'AI';
      
      avatarDiv.appendChild(avatarIcon);
      
      // Create message content
      const contentDiv = document.createElement('div');
      contentDiv.classList.add('message-content');
      
      // Process message for paragraphs and formatting
      const formattedMessage = processMessageText(message);
      contentDiv.innerHTML = formattedMessage;
      
      // Assemble message
      messageDiv.appendChild(avatarDiv);
      messageDiv.appendChild(contentDiv);
      
      // Add to chat
      chatMessages.appendChild(messageDiv);
      
      // Scroll to bottom
      scrollToBottom();
  }
  
  /**
   * Process message text to handle simple formatting
   * @param {string} text - Plain message text
   * @returns {string} - HTML formatted message
   */
  function processMessageText(text) {
      // Escape HTML first so replies can never inject markup
      const safe = String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      // Split into paragraphs
      const paragraphs = safe.split(/\n{2,}/);
      
      // Process each paragraph
      const processedParagraphs = paragraphs.map(paragraph => {
          if (!paragraph.trim()) return '';
          
          // Handle basic markdown-style formatting
          let processed = paragraph
              // Bold
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              // Italic
              .replace(/\*(.*?)\*/g, '<em>$1</em>')
              // Line breaks
              .replace(/\n/g, '<br>');
              
          return `<p>${processed}</p>`;
      });
      
      return processedParagraphs.join('');
  }
  
  /**
   * Show typing indicator
   */
  function showTypingIndicator() {
      if (typingIndicator) {
          typingIndicator.style.display = 'flex';
      }
  }
  
  /**
   * Hide typing indicator
   */
  function hideTypingIndicator() {
      if (typingIndicator) {
          typingIndicator.style.display = 'none';
      }
  }
  
  
   
  function scrollToBottom() {
      chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  // Initial scroll to bottom in case there are messages
  scrollToBottom();
}

// Make sure this is available globally for main.js
window.initializeChat = initializeChat;