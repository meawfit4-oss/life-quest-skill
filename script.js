
const missions = {
  psychology: {
    title: "Psychology",
    scenario: "เพื่อนร่วมชั้นคนหนึ่งเงียบผิดปกติ ทั้งที่ปกติเป็นคนพูดเก่ง คุณจะทำอย่างไร?",
    choices: [
      {
        text: "ถามเขาว่าเกิดอะไรขึ้น",
        feedback: "แสดงความใส่ใจ แต่ควรถามโดยไม่กดดันและเปิดโอกาสให้เขาเลือกว่าจะเล่าหรือไม่"
      },
      {
        text: "สังเกตสถานการณ์ก่อน แล้วหาโอกาสพูดคุย",
        feedback: "ช่วยให้คุณไม่ด่วนสรุปจากพฤติกรรมเพียงครั้งเดียว และคำนึงถึงบริบท"
      },
      {
        text: "ปล่อยให้เขาอยู่คนเดียว",
        feedback: "การเคารพพื้นที่ส่วนตัวเป็นเรื่องดี แต่ยังสามารถแสดงความห่วงใยอย่างเหมาะสมได้"
      }
    ]
  },

  social: {
    title: "Social Intelligence",
    scenario: "เพื่อนพูดแทรกคุณหลายครั้งระหว่างสนทนา คุณจะรับมืออย่างไร?",
    choices: [
      {
        text: "พูดเสียงดังขึ้นเพื่อให้ตัวเองได้พูด",
        feedback: "คุณกำลังรักษาพื้นที่ในการสนทนา แต่การเพิ่มเสียงอาจทำให้เกิดการแข่งขันกันพูด"
      },
      {
        text: "บอกอย่างสุภาพว่า ขอพูดให้จบก่อนนะ",
        feedback: "เป็นการสื่อสารตรงไปตรงมาและรักษาขอบเขตของตัวเอง"
      },
      {
        text: "หยุดพูดและปล่อยให้เพื่อนพูดต่อ",
        feedback: "ช่วยลดความขัดแย้งในระยะสั้น แต่หากเกิดซ้ำ คุณควรสื่อสารความต้องการของตัวเอง"
      }
    ]
  },

  thinking: {
    title: "Critical Thinking",
    scenario: "คุณได้รับข้อมูลเกี่ยวกับกำหนดส่งเอกสารจากเพื่อนและรุ่นพี่ แต่ข้อมูลไม่ตรงกัน คุณจะทำอย่างไร?",
    choices: [
      {
        text: "เชื่อคนที่บอกก่อน",
        feedback: "การได้รับข้อมูลก่อน ไม่ได้หมายความว่าข้อมูลนั้นถูกต้อง"
      },
      {
        text: "ตรวจสอบประกาศหรือสอบถามสำนักงานโดยตรง",
        feedback: "เป็นการตรวจสอบกับแหล่งข้อมูลที่เกี่ยวข้องโดยตรง ช่วยลดความเสี่ยงจากข้อมูลผิด"
      },
      {
        text: "เลือกข้อมูลที่คนส่วนใหญ่เชื่อ",
        feedback: "การถามหลายคนช่วยเพิ่มข้อมูล แต่เสียงส่วนใหญ่ไม่ได้รับประกันความถูกต้อง"
      }
    ]
  },

  decision: {
    title: "Decision Making",
    scenario: "คุณมีงานสำคัญสองอย่างที่ต้องทำวันนี้ แต่มีเวลาเหลือจำกัด คุณจะตัดสินใจอย่างไร?",
    choices: [
      {
        text: "ทำงานที่ง่ายที่สุดก่อน",
        feedback: "ช่วยสร้างความคืบหน้าได้เร็ว แต่ควรพิจารณาความสำคัญและกำหนดส่งด้วย"
      },
      {
        text: "ประเมินกำหนดส่ง ความสำคัญ และเวลาที่ต้องใช้",
        feedback: "เป็นการตัดสินใจโดยใช้ข้อมูลและข้อจำกัดจริง"
      },
      {
        text: "ทำทั้งสองอย่างสลับกัน",
        feedback: "อาจทำให้รู้สึกว่ากำลังคืบหน้าทั้งคู่ แต่การสลับงานบ่อยอาจลดสมาธิ"
      }
    ]
  }
};

// DAILY QUEST: 7-DAY MIXED ROTATION

