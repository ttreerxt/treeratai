const questions = [
    // --- Category 1: Evolution (AI vs GenAI) (8 questions) ---
    {
        question: "1. ข้อใดคือความแตกต่างหลักระหว่าง Traditional AI และ Generative AI?",
        options: ["Traditional AI สร้างข้อมูลใหม่ได้", "Generative AI เน้นการวิเคราะห์ข้อมูลเดิม", "Traditional AI เน้นการแยกแยะ/ทำนาย, Generative AI เน้นการสร้างสรรค์", "ไม่มีข้อแตกต่าง"],
        answer: 2,
        explanation: "Traditional AI เน้นวิเคราะห์ (Discriminative) ส่วน GenAI เน้นสร้างใหม่ (Generative)"
    },
    {
        question: "2. โมเดลประเภทใดจัดเป็น Traditional AI?",
        options: ["ChatGPT", "Spam Filter (ระบบกรองอีเมลขยะ)", "Midjourney", "Sora"],
        answer: 1,
        explanation: "Spam Filter เป็นการจำแนกประเภท (Classification) ซึ่งเป็น Traditional AI"
    },
    {
        question: "3. 'Generative AI' หมายถึงอะไร?",
        options: ["AI ที่สร้างไฟฟ้าได้", "AI ที่มีความรู้สึกนึกคิด", "AI ที่สามารถสร้างเนื้อหาใหม่ (Text, Image, etc.)", "AI ที่ใช้หุ่นยนต์ทำงานแทนคน"],
        answer: 2,
        explanation: "Generative AI คือ AI ที่สามารถ Generate ข้อมูลใหม่ๆ ออกมาได้"
    },
    {
        question: "4. พื้นฐานสำคัญของการฝึกฝน (Training) Generative AI คืออะไร?",
        options: ["ใช้ข้อมูลจำนวนน้อยมาก", "ใช้ข้อมูลมหาศาล (Big Data) เพื่อเรียนรู้รูปแบบ", "ไม่ต้องใช้ข้อมูลเลย", "ใช้การเขียนกฎ (Rule-based) ทั้งหมด"],
        answer: 1,
        explanation: "GenAI ต้องใช้ข้อมูลมหาศาลในการเรียนรู้ Pattern เพื่อสร้างสิ่งใหม่"
    },
    {
        question: "5. ข้อใดไม่ใช่ผลผลิต (Output) ของ Generative AI?",
        options: ["รูปภาพใหม่ที่ไม่เคยมีมาก่อน", "บทความวิชาการ", "การทำนายราคาหุ้นจากกราฟในอดีต", "เพลงที่แต่งขึ้นใหม่"],
        answer: 2,
        explanation: "การทำนาย (Prediction) จากข้อมูลเก่าเป็นงานถนัดของ Predictive/Traditional AI (แม้อาจมี overlap บ้าง แต่โดยหลักการคือการสร้าง vs ทำนาย)"
    },
    {
        question: "6. ยุคเริ่มต้นของ AI ก่อนมาเป็น GenAI มักถูกเรียกว่าอะไร?",
        options: ["Narrow AI / Weak AI", "Super AI", "General AI", "Future AI"],
        answer: 0,
        explanation: "AI ยุคก่อนมักเป็น Narrow AI ที่เก่งเฉพาะเรื่องใดเรื่องหนึ่ง"
    },
    {
        question: "7. การที่ AI สามารถ 'เรียนรู้' ได้ด้วยตัวเองจากข้อมูล เรียกว่าอะไร?",
        options: ["Machine Learning", "Data Mining", "Web Scraping", "Hard Coding"],
        answer: 0,
        explanation: "Machine Learning คือหัวใจสำคัญที่ทำให้ AI เรียนรู้จากข้อมูล"
    },
    {
        question: "8. ทำไม GenAI ถึงได้รับความนิยมอย่างมากในช่วงไม่กี่ปีที่ผ่านมา?",
        options: ["ราคาแพงขึ้น", "ใช้งานยากขึ้น", "เข้าถึงง่ายและสร้างผลลัพธ์ที่ใกล้เคียงมนุษย์มาก", "กฎหมายบังคับให้ใช้"],
        answer: 2,
        explanation: "ความสามารถที่ก้าวกระโดดและการเข้าถึงง่ายผ่าน Chatbot ทำให้ GenAI แพร่หลาย"
    },

    // --- Category 2: Mechanisms (How it Works) (8 questions) ---
    {
        question: "9. 'Foundation Model' คืออะไร?",
        options: ["โมเดลพื้นฐานสำหรับตึกระฟ้า", "โมเดล AI ขนาดใหญ่ที่เทรนด้วยข้อมูลหลากหลายและปรับใช้ได้หลายงาน", "โมเดลขนาดเล็กสำหรับแก้ปัญหาเฉพาะทาง", "ฐานข้อมูลทั่วไป"],
        answer: 1,
        explanation: "Foundation Model คือโมเดลรากฐานขนาดใหญ่ (เช่น GPT-4) ที่นำไปต่อยอดได้หลากหลาย"
    },
    {
        question: "10. สถาปัตยกรรม (Architecture) ที่เป็นเบื้องหลังความสำเร็จของ GPT คือ?",
        options: ["RNN", "CNN", "Transformer", "LSTM"],
        answer: 2,
        explanation: "Transformer เป็นสถาปัตยกรรมหลักที่ทำให้ LLM เข้าใจบริบทได้ดีเยี่ยม"
    },
    {
        question: "11. กลไก 'Attention Mechanism' ใน Transformer ช่วยเรื่องอะไร?",
        options: ["ช่วยให้ AI สนใจเฉพาะรูปภาพ", "ช่วยให้ AI ให้ความสำคัญกับความสัมพันธ์ของคำในประโยค", "ช่วยให้ประหยัดไฟ", "ช่วยแยกสี"],
        answer: 1,
        explanation: "Attention ช่วยให้โมเดลรู้ว่าคำไหนสัมพันธ์กับคำไหนในบริบท (เช่น 'มัน' หมายถึงอะไร)"
    },
    {
        question: "12. Diffusion Model นิยมใช้กับงานประเภทใด?",
        options: ["สร้างข้อความ", "สร้างรูปภาพ", "วิเคราะห์ตาราง excel", "เล่นเกมหมากรุก"],
        answer: 1,
        explanation: "Diffusion Model (เช่น Stable Diffusion) เป็นเทคนิคหลักในการสร้างรูปภาพ"
    },
    {
        question: "13. กระบวนการ 'Denoising' ใน Diffusion Model คืออะไร?",
        options: ["การเพิ่มเสียงรบกวน", "การลบสัญญาณรบกวน (Noise) เพื่อให้เกิดภาพที่ชัดเจน", "การลบไฟล์ทิ้ง", "การทำให้ภาพเบลอ"],
        answer: 1,
        explanation: "เริ่มจาก Noise แล้วค่อยๆ ลบ Noise ออก (Denoise) จนได้ภาพตามสั่ง"
    },
    {
        question: "14. 'Token' ในบริบทของ LLM (Large Language Model) คืออะไร?",
        options: ["เหรียญดิจิทัล", "หน่วยย่อยของข้อความที่ AI ประมวลผล (คำ หรือ ส่วนของคำ)", "รหัสผ่านเข้าเครื่อง", "ชื่อเรียกบอท"],
        answer: 1,
        explanation: "LLM อ่านและสร้างข้อความทีละ Token (ชิ้นส่วนของคำ)"
    },
    {
        question: "15. การปรับค่า 'Temperature' ในการใช้งาน LLM ส่งผลอย่างไร?",
        options: ["ทำให้คอมพิวเตอร์ร้อนขึ้น", "ปรับระดับความสุ่ม/ความคิดสร้างสรรค์ของคำตอบ", "ปรับความเร็วในการตอบ", "ปรับภาษา"],
        answer: 1,
        explanation: "Temperature สูง = มีความสุ่ม/สร้างสรรค์สูง, Temperature ต่ำ = แม่นยำ/ตรงไปตรงมา"
    },
    {
        question: "16. Multimodal AI หมายถึงอะไร?",
        options: ["AI ที่ทำงานได้หลายโหมด (รับข้อมูลได้ทั้งภาพ เสียง ข้อความ)", "AI ที่มีหลายหน้า", "AI ที่ใช้หลายคนสร้าง", "AI ราคาแพง"],
        answer: 0,
        explanation: "Multimodal คือรับและส่งข้อมูลได้หลายรูปแบบ เช่น ดูรูปแล้วตอบเป็นข้อความ"
    },

    // --- Category 3: Tools Landscape (8 questions) ---
    {
        question: "17. ChatGPT พัฒนาโดยบริษัทใด?",
        options: ["Google", "Meta", "OpenAI", "Microsoft"],
        answer: 2,
        explanation: "ChatGPT เป็นผลงานของ OpenAI"
    },
    {
        question: "18. เครื่องมือใดโดดเด่นเรื่องการสร้าง 'รูปภาพ' จากข้อความ?",
        options: ["ChatGPT (รุ่นฟรี)", "Midjourney", "GitHub Copilot", "Notion"],
        answer: 1,
        explanation: "Midjourney เป็นเครื่องมือยอดฮิตสำหรับ AI Image Generation"
    },
    {
        question: "19. Claude AI มีจุดเด่นเรื่องใดเมื่อเทียบกับคู่แข่ง?",
        options: ["สร้างวิดีโอเก่ง", "Context Window ขนาดใหญ่ (อ่านไฟล์ยาวๆ ได้ดี)", "สร้างเพลงได้", "ใช้งานได้เฉพาะบนมือถือ"],
        answer: 1,
        explanation: "Claude (โดย Anthropic) เด่นเรื่อง Context Window ที่รองรับข้อมูลนำเข้าได้เยอะมาก"
    },
    {
        question: "20. Sora (จาก OpenAI) เป็น AI ประเภทใด?",
        options: ["Text-to-Video", "Text-to-Audio", "Image-to-Text", "Code Generator"],
        answer: 0,
        explanation: "Sora เป็นโมเดลสร้างวิดีโอจากข้อความ (Text-to-Video)"
    },
    {
        question: "21. ถ้าอยากได้ AI ช่วยเขียนโค้ดโปรแกรม ควรใช้ตัวไหน?",
        options: ["Midjourney", "Suno", "GitHub Copilot", "Runway"],
        answer: 2,
        explanation: "GitHub Copilot ออกแบบมาเพื่อช่วยเขียนโค้ด (AI Pair Programmer)"
    },
    {
        question: "22. Gemini คือโมเดล AI ของค่ายใด?",
        options: ["Apple", "Amazon", "Google", "Facebook"],
        answer: 2,
        explanation: "Gemini คือโมเดลตัวเรือธงของ Google"
    },
    {
        question: "23. Stable Diffusion มีลักษณะเด่นที่แตกต่างจาก Midjourney คือ?",
        options: ["เป็น Open Source (สามารถดาวน์โหลดไปรันเองได้)", "สร้างภาพไม่ได้", "ต้องเสียเงินแพงกว่า", "สร้างได้แค่วิดีโอ"],
        answer: 0,
        explanation: "Stable Diffusion เป็น Open Source Model"
    },
    {
        question: "24. เครื่องมือ 'Suno' หรือ 'Udio' ใช้ทำอะไร?",
        options: ["สร้างเว็บไซต์", "สร้างดนตรี/เพลง", "สร้างโลโก้", "เขียนนิยาย"],
        answer: 1,
        explanation: "Suno และ Udio เป็น AI Music Generator"
    },

    // --- Category 4: Use Cases (8 questions) ---
    {
        question: "25. ในงาน Marketing, GenAI ช่วยทุ่นแรงเรื่องใดได้มากที่สุด?",
        options: ["เดินส่งเอกสาร", "ซ่อมคอมพิวเตอร์", "ร่าง Content / คิด Caption / สร้างรูปประกอบ", "เจรจาธุรกิจต่อหน้า"],
        answer: 2,
        explanation: "GenAI เก่งเรื่องการสร้างเนื้อหา (Content Creation)"
    },
    {
        question: "26. โปรแกรมเมอร์ใช้ GenAI ช่วยงานได้อย่างไร?",
        options: ["ช่วยพิมพ์สัมผัส", "ช่วย Debug (หาข้อผิดพลาด) และเขียน Boilerplate code", "ช่วยประกอบคอม", "ช่วยเลือกเก้าอี้ทำงาน"],
        answer: 1,
        explanation: "AI ช่วยหาบั๊กและเขียนโค้ดซ้ำๆ (Boilerplate) ได้เร็วมาก"
    },
    {
        question: "27. ในด้านการศึกษา GenAI สามารถทำหน้าที่เป็นอะไรได้?",
        options: ["ภารโรง", "Personal Tutor (ติวเตอร์ส่วนตัว)", "คนขับรถรับส่ง", "ผู้คุมสอบ"],
        answer: 1,
        explanation: "GenAI สามารถอธิบายบทเรียนและตอบคำถามนักเรียนได้ตลอด 24 ชม."
    },
    {
        question: "28. ธุรกิจ Customer Service นำ GenAI ไปใช้ทำอะไร?",
        options: ["AI Chatbot ตอบคำถามลูกค้าอัตโนมัติ", "หุ่นยนต์เสิร์ฟกาแฟ", "ระบบลงเวลาพนักงาน", "ทำความสะอาดออฟฟิศ"],
        answer: 0,
        explanation: "AI Chatbot ช่วยตอบคำถามพื้นฐานได้ทันที ลดภาระ Call Center"
    },
    {
        question: "29. ในงานออกแบบ (Design) GenAI ช่วยในขั้นตอนใดได้ดี?",
        options: ["ปริิ้นงาน", "สร้าง Moodboard / ไอเดียตั้งต้น", "ซื้ออุปกรณ์", "คุยลูกค้า"],
        answer: 1,
        explanation: "ช่วยสร้างภาพ Concept หรือ Moodboard ได้รวดเร็ว"
    },
    {
        question: "30. ประโยชน์ของ GenAI ในการสรุปการประชุม คือ?",
        options: ["บันทึกเสียงและสรุปประเด็นสำคัญให้อัตโนมัติ", "ช่วยชงกาแฟ", "ช่วยปิดไฟห้องประชุม", "ช่วยจองห้อง"],
        answer: 0,
        explanation: "AI สามารถ Transcribe (ถอดเสียง) และ Summarize (สรุป) ได้"
    },
    {
        question: "31. การใช้ AI ช่วยแปลภาษา (Translation) มีข้อดีคือ?",
        options: ["แปลได้ช้าแต่มั่นใจ", "แปลได้รวดเร็วและรองรับหลายภาษา", "ต้องใช้วุ้นแปลภาษา", "แปลได้แค่คำศัพท์"],
        answer: 1,
        explanation: "รวดเร็ว ปริมาณมาก และคุณภาพดีขึ้นเรื่อยๆ"
    },
    {
        question: "32. ในวงการ HR, GenAI ช่วยอะไรได้บ้าง?",
        options: ["ไล่พนักงานออก", "ช่วยร่าง Job Description / คัดกรอง Resume เบื้องต้น", "จ่ายเงินเดือนเงินสด", "จัดโต๊ะทำงาน"],
        answer: 1,
        explanation: "ช่วยร่างประกาศรับสมัครงานและสรุปข้อมูลผู้สมัคร"
    },

    // --- Category 5: Ethics & Limitations (8 questions) ---
    {
        question: "33. 'Hallucination' ในบริบทของ AI คืออะไร?",
        options: ["AI เจ็บป่วย", "AI เห็นผี", "อาการหลอนที่ AI จะให้ข้อมูลที่ผิดหรือไม่จริงด้วยความมั่นใจ", "AI ฝันกลางวัน"],
        answer: 2,
        explanation: "Hallucination คือการที่ AI มั่วข้อมูลขึ้นมาเองแต่ตอบอย่างมั่นใจ"
    },
    {
        question: "34. ทำไมต้องระวังเรื่อง 'Copyright' (ลิขสิทธิ์) ในงานจาก AI?",
        options: ["เพราะ AI ไม่มีเจ้าของ", "เพราะกฎหมายลิขสิทธิ์ต่องาน AI ยังไม่ชัดเจนในหลายประเทศ", "เพราะ AI ชอบขโมยของ", "ไม่ต้องระวัง ใช้ได้เลย"],
        answer: 1,
        explanation: "สถานะลิขสิทธิ์ของงาน AI ยังเป็นที่ถกเถียงและแตกต่างกันในแต่ละประเทศ"
    },
    {
        question: "35. 'Deepfake' คือความเสี่ยงเรื่องใด?",
        options: ["การปลอมแปลงใบหน้า/เสียง เพื่อหลอกลวง", "การดำน้ำลึก", "การปลอมลายเซ็น", "การแฮกข้อมูลบัตรเครดิต"],
        answer: 0,
        explanation: "Deepfake ใช้ AI สร้างภาพ/เสียงปลอมบุคคลเพื่อสร้างข่าวปลอมหรือหลอกลวง"
    },
    {
        question: "36. 'Bias' (อคติ) ใน AI เกิดจากสาเหตุใดเป็นหลัก?",
        options: ["AI นิสัยไม่ดี", "ข้อมูลที่ใช้เทรน (Training Data) มีอคติแฝงอยู่", "คนเขียนโปรแกรมกวนประสาท", "คอมพิวเตอร์เสีย"],
        answer: 1,
        explanation: "AI เรียนรู้จากข้อมูลมนุษย์ ถ้าข้อมูลมี Bias โมเดลก็จะมี Bias ตาม"
    },
    {
        question: "37. ข้อมูลใด 'ไม่ควร' ป้อนให้ Public AI Chatbot (เช่น ChatGPT ฟรี)?",
        options: ["สูตรอาหาร", "ความลับทางการค้า / ข้อมูลส่วนตัวลูกค้า", "เนื้อเพลง", "คำถามทั่วไป"],
        answer: 1,
        explanation: "ข้อมูลที่ป้อนอาจถูกนำไปเทรนต่อ ทำให้ข้อมูลลับรั่วไหลได้"
    },
    {
        question: "38. การแทนที่แรงงาน (Job Displacement) ด้วย AI ควรรับมืออย่างไร?",
        options: ["ประท้วงหยุดงาน", "Upskill / Reskill เพื่อทำงานร่วมกับ AI", "เลิกทำงาน", "ทำลายคอมพิวเตอร์"],
        answer: 1,
        explanation: "การปรับตัวเรียนรู้ทักษะใหม่ (Reskill) สำคัญที่สุดในการอยู่ร่วมกับ AI"
    },
    {
        question: "39. เราควรเชื่อข้อมูลจาก GenAI 100% หรือไม่?",
        options: ["เชื่อได้เลย มันฉลาด", "ไม่ควร ต้องตรวจสอบข้อมูล (Fact-check) เสมอ", "เชื่อครึ่งไม่เชื่อครึ่ง", "ห้ามเชื่อเลย"],
        answer: 1,
        explanation: "เนื่องจากมีโอกาสเกิด Hallucination จึงต้องตรวจสอบเสมอ"
    },
    {
        question: "40. หลักการ 'Responsible AI' หมายถึง?",
        options: ["AI ที่รับผิดชอบค่าใช้จ่าย", "การพัฒนาและใช้ AI อย่างมีความรับผิดชอบ คำนึงถึงจริยธรรมและผลกระทบสังคม", "AI ที่ทำงานตรงเวลา", "การใช้ AI ให้คุ้มค่า"],
        answer: 1,
        explanation: "คือแนวทางการใช้ AI โดยคำนึงถึงความถูกต้อง ปลอดภัย และเป็นธรรม"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const progressBarFill = document.querySelector('.progress-fill');
const quizContainer = document.getElementById('quiz-box');
const resultSection = document.getElementById('result-box');
const finalScoreEl = document.getElementById('final-score');
const resultMessageEl = document.getElementById('result-message');
const explanationEl = document.getElementById('explanation');

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
    updateProgress();
    quizContainer.style.display = 'block';
    resultSection.style.display = 'none';
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionEl.innerText = currentQuestion.question;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(index, currentQuestion.answer));
        optionsEl.appendChild(button);
    });
}

