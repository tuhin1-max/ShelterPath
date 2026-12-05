let tourLang = 'en';
let currentStep = 0;
let activeHighlightEl = null;

const tourContent = {
    en: {
        welcome: {
            title: 'Welcome to ShelterPath',
            subtitle: 'Real-Time Flood Evacuation Planner (C++ BFS & DFS)',
            desc: 'ShelterPath helps emergency responders find the shortest safe route to a flood shelter and identify isolated villages in real time using Graph Theory.',
            features: [
                { icon: '🛣️', title: 'BFS Shortest Route:', text: 'Finds the nearest reachable shelter with minimum road segments in O(V + E) time.' },
                { icon: '🚨', title: 'DFS Isolation Detection:', text: 'Splits the map into connected components to spot trapped villages needing rescue.' },
                { icon: '⚡', title: 'Live C++ Engine:', text: 'Every click sends real map data to the compiled C++ backend and updates instantly.' }
            ],
            skipBtn: 'Skip & Explore Map',
            startBtn: 'Start 30-Sec Tour →'
        },
        buttons: { prev: '← Back', next: 'Next →', finish: 'Finish Tour ✓' },
        steps: [
            {
                target: 'presetGroup',
                title: '1. Ready Flood Scenarios (Presets)',
                body: 'Switch between "Normal Flood", "Severe Isolation", and "All Clear" with one click to test different flood situations immediately.'
            },
            {
                target: 'mapContainer',
                title: '2. Interactive Real Map & 1-Click Flooding',
                body: 'Click any road line on the map to block (flood) or reopen it. Click any blue village circle to set it as the BFS starting point. Use the top-right layer icon to switch to Satellite or Dark Mode.'
            },
            {
                target: 'mapToolbar',
                title: '3. Build Your Own Map',
                body: 'Use these tools to place new Villages or Shelters anywhere on the map, then choose "+ Connect Road" and click two nodes to join them.'
            },
            {
                target: 'analyticsSidebar',
                title: '4. Live Analytics & C++ Console',
                body: 'View the BFS shortest evacuation route, safe vs. isolated village counts from DFS, and the exact raw output returned by the C++ executable below.'
            }
        ]
    },
    bn: {
        welcome: {
            title: 'ShelterPath-এ স্বাগতম',
            subtitle: 'রিয়েল-টাইম বন্যা আশ্রয়কেন্দ্র ও রুট প্ল্যানার (C++ BFS ও DFS)',
            desc: 'ShelterPath গ্রাফ অ্যালগরিদম ব্যবহার করে বন্যার সময় নিকটতম আশ্রয়কেন্দ্রের সবচেয়ে ছোট নিরাপদ রাস্তা খুঁজে বের করে এবং পানিবন্দী (বিচ্ছিন্ন) গ্রামগুলো চিহ্নিত করে।',
            features: [
                { icon: '🛣️', title: 'BFS শর্টেস্ট রুট:', text: 'O(V + E) সময়ে সবচেয়ে কম রাস্তায় নিকটতম আশ্রয়কেন্দ্রে যাওয়ার পথ দেখায়।' },
                { icon: '🚨', title: 'DFS বিচ্ছিন্ন গ্রাম শনাক্তকরণ:', text: 'কোন কোন গ্রাম বন্যার পানিতে আটকে পড়েছে তা আলাদা করে লাল রঙে দেখায়।' },
                { icon: '⚡', title: 'লাইভ C++ ইঞ্জিন:', text: 'ম্যাপে প্রতিটি ক্লিকের সাথে সাথে ব্যাকএন্ডে আসল C++ কোড রান হয়ে রেজাল্ট আপডেট হয়।' }
            ],
            skipBtn: 'বাদ দিন ও ম্যাপ দেখুন',
            startBtn: '৩০ সেকেন্ডের গাইড শুরু করুন →'
        },
        buttons: { prev: '← পেছনে', next: 'পরবর্তী →', finish: 'শেষ করুন ✓' },
        steps: [
            {
                target: 'presetGroup',
                title: '১. রেডি ডেমো সিনারিও (Presets)',
                body: 'এখানে ক্লিক করে এক সেকেন্ডেই "Normal Flood" (সাধারণ বন্যা), "Severe Isolation" (ভয়াবহ বন্যা), এবং "All Clear" পরিস্থিতি টেস্ট করতে পারবেন।'
            },
            {
                target: 'mapContainer',
                title: '২. রিয়েল ম্যাপ ও ১-ক্লিক রাস্তা বন্ধ করা',
                body: 'ম্যাপের যেকোনো রাস্তায় ক্লিক করলেই সেটি বন্যার পানিতে বন্ধ (লাল) বা খোলা হবে। যেকোনো গ্রামে ক্লিক করে সেটিকে শুরুর স্থান (Start) করতে পারবেন। ওপরের ডান কোণা থেকে Satellite বা Dark ম্যাপ বদলানো যাবে।'
            },
            {
                target: 'mapToolbar',
                title: '৩. নিজের মতো গ্রাম ও রাস্তা যোগ করুন',
                body: 'এই টুলবার দিয়ে ম্যাপের যেকোনো জায়গায় নতুন Village বা Shelter বসানো যাবে এবং "+ Connect Road" দিয়ে দুটি জায়গার মধ্যে নতুন রাস্তা যুক্ত করা যাবে।'
            },
            {
                target: 'analyticsSidebar',
                title: '৪. লাইভ অ্যানালিটিক্স ও C++ কনসোল',
                body: 'এখানে BFS-এর শর্টেস্ট রুট, DFS-এর নিরাপদ বনাম বিচ্ছিন্ন গ্রামের তালিকা এবং নিচে আসল C++ প্রোগ্রামের সরাসরি আউটপুট দেখা যাবে।'
            }
        ]
    }
};

