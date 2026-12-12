# PROJECT BRIEF: "ZERO TO PROGRAMMING" (TikTok Explainer Video)

> **Repo layout:** place this file in the repo root together with the two LeetCode screenshots:
> 
> ```
> /
> ├── zero_to_programming_paper_morph_prompt.md
> ├── leetcode-problem.png
> └── leetcode-language-selector.png
> ```
> 
> The screenshots are referenced below with relative paths, so they render correctly on GitHub and in any Markdown viewer as long as the filenames match.

---

## 1. Output Specifications

|Item|Requirement|
|---|---|
|Format|Vertical 9:16 (1080x1920), TikTok-ready|
|Total duration|2:30 (150 seconds). Do not exceed 2:35.|
|Voiceover language|Taglish (Tagalog + English mix)|
|Voiceover tone|Calm, friendly, beginner-friendly, steady conversational pace, short pauses after key explanations|
|Visual style|"Paper Morph" paper-cutout animation. Every object looks like layered cut paper with visible paper texture, soft drop shadows, and slight edge thickness.|
|Background music|Light, upbeat instrumental, mixed well below the voiceover|
|Subtitles|Accurate, burned-in, matching the voiceover exactly. Keep inside the safe zone (about 250px clear at the bottom and 150px at the top, away from TikTok UI).|
|Text overlays|Highlighted KEYWORDS only, never the full spoken sentences|

---

## 2. Character (Must Stay Identical in Every Scene)

- One recurring paper-cutout student character (single design, defined once and reused).
- Keep the SAME hairstyle, clothing, body proportions, color palette, and paper texture in all scenes.
- Only the pose and facial expression may change.
- Required poses: standing, sitting with laptop, thinking, confused, reading, building, celebrating.
- Do NOT create a different character, outfit, or art style in any scene.

---

## 3. Three Visual Layers

1. **Paper character:** carries the story and reacts to mistakes, studying, and building.
2. **Original SVG logos:** use ONLY the supplied files/URLs in Section 4, as separate assets overlaid on top of the animation. Never redraw, restyle, recolor, distort, stretch, or generate lookalike logos. Animate them only with simple fade, slide, or uniform scale.
3. **Paper props and environments:** paper laptops, books, cards, arrows, storage boxes, roads, speech bubbles, and a magnifying glass.

---

## 4. Supplied Assets (Use Exactly These)

### Logos (SVG, keep as separate assets)

|Logo|Preview|URL|
|---|---|---|
|Python|<img src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/python/default.svg" width="60" alt="Python logo">|https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/python/default.svg|
|C|<img src="https://upload.wikimedia.org/wikipedia/commons/1/18/C_Programming_Language.svg" width="60" alt="C logo">|https://upload.wikimedia.org/wikipedia/commons/1/18/C_Programming_Language.svg|
|YouTube|<img src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" width="60" alt="YouTube logo">|https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg|
|Google|<img src="https://www.svgrepo.com/show/303108/google-icon-logo.svg" width="60" alt="Google logo">|https://www.svgrepo.com/show/303108/google-icon-logo.svg|
|ChatGPT|<img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/chatgpt.svg" width="60" alt="ChatGPT logo">|https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/chatgpt.svg|
|W3Schools|<img src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/w3schools/default.svg" width="60" alt="W3Schools logo">|https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/w3schools/default.svg|
|LeetCode|<img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/leetcode.svg" width="60" alt="LeetCode logo">|https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/leetcode.svg|

### Screenshots (uploaded alongside this file)

**Screenshot 1: LeetCode problem interface** (`leetcode-problem.png`)

[LeetCode problem interface](./leet-code-prob.png)

**Screenshot 2: LeetCode language selector** (`leetcode-language-selector.png`)

[LeetCode language selector](./lang-select.png)

Screenshots must be shown as-is: uncropped, unedited, and readable. Do not recreate them.

---

## 5. Global Rules (No Mistakes)