const dailyMissions = [
  {
    category: "Psychology",
    title: "เข้าใจพฤติกรรมมนุษย์",
    scenario: "เพื่อนคนหนึ่งตอบข้อความสั้นกว่าปกติ คุณยังไม่รู้ว่าเกิดอะไรขึ้น คุณควรทำอย่างไร?",
    choices: [
      {
        text: "สรุปว่าเขาไม่พอใจเรา",
        feedback: "นี่เป็นการตีความก่อนมีหลักฐาน ควรแยกข้อเท็จจริงออกจากความคิดของเรา"
      },
      {
        text: "ถามอย่างสุภาพว่าเขาสะดวกคุยไหม",
        feedback: "เป็นการเปิดโอกาสให้สื่อสารโดยไม่ด่วนตัดสิน และเคารพความพร้อมของอีกฝ่าย"
      },
      {
        text: "ส่งข้อความซ้ำหลายครั้ง",
        feedback: "อาจเพิ่มแรงกดดัน ควรให้เวลาอีกฝ่ายตอบตามความสะดวก"
      }
    ]
  },
  {
    category: "Social Intelligence",
    title: "การทำงานร่วมกับผู้อื่น",
    scenario: "สมาชิกในกลุ่มไม่ส่งงานตามกำหนด ทำให้ส่วนของคุณล่าช้า คุณจะจัดการอย่างไร?",
    choices: [
      {
        text: "ตำหนิเขาต่อหน้าทุกคน",
        feedback: "อาจทำให้เกิดความขัดแย้ง ควรเริ่มจากการพูดคุยถึงปัญหาและผลกระทบ"
      },
      {
        text: "สอบถามความคืบหน้าและตกลงกำหนดเวลาใหม่",
        feedback: "ช่วยให้เห็นข้อเท็จจริง ประเมินปัญหา และสร้างข้อตกลงที่ชัดเจน"
      },
      {
        text: "ทำงานของเขาแทนทั้งหมด",
        feedback: "อาจช่วยให้งานเดินต่อ แต่ทำให้ภาระไม่สมดุล ควรแบ่งหน้าที่ใหม่อย่างชัดเจน"
      }
    ]
  },
  {
    category: "Critical Thinking",
    title: "ตรวจสอบข้อมูล",
    scenario: "คุณเห็นข่าวสำคัญในสื่อสังคมออนไลน์ แต่ไม่ทราบว่าใครเป็นผู้เผยแพร่ คุณจะทำอย่างไร?",
    choices: [
      {
        text: "แชร์ทันทีเพื่อให้คนอื่นรู้",
        feedback: "การเผยแพร่ข้อมูลที่ยังไม่ตรวจสอบอาจทำให้เกิดความเข้าใจผิด"
      },
      {
        text: "ตรวจสอบแหล่งที่มาและเปรียบเทียบข้อมูล",
        feedback: "ช่วยประเมินความน่าเชื่อถือและลดโอกาสเชื่อข้อมูลที่ผิด"
      },
      {
        text: "เชื่อเพราะมีคนกดถูกใจจำนวนมาก",
        feedback: "จำนวนการกดถูกใจไม่ได้เป็นหลักฐานยืนยันความถูกต้อง"
      }
    ]
  },
  {
    category: "Decision Making",
    title: "การจัดลำดับความสำคัญ",
    scenario: "คุณมีงานสองชิ้น งานหนึ่งส่งพรุ่งนี้ อีกงานส่งอีกหนึ่งสัปดาห์ คุณจะเริ่มอย่างไร?",
    choices: [
      {
        text: "เลือกงานที่ชอบมากกว่า",
        feedback: "ความสนใจช่วยสร้างแรงจูงใจ แต่ควรพิจารณากำหนดส่งและเวลาที่ต้องใช้ด้วย"
      },
      {
        text: "ประเมินความเร่งด่วนและแบ่งเวลา",
        feedback: "ช่วยให้จัดลำดับงานจากข้อจำกัดจริง และลดความเสี่ยงส่งงานไม่ทัน"
      },
      {
        text: "รอให้มีแรงจูงใจก่อน",
        feedback: "การรอความพร้อมอาจทำให้เวลาที่มีลดลง ควรเริ่มจากงานย่อยที่ทำได้"
      }
    ]
  },
  {
    category: "Financial Skills",
    title: "การวางแผนการเงิน",
    scenario: "คุณมีเงินสำหรับใช้จ่ายในสัปดาห์นี้ แต่มีของที่อยากซื้อเพิ่ม คุณจะทำอย่างไร?",
    choices: [
      {
        text: "ซื้อทันทีเพราะอยากได้",
        feedback: "ความต้องการในปัจจุบันอาจทำให้เงินไม่พอสำหรับค่าใช้จ่ายจำเป็น"
      },
      {
        text: "ตรวจสอบงบประมาณและค่าใช้จ่ายจำเป็นก่อน",
        feedback: "ช่วยให้เห็นเงินที่ใช้ได้จริงและตัดสินใจโดยไม่กระทบค่าใช้จ่ายสำคัญ"
      },
      {
        text: "ใช้เงินทั้งหมดแล้วค่อยวางแผนใหม่",
        feedback: "ทำให้ควบคุมงบประมาณยากขึ้น ควรวางแผนก่อนใช้จ่าย"
      }
    ]
  },
  {
    category: "Life Management",
    title: "การบริหารชีวิต",
    scenario: "วันนี้คุณมีทั้งงานเรียน งานส่วนตัว และธุระที่ต้องจัดการ คุณจะเริ่มต้นอย่างไร?",
    choices: [
      {
        text: "ทำทุกอย่างพร้อมกัน",
        feedback: "อาจทำให้เสียสมาธิและจัดการเวลาได้ยาก"
      },
      {
        text: "เขียนรายการงานและกำหนดลำดับความสำคัญ",
        feedback: "ช่วยให้เห็นภาพรวมและจัดสรรเวลาได้เหมาะสมขึ้น"
      },
      {
        text: "เลือกทำเฉพาะสิ่งที่อยากทำ",
        feedback: "ช่วยรักษาความสนใจ แต่เสี่ยงละเลยหน้าที่ที่มีความสำคัญ"
      }
    ]
  },
  {
    category: "Mixed Challenge",
    title: "การตัดสินใจในสถานการณ์จริง",
    scenario: "เพื่อนขอให้คุณช่วยทำงานด่วน แต่คุณมีงานสำคัญที่ต้องส่งวันนี้ คุณจะทำอย่างไร?",
    choices: [
      {
        text: "ตอบตกลงทันที",
        feedback: "แสดงความมีน้ำใจ แต่ควรประเมินกำลังและเวลาของตัวเองก่อนรับปาก"
      },
      {
        text: "อธิบายข้อจำกัดและเสนอเวลาที่ช่วยได้",
        feedback: "เป็นการสื่อสารอย่างรับผิดชอบ ทั้งต่อตัวเองและต่ออีกฝ่าย"
      },
      {
        text: "ปฏิเสธโดยไม่อธิบาย",
        feedback: "คุณมีสิทธิ์ปฏิเสธ แต่การอธิบายอย่างเหมาะสมช่วยรักษาความสัมพันธ์ได้"
      }
    ]
  }
];