function resetState() {
    nextBtn.style.display = 'none';
    explanationEl.style.display = 'none';
    explanationEl.innerText = '';
    while (optionsEl.firstChild) {
        optionsEl.removeChild(optionsEl.firstChild);
    }
}

function selectAnswer(selectedIndex, correctIndex) {
    const buttons = optionsEl.children;

    // Disable all buttons
    for (let btn of buttons) {
        btn.disabled = true;
    }

    if (selectedIndex === correctIndex) {
        buttons[selectedIndex].classList.add('correct');
        score++;
    } else {
        buttons[selectedIndex].classList.add('incorrect');
        buttons[correctIndex].classList.add('correct');
    }

    // Show Explanation
    explanationEl.innerText = `💡 เฉลย: ${questions[currentQuestionIndex].explanation}`;
    explanationEl.style.display = 'block';

    // Show Next Button
    if (currentQuestionIndex < questions.length - 1) {
        nextBtn.style.display = 'inline-block';
        nextBtn.innerText = "ข้อถัดไป";
        nextBtn.onclick = () => {
            currentQuestionIndex++;
            updateProgress();
            showQuestion();
        };
    } else {
        nextBtn.style.display = 'inline-block';
        nextBtn.innerText = "ดูคะแนน";
        nextBtn.onclick = showScore;
    }
}

function updateProgress() {
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBarFill.style.width = `${progress}%`;
}

function showScore() {
    quizContainer.style.display = 'none';
    resultSection.style.display = 'block';

    finalScoreEl.innerText = `${score} / ${questions.length}`;

    let message = "";
    if (score >= 35) message = "สุดยอด! คุณคือผู้เชี่ยวชาญ GenAI 🚀";
    else if (score >= 25) message = "ทำได้ดีมาก! คุณมีความรู้แน่นปึ้ก 👍";
    else if (score >= 15) message = "ไม่เลวเลย! ศึกษาเพิ่มอีกนิดจะเก่งมาก 😉";
    else message = "พยายามอีกครั้งนะ! สู้ๆ ✌️";

    resultMessageEl.innerText = message;
}

document.addEventListener('DOMContentLoaded', startQuiz);