- **Logos:** undistorted, original proportions and colors, sharp, never baked into generated art.
- **Code:** real, correct, large, high-contrast monospaced font, readable on a phone. Keep every code example on screen for at least 3 seconds. Use ONLY the code given in this brief. Do not invent or alter code.
- **Spelling:** all on-screen text must be spelled exactly as written in this brief. No gibberish or garbled letters.
- **Interfaces:** use authentic-looking interfaces for technical content; use paper metaphors only for abstract concepts.
- **Motion:** gentle, smooth paper movement. Do not animate every word. Let visuals support the voiceover.
- **Transitions:** paper folding, tearing, sliding, unfolding. Each scene ends with the specified morph into the next one.
- **Consistency:** same character, same paper texture, same color palette across all 10 scenes.
- **Timing:** each scene must match its time window, and visuals must change in sync with the voiceover lines.

---

## 6. Scene-by-Scene Specification

### Scene 1: The Hook (0:00-0:10)

**Voiceover**

> "Gusto mo bang matuto ng programming? Kaso beginner ka at wala kang kahit anong background sa computer science?"
> 
> "Hayaan mo. Hindi mo kailangan maging expert sa computer para magsimula."
> 
> "Here's a simple roadmap na pwede mong sundan."

**Visuals**

- Character sits in front of a paper laptop (sitting-with-laptop pose, then confused expression).
- Question marks pop up above the head.
- A thick computer science textbook appears beside the character; the character looks intimidated.
- The book slides away and a paper roadmap unfolds across the screen.
- Title appears: **ZERO TO PROGRAMMING**

**Transition out:** the unfolded roadmap fills the frame and morphs into two language-selection cards.

---

### Scene 2: Choose Your First Language (0:10-0:23)

**Voiceover**

> "Step 1. Pumili ka muna ng isang programming language."
> 
> "Kung beginner ka, pwede mong subukan ang Python dahil madaling basahin ang syntax niya."
> 
> "Pero kung C ang ginagamit sa school mo, okay lang din. Ang importante, isa lang muna ang pagtuunan mo ng pansin para hindi ka malito."

**Visuals**

- Text label: **STEP 1**
- Character (standing/thinking pose) stands between two large paper cards.
- Left card: original Python SVG logo. Right card: original C SVG logo.
- Beneath each logo, show this code:

Python card:

```python
print("Hello World!")
```

C card:

```c
#include <stdio.h>

int main() {
    printf("Hello World!\n");
    return 0;
}
```

- Character considers both cards, then picks one (Python).
- The unselected card slides to the side (it does NOT disappear), showing that either language is a valid starting point.

**Transition out:** the selected card folds into a paper laptop.

---

### Scene 3: Set Up Your Tools (0:23-0:35)

**Voiceover**

> "Step 2. I-install mo ang mga kailangan mong tools para makapagsulat at makapag-run ng code."
> 
> "Maghanap ka sa YouTube ng tutorial kung paano mag-install ng Python, o kung paano mag-set up ng C compiler."
> 
> "Huwag kang magmadali. Sundan mo lang nang maayos ang bawat instruction."

**Visuals**

- Text label: **STEP 2**
- Paper laptop opens.
- YouTube search bar appears with the exact text: **How to install Python for beginners**. The original YouTube SVG logo sits beside it.
- A simple installation window appears on the laptop screen.
- Character follows the steps, then places a paper checkmark beside the word **Installed**.

**Transition out:** the checkmark turns into a blinking cursor inside a code editor.

---

### Scene 4: Write Your First Program (0:35-0:50)

**Voiceover**

> "Step 3. Gumawa ka ng basic na Hello World program."
> 
> "Simple lang muna ang goal mo: matutunan kung paano magsulat at magpatakbo ng code."
> 
> "Kapag may error, huwag kang matakot. Basahin mo muna ang error message. Pwede mo itong i-Google o itanong sa ChatGPT o ibang AI tool."
> 
> "Normal lang magkamali habang nag-aaral."

