document.addEventListener("DOMContentLoaded", () => {
    // Nav Navigation Configuration
    const tools = {
        'title-generator': {
            title: 'AI Title Generator',
            description: 'Create click-worthy, SEO-optimized titles for your videos.'
        },
        'description-generator': {
            title: 'AI Description Generator',
            description: 'Generate structured video descriptions with CTAs and formatting.'
        },
        'tags-generator': {
            title: 'AI Tags Generator',
            description: 'Extract and build relevant tags to improve organic discoverability.'
        },
        'script-generator': {
            title: 'AI Script Generator',
            description: 'Create detailed outlines, hooks, and narrative structures for your content.'
        }
    };

    // DOM Elements
    const navButtons = document.querySelectorAll('.nav-btn');
    const toolForms = document.querySelectorAll('.tool-form');
    const toolTitle = document.getElementById('tool-title');
    const toolDescription = document.getElementById('tool-description');
    const outputContent = document.getElementById('output-content');
    const copyBtn = document.getElementById('copy-btn');
    const loader = document.getElementById('loader');

    // Tab Switching Logic
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-target');

            // Set Active Menu Option
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Swap forms
            toolForms.forEach(form => form.classList.remove('active-form'));
            document.getElementById(`${target.split('-')[0]}-form`).classList.add('active-form');

            // Update Headers
            toolTitle.textContent = tools[target].title;
            toolDescription.textContent = tools[target].description;

            // Clear Output State
            resetOutput();
        });
    });

    // Reset Output Panel
    function resetOutput() {
        outputContent.className = 'output-placeholder';
        outputContent.innerHTML = 'Your generated results will appear here. Select a tool, fill in the parameters, and click Generate.';
        copyBtn.disabled = true;
        copyBtn.textContent = 'Copy All';
    }

    // Loader visibility toggler
    function toggleLoader(show) {
        if (show) {
            loader.classList.remove('hidden');
        } else {
            loader.classList.add('hidden');
        }
    }

    // Copy to Clipboard feature
    copyBtn.addEventListener('click', () => {
        const textToCopy = outputContent.innerText;
        navigator.clipboard.writeText(textToCopy).then(() => {
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = 'Copy All';
            }, 2000);
        }).catch(err => {
            console.error('Could not copy text: ', err);
        });
    });

    // Submit Action Handlers
    document.getElementById('title-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const topic = document.getElementById('title-topic').value;
        const keywords = document.getElementById('title-keywords').value;
        const tone = document.getElementById('title-tone').value;
        const audience = document.getElementById('title-audience').value || 'general viewer';

        simulateAiProcessing(() => {
            const results = generateMockTitles(topic, keywords, tone, audience);
            displayOutput(results, 'text-list');
        });
    });

    document.getElementById('description-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const topic = document.getElementById('desc-topic').value;
        const keywords = document.getElementById('desc-keywords').value;
        const cta = document.getElementById('desc-cta').value;
        const links = document.getElementById('desc-links').value;

        simulateAiProcessing(() => {
            const result = generateMockDescription(topic, keywords, cta, links);
            displayOutput(result, 'pre-text');
        });
    });

    document.getElementById('tags-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const topic = document.getElementById('tags-topic').value;
        const category = document.getElementById('tags-category').value;

        simulateAiProcessing(() => {
            const results = generateMockTags(topic, category);
            displayOutput(results, 'badge-list');
        });
    });

    document.getElementById('script-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const topic = document.getElementById('script-topic').value;
        const duration = document.getElementById('script-duration').value;
        const pacing = document.getElementById('script-pacing').value;

        simulateAiProcessing(() => {
            const result = generateMockScript(topic, duration, pacing);
            displayOutput(result, 'pre-text');
        });
    });

    // Utility function mimicking network delay
    function simulateAiProcessing(callback) {
        toggleLoader(true);
        setTimeout(() => {
            toggleLoader(false);
            callback();
            copyBtn.disabled = false;
        }, 1200);
    }

    // Render output layout formats
    function displayOutput(data, format) {
        outputContent.innerHTML = '';
        outputContent.className = 'output-container';

        if (format === 'text-list') {
            data.forEach((item, index) => {
                const div = document.createElement('div');
                div.className = 'output-item';
                div.innerHTML = `<strong>Option ${index + 1}:</strong> ${item}`;
                outputContent.appendChild(div);
            });
        } else if (format === 'badge-list') {
            const wrapper = document.createElement('div');
            wrapper.style.padding = '0.5rem 0';
            data.forEach(item => {
                const span = document.createElement('span');
                span.className = 'tag-badge';
                span.textContent = item;
                wrapper.appendChild(span);
            });
            outputContent.appendChild(wrapper);
            
            // Add a clean flat string output copy-paste convenience below tags
            const rawBox = document.createElement('div');
            rawBox.style.marginTop = '1.5rem';
            rawBox.style.paddingTop = '1rem';
            rawBox.style.borderTop = '1px solid var(--border-color)';
            rawBox.innerHTML = `<label style="display:block; margin-bottom: 0.5rem;">Raw Comma-Separated List</label>
                                <textarea readonly rows="3" style="font-size:0.85rem;">${data.join(', ')}</textarea>`;
            outputContent.appendChild(rawBox);
        } else if (format === 'pre-text') {
            const pre = document.createElement('pre');
            pre.style.fontFamily = 'inherit';
            pre.style.whiteSpace = 'pre-wrap';
            pre.textContent = data;
            outputContent.appendChild(pre);
        }
    }

    /* 
       Dynamic Context-Aware Generators
    */

    function generateMockTitles(topic, keywords, tone, audience) {
        const keywordArr = keywords ? keywords.split(',').map(k => k.trim()) : [topic];
        const key = keywordArr[0] || topic;

        if (tone === 'clickbait') {
            return [
                `I Tried ${topic} For 30 Days (And It Changed Everything)`,
                `The Hidden Truth About ${key} Nobody Tells You!`,
                `Don't Choose ${key} Until You Watch This Video!`,
                `This Simple ${key} Trick Changed My Life Forever`,
                `How I Mastered ${key} In Under 24 Hours!`
            ];
        } else if (tone === 'educational') {
            return [
                `An Ultimate Guide to ${topic} for Beginners`,
                `Understanding ${key}: Core Principles & Best Practices`,
                `Step-by-Step Tutorial: Mastering ${key} in 2025`,
                `How to Implement ${key} (A Professional Roadmap)`,
                `The Mechanics of ${key}: A Deep Dive Exploration`
            ];
        } else if (tone === 'dramatic') {
            return [
                `The Dark Reality of ${topic}`,
                `How ${key} almost ruined everything for me...`,
                `The Downfall and Rise of ${key}`,
                `We Need to Talk About ${key}`,
                `Why ${key} is a blessing and a curse.`
            ];
        } else {
            return [
                `${topic} - Essential Walkthrough`,
                `Mastering ${key} Easily`,
                `Introduction to ${key}`,
                `How To Use ${key} Effectively`,
                `${key}: Quick Setup Guide`
            ];
        }
    }

    function generateMockDescription(topic, keywords, cta, links) {
        const date = new Date().getFullYear();
        let ctaSection = '';

        if (cta === 'subscribe') {
            ctaSection = `🔔 Don't forget to subscribe to the channel for more videos updates like this: ${links || '[Your Subscription Link Here]'}`;
        } else if (cta === 'link') {
            ctaSection = `🔗 Find more details and resources discussed here: ${links || '[Your Link Here]'}`;
        } else {
            ctaSection = `💬 What are your thoughts on ${topic}? Drop a comment below; I read and reply to everyone!`;
        }

        const keywordText = keywords ? `\nFeatured topics in this video include: ${keywords}` : '';

        return `Welcome back to the channel! In this video, we are diving deep into: "${topic}".

We will cover the essentials, explore modern approaches, and look at the actual workflow you need to know in ${date}. This video is structured to save you time. 

${ctaSection}

⏱️ TIMESTAMPS
0:00 - Introduction & Context
1:15 - Core Concepts
3:45 - Practical Demo
7:20 - Common Pitfalls & Mistakes
9:50 - Summary & Next Steps
${keywordText}

---
Disclaimer: Some of the links listed here might be affiliate links which support the channel at no extra cost to you. Under section 107 of the Copyright Act 1976, allowance is made for "fair use" for purposes such as criticism, comment, news reporting, teaching, scholarship, and research.`;
    }

    function generateMockTags(topic, category) {
        const cleanTopic = topic.replace(/[^\w\s]/gi, '').toLowerCase();
        const baseWords = cleanTopic.split(' ').filter(word => word.length > 2);
        
        const generalTags = {
            tech: ['coding', 'developer', 'software', 'tutorial', 'tech reviews', 'programming', 'code', 'how-to', 'engineering', 'it'],
            education: ['education', 'learning', 'how to', 'academic', 'explained', 'crash course', 'mindset', 'tutorial', 'quick guide'],
            lifestyle: ['vlog', 'daily routine', 'minimalism', 'productivity', 'day in the life', 'organization', 'creative', 'lifestyle design'],
            gaming: ['gameplay', 'lets play', 'walkthrough', 'gaming setup', 'twitch highlights', 'speedrun', 'honest review', 'secrets', 'glitch'],
            finance: ['investing', 'passive income', 'business model', 'personal finance', 'stocks', 'side hustle', 'budgeting', 'market analysis']
        };

        const tags = [];
        
        // Add exact phrases
        if (baseWords.length > 0) {
            tags.push(topic.substring(0, 40));
            tags.push(baseWords.slice(0, 3).join(' '));
        }

        // Add single keywords
        baseWords.forEach(word => {
            if (word.length > 3) tags.push(word);
        });

        // Add categorical tags
        const categoryList = generalTags[category] || generalTags['tech'];
        categoryList.slice(0, 8).forEach(tag => tags.push(tag));

        // Generate tailored long-tail variations
        if (baseWords.length >= 2) {
            tags.push(`${baseWords[0]} ${baseWords[1]} guide`);
            tags.push(`best ${baseWords[0]} tutorial`);
            tags.push(`how to use ${baseWords[1]}`);
        }

        // Return deduplicated tags
        return [...new Set(tags)].slice(0, 16);
    }

    function generateMockScript(topic, duration, pacing) {
        let durationText = 'around 5 minutes';
        let sectionCount = 3;

        if (duration === 'short') {
            durationText = '60 seconds';
            sectionCount = 1;
        } else if (duration === 'long') {
            durationText = '10 minutes';
            sectionCount = 5;
        }

        let pacingInstructions = 'Deliver naturally, maintaining comfortable pauses after key ideas.';
        if (pacing === 'fast') {
            pacingInstructions = 'Maintain very high energy. Minimal pauses between sentences. Punchy and fast transitions.';
        } else if (pacing === 'conversational') {
            pacingInstructions = 'Use anecdotal tone. Actively talk to the camera as if speaking with a close colleague.';
        }

        let script = `===========================================
VIDEO SCRIPT OUTLINE & INTRO TRANSCRIPT
Topic: ${topic}
Target Duration: ${durationText}
Pacing Guidelines: ${pacingInstructions}
===========================================

[0:00 - HOOK / OPENING]
(Visual: Close-up frame, energetic gesture or direct question)
"Have you ever wondered why most people struggle with ${topic}? It's not because it's inherently difficult, but because they focus on the wrong details."

[0:15 - THE INTRO]
"Today we are cutting through the noise. We are breaking down everything you need to know step-by-step so you can start seeing results immediately."

[0:45 - VALUE PROPOSITION]
"If you want to save time and skip the trial-and-error, hit that subscribe button, and let's jump right into step one."

[SECTION 1: THE CORE PROBLEM]
- Outline: Focus on introducing why traditional approaches fail.
- Key Visual: Screenshot or dynamic screen recording of the old way vs the new way.
- Key Quote to deliver: "The real issue is that most resources don't give you the practical context."

${sectionCount > 1 ? `[SECTION 2: STEP-BY-STEP SOLUTION]
- Outline: Walk through the primary framework or methodology.
- Key Visual: Process breakdown chart, bullet list overlays.
- Key Quote to deliver: "This single adjustment makes a massive difference."` : ''}

${sectionCount > 3 ? `[SECTION 3: CASE STUDY & PRACTICAL SCENARIO]
- Outline: Demonstrate a real-world example of this concept in play.
- Key Visual: Hands-on walk-through, detailed metrics/code.

[SECTION 4: ADVANCED STRATEGY]
- Outline: Share one little-known trick or nuance for advanced viewers.
- Key Visual: High-level overview overlay.` : ''}

[OUTRO / CALL TO ACTION]
"Now that you know how to handle ${topic}, your next logical step is to optimize the final workflow. I cover exactly how to do that in this next video on screen right now. Click there, and I will see you there!"

[FADE TO OUTRO END SCREEN]`;

        return script;
    }
});