// PLAYER DATA

const STORAGE_KEY = "lifeQuestPlayer";

let player;

try {
  player = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (error) {
  player = {};
}

player.xp = Number(player.xp) || 350;
player.completedMissions = Array.isArray(player.completedMissions)
  ? player.completedMissions : [];
player.completedDailyQuests = Array.isArray(player.completedDailyQuests)
  ? player.completedDailyQuests : [];

function savePlayer() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
}

function getLevel(xp) {
  return Math.floor(xp / 100) + 1;
}

function updateDashboard() {
  const level = getLevel(player.xp);
  const xpInLevel = player.xp % 100;

  const levelDisplay = document.querySelector(
    ".player-card div:nth-child(1) h2"
  );

  const xpDisplay = document.querySelector(
    ".player-card div:nth-child(2) h2"
  );

  const progressBar = document.querySelector(".progress-bar");

  if (levelDisplay) {
    levelDisplay.textContent =
      `LEVEL ${String(level).padStart(2, "0")}`;
  }

  if (xpDisplay) {
    xpDisplay.textContent = `${player.xp} XP`;
  }

  if (progressBar) {
    progressBar.style.width = `${xpInLevel}%`;
  }
}

// DATE KEY

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDailyMission() {
  return dailyMissions[new Date().getDay()];
}

// DAILY QUEST DISPLAY

function updateDailyQuest() {
  const mission = getDailyMission();
  const todayKey = getTodayKey();

  const title = document.getElementById("daily-title");
  const scenario = document.getElementById("daily-scenario");
  const status = document.getElementById("daily-status");
  const button = document.querySelector(".daily-button");

  if (title) title.textContent = mission.title;
  if (scenario) scenario.textContent = mission.scenario;

  const completed = player.completedDailyQuests.includes(todayKey);

  if (status) {
    status.textContent = completed ? "COMPLETED" : "NOT COMPLETED";
  }

  if (button) {
    button.textContent = completed
      ? "REPLAY DAILY QUEST →"
      : "START DAILY QUEST →";
  }
}

// GENERAL GAME WINDOW

function openGameWindow(title, category, scenario, choices, completed, onChoice) {
  const oldModal = document.getElementById("game-modal");
  if (oldModal) oldModal.remove();

  const modal = document.createElement("div");
  modal.id = "game-modal";

  const box = document.createElement("div");
  box.className = "game-box";

  const close = document.createElement("button");
  close.className = "close-game";
  close.textContent = "×";
  close.addEventListener("click", closeMission);

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "LIFE QUEST MISSION";

  const heading = document.createElement("h2");
  heading.textContent = title;

  const categoryText = document.createElement("p");
  categoryText.className = "daily-category";
  categoryText.textContent = category;

  const scenarioText = document.createElement("p");
  scenarioText.className = "scenario";
  scenarioText.textContent = scenario;

  const choicesBox = document.createElement("div");
  choicesBox.id = "choices";

  const feedback = document.createElement("div");
  feedback.id = "feedback";

  box.append(close, eyebrow, heading, categoryText, scenarioText, choicesBox, feedback);

  if (completed) {
    const notice = document.createElement("p");
    notice.className = "xp-earned";
    notice.textContent = "คุณเคยทำภารกิจนี้แล้ว สามารถฝึกซ้ำได้ แต่จะไม่ได้ XP เพิ่ม";
    box.appendChild(notice);
  }

  choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = `${index + 1}. ${choice.text}`;

    button.addEventListener("click", () => {
      choicesBox.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });

      onChoice(choice.feedback, feedback);
    });

    choicesBox.appendChild(button);
  });

  modal.appendChild(box);
  document.body.appendChild(modal);
}

// REGULAR MISSIONS

function startMission(category) {
  const mission = missions[category];
  if (!mission) return;

  const completed = player.completedMissions.includes(category);

  openGameWindow(
    mission.title,
    "SKILL TRAINING",
    mission.scenario,
    mission.choices,
    completed,
    (message, feedback) => {
      let reward = "";

      if (!player.completedMissions.includes(category)) {
        player.xp += 10;
        player.completedMissions.push(category);
        savePlayer();
        updateDashboard();
        reward = "+10 XP";
      } else {
        reward = "ภารกิจนี้รับ XP ไปแล้ว";
      }

      showResult(message, reward, feedback);
    }
  );
}

// DAILY QUEST

function startDailyQuest() {
  const mission = getDailyMission();
  const todayKey = getTodayKey();

  const completed = player.completedDailyQuests.includes(todayKey);

  openGameWindow(
    mission.title,
    mission.category,
    mission.scenario,
    mission.choices,
    completed,
    (message, feedback) => {
      let reward = "";

      if (!player.completedDailyQuests.includes(todayKey)) {
        player.xp += 10;
        player.completedDailyQuests.push(todayKey);
        savePlayer();
        updateDashboard();
        reward = "+10 XP";
      } else {
        reward = "ภารกิจวันนี้รับ XP ไปแล้ว";
      }

      updateDailyQuest();
      showResult(message, reward, feedback);
    }
  );
}

// RESULT DISPLAY

function showResult(message, reward, feedback) {
  const heading = document.createElement("h3");
  heading.textContent = "MISSION ANALYSIS";

  const explanation = document.createElement("p");
  explanation.textContent = message;

  const rewardText = document.createElement("p");
  rewardText.className = "xp-earned";
  rewardText.textContent = reward;

  const levelText = document.createElement("p");
  levelText.textContent =
    `ระดับปัจจุบัน: LEVEL ${String(getLevel(player.xp)).padStart(2, "0")}`;

  const closeButton = document.createElement("button");
  closeButton.className = "next-button";
  closeButton.textContent = "กลับหน้าหลัก";
  closeButton.addEventListener("click", closeMission);

  feedback.replaceChildren(
    heading,
    explanation,
    rewardText,
    levelText,
    closeButton
  );
}

function closeMission() {
  const modal = document.getElementById("game-modal");
  if (modal) modal.remove();
}

// STARTUP

updateDashboard();
updateDailyQuest();