**Visuals**

- Text label: **STEP 3**
- Character types this code in the editor:

```python
print("Hello World!")
```

- Program runs; output shows: **HELLO WORLD!**
- Second attempt (intentional mistake, missing closing quote):

```python
print("Hello World!)
```

- A paper error warning appears reading: **SyntaxError**
- Character looks confused, then picks up a magnifying glass.
- Original Google SVG logo and original ChatGPT SVG logo slide in.
- Search prompt displayed: **What does this error mean?**
- Character reads an explanation (reading pose). Do NOT show the character blindly copying a solution.

**Transition out:** the magnifying glass becomes a round paper window that reveals an open tutorial book.

---

### Scene 5: Learn the Fundamentals (0:50-1:15)

**Voiceover**

> "Step 4. Pumili ka ng isang tutorial sa YouTube, o kaya naman gamitin mo ang W3Schools."
> 
> "Aralin mo muna ang fundamentals. Ito ang mga basic concepts na magiging foundation mo sa programming."
> 
> "Start with variables, kung saan ka nag-i-store ng information."
> 
> "Conditions, para makapagdesisyon ang program depende sa isang situation."
> 
> "Loops, para maulit ang isang instruction."
> 
> "Functions, para makagawa ka ng reusable blocks of code."
> 
> "At arrays, para makapag-store ka ng maraming values."
> 
> "Huwag mong piliting aralin lahat sa isang araw. Take your time, at siguraduhing naiintindihan mo ang bawat concept bago lumipat sa susunod."

**Visuals**

- Text label: **STEP 4**
- Character opens a paper book (reading pose).
- Original YouTube SVG and original W3Schools SVG appear near the tutorial options.
- Each concept appears exactly when it is spoken, with its keyword label:

|Keyword|Paper metaphor|
|---|---|
|**VARIABLES**|A labeled paper storage box containing a value|
|**CONDITIONS**|A road fork marked YES and NO|
|**LOOPS**|A circular arrow showing an action repeating|
|**FUNCTIONS**|A small paper machine that takes input and produces output|
|**ARRAYS**|A row of numbered storage boxes (0, 1, 2, 3)|

- Character places each concept onto a growing learning roadmap.

**Transition out:** the row of array boxes stretches across the screen and becomes a row of coding challenge cards.

---

### Scene 6: Practice Your Logic (1:15-1:30)

**Voiceover**

> "Step 5. Kapag naiintindihan mo na ang basics, panahon na para mag-practice."
> 
> "Pwede kang pumunta sa LeetCode at magsimula sa Easy problems."
> 
> "Basahin muna ang problem. Subukan mong intindihin kung ano ang hinihinging output, mag-isip ng solution, at saka mo isulat ang code."
> 
> "Don't worry kung hindi mo agad ma-solve. Ang importante, nasasanay kang mag-isip at mag-solve ng problems."

**Visuals**

- Text label: **STEP 5**
- Original LeetCode SVG logo.
- Show LeetCode Screenshot 1 as the interface reference:

[LeetCode problem interface](https://claude.ai/chat/leetcode-problem.png)

- A problem card labeled **EASY**.
- Character reads the problem, sketches a solution on paper, then types it.
- A wrong attempt is crossed out, followed by a successful attempt.
- Briefly show LeetCode Screenshot 2 (language selector):

[LeetCode language selector](https://claude.ai/chat/leetcode-language-selector.png)

**Transition out:** the successful-submission checkmark expands into a paper project window.

---

### Scene 7: Build Your Own Projects (1:30-1:47)

**Voiceover**

> "Step 6. Kapag marami ka nang na-practice na problems, oras na para gumawa ng app!"
> 
> "Maghanap ka sa Google ng 'basic apps to build for beginners' gamit ang programming language na pinag-aaralan mo."
> 
> "Start with simple applications gaya ng calculator, to-do list, o number guessing game."
> 
> "Try mong gumawa ng at least three to five small projects."
> 
> "Dito mo masusubukan kung kaya mo nang gamitin sa actual projects ang mga concepts na pinag-aralan mo."

**Visuals**

- Text label: **STEP 6**
- Paper search bar with the exact text: **basic apps to build for beginners in Python**
- Three paper project cards emerge: **Calculator**, **To-do list**, **Number guessing game**.
- Character (building pose) assembles paper components into each project.
- A progress counter moves **1/5**, then **3/5**, then **5/5**.

**Transition out:** the finished project cards stack into a single paper application; the character looks at the finished work.

---

### Scene 8: Test What You've Learned (1:47-2:00)

**Voiceover**

> "Step 7. Ito ang isang magandang paraan para malaman kung naiintindihan mo talaga ang ginagawa mo."
> 
> "Subukan mong buuin ulit ang isa sa mga projects mo, pero this time, without a tutorial or copying AI-generated code."
> 
> "Kung kaya mo nang gawin ito at maintindihan kung paano gumagana ang bawat part, congrats!"
> 
> "At kung nahihirapan ka, okay lang. Balikan mo lang ang lessons mo at subukan ulit."

**Visuals**

- Text label: **STEP 7**
- Completed calculator application shown.
- A large paper eraser wipes away the code but leaves the project idea visible.
- Character rebuilds the app from scratch.
- A progress bar fills up.
- Character celebrates (celebrating pose) when the app works.

**Transition out:** the progress bar becomes a speech bubble containing an AI icon.

---

### Scene 9: Use AI Wisely (2:00-2:15)

**Voiceover**

> "Ngayon, paano naman ang AI?"
> 
> "Hindi masamang gumamit ng AI. Pero huwag mong hayaan na ito na ang gumawa ng lahat para sa'yo."
> 
> "Gamitin mo ito para magpaliwanag ng concepts, tumulong maghanap ng errors, o pabilisin ang development."
> 
> "Fundamentals muna ang unahin. Use AI as your assistant, hindi replacement."

**Visuals**

- Character works beside a paper robot.
- Robot offers a complete block of code.
- Character pauses, examines the code, and asks the robot to explain it.
- They work together on the project.
- Large text displayed: **AI IS YOUR ASSISTANT, NOT YOUR REPLACEMENT.**

**Transition out:** the speech bubble folds into the final roadmap.

---

### Scene 10: Closing (2:15-2:30)

**Voiceover**

> "So, gaano katagal bago ka matutong mag-program?"
> 
> "Pwede kang magkaroon ng basic understanding in a few weeks or months. Pero depende pa rin 'yan sa oras na inilalaan mo sa pag-aaral at pagpa-practice."
> 
> "Huwag mong ikumpara ang progress mo sa iba."
> 
> "Start small, practice consistently, and don't give up."
> 
> "May specific programming language ka bang gustong matutunan? Comment mo sa baba, at baka gawan natin 'yan ng tutorial sa susunod!"
> 
> "Good luck, future programmer!"

**Visuals**

- Character walks along the completed paper roadmap carrying a laptop.
- Earlier objects appear briefly along the path: language cards, book, code editor, challenge card, project.
- Character reaches the end of the road and turns toward the viewer.
- Final screen text: **START SMALL. KEEP BUILDING.**
- Smaller text: **Follow for more beginner programming tutorials.**

---

## 7. Final Quality Checklist (Verify Before Delivering)

- [ ] Same character design in all 10 scenes
- [ ] All 7 logos are the original supplied SVGs, undistorted, and not redrawn
- [ ] All code matches this brief exactly and is readable on a phone
- [ ] All on-screen text is spelled exactly as written here
- [ ] Both LeetCode screenshots are shown unedited
- [ ] Voiceover is in Taglish, calm, and matches the script word for word
- [ ] Subtitles are accurate and inside the safe zone
- [ ] Each scene fits its time window; the total is about 2:30
- [ ] Every scene ends with its specified paper-morph transition
- [ ] Music stays below the voiceover