function setTourLang(lang) {
    tourLang = lang;
    updateLangButtons();
    renderWelcomeModal();
    if (!document.getElementById('tourCard').classList.contains('hidden')) {
        renderTourStep();
    }
}

function updateLangButtons() {
    const activeCls = ['bg-teal-600', 'text-white'];
    const inactiveCls = ['text-slate-400', 'hover:text-white'];

    [['langBtnEn', 'langBtnBn'], ['tourLangEn', 'tourLangBn']].forEach(([enId, bnId]) => {
        const enBtn = document.getElementById(enId);
        const bnBtn = document.getElementById(bnId);
        if (!enBtn || !bnBtn) return;

        if (tourLang === 'en') {
            enBtn.classList.add(...activeCls);
            enBtn.classList.remove(...inactiveCls);
            bnBtn.classList.remove(...activeCls);
            bnBtn.classList.add(...inactiveCls);
        } else {
            bnBtn.classList.add(...activeCls);
            bnBtn.classList.remove(...inactiveCls);
            enBtn.classList.remove(...activeCls);
            enBtn.classList.add(...inactiveCls);
        }
    });
}

function renderWelcomeModal() {
    const w = tourContent[tourLang].welcome;
    document.getElementById('wmTitle').textContent = w.title;
    document.getElementById('wmSubtitle').textContent = w.subtitle;
    document.getElementById('wmDesc').textContent = w.desc;
    document.getElementById('wmSkipBtn').textContent = w.skipBtn;
    document.getElementById('wmStartBtn').textContent = w.startBtn;

    document.getElementById('wmFeatures').innerHTML = w.features.map(f => `
        <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/70">
            <span class="text-base leading-none mt-0.5">${f.icon}</span>
            <div class="text-slate-300 leading-relaxed">
                <span class="font-bold text-white">${f.title}</span> ${f.text}
            </div>
        </div>
    `).join('');
}

function openWelcomeModal() {
    endInteractiveTour();
    renderWelcomeModal();
    updateLangButtons();
    document.getElementById('welcomeModal').classList.remove('hidden');
}

function closeWelcomeModal() {
    document.getElementById('welcomeModal').classList.add('hidden');
    localStorage.setItem('shelterpath_seen_intro', 'true');
}

function startInteractiveTour() {
    closeWelcomeModal();
    currentStep = 0;
    document.getElementById('tourBackdrop').classList.remove('hidden');
    document.getElementById('tourCard').classList.remove('hidden');
    updateLangButtons();
    renderTourStep();
}

function clearHighlight() {
    if (activeHighlightEl) {
        activeHighlightEl.classList.remove('tour-highlight');
        activeHighlightEl = null;
    }
}

function renderTourStep() {
    clearHighlight();
    const data = tourContent[tourLang];
    const step = data.steps[currentStep];
    const total = data.steps.length;

    const targetEl = document.getElementById(step.target);
    if (targetEl) {
        targetEl.classList.add('tour-highlight');
        activeHighlightEl = targetEl;
    }

    document.getElementById('tourStepBadge').textContent =
        tourLang === 'en' ? `Step ${currentStep + 1} of ${total}` : `ধাপ ${currentStep + 1} / ${total}`;
    document.getElementById('tourTitle').textContent = step.title;
    document.getElementById('tourBody').textContent = step.body;

    const prevBtn = document.getElementById('tourPrevBtn');
    prevBtn.textContent = data.buttons.prev;
    prevBtn.style.visibility = currentStep === 0 ? 'hidden' : 'visible';

    const nextBtn = document.getElementById('tourNextBtn');
    nextBtn.textContent = currentStep === total - 1 ? data.buttons.finish : data.buttons.next;
}

function nextTourStep() {
    const total = tourContent[tourLang].steps.length;
    if (currentStep < total - 1) {
        currentStep++;
        renderTourStep();
    } else {
        endInteractiveTour();
    }
}

function prevTourStep() {
    if (currentStep > 0) {
        currentStep--;
        renderTourStep();
    }
}

function endInteractiveTour() {
    clearHighlight();
    document.getElementById('tourBackdrop').classList.add('hidden');
    document.getElementById('tourCard').classList.add('hidden');
}

// প্রথমবার ভিজিট করলে অটোমেটিক Welcome Modal দেখাবে
window.addEventListener('DOMContentLoaded', () => {
    updateLangButtons();
    if (!localStorage.getItem('shelterpath_seen_intro')) {
        openWelcomeModal();
    }